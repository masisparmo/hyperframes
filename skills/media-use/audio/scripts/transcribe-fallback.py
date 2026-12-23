#!/usr/bin/env python3
"""Word timings for a voiceover when `hyperframes transcribe` cannot fetch its Whisper model.

    python3 transcribe-fallback.py --project . [--lang id] [--all] [--model-dir DIR]

`hyperframes transcribe` needs huggingface.co. Where that address is blocked, this runs the same Whisper
"small" model from the sherpa-onnx project's GitHub release instead (640 MB, once per computer, checksum
pinned). It fills the voices in audio_meta.json that have no words. sherpa-onnx gives text per phrase, not
per word: each phrase between two pauses has a measured start and end, and its words share that time by
length. Good for captions of 2-5 words; not for karaoke highlights.

Needs: pip install sherpa-onnx soundfile numpy, and ffmpeg.
"""

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tarfile
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

NAME = "sherpa-onnx-whisper-small"
URL = f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{NAME}.tar.bz2"
SHA256 = "486a46afbb7ba798507190ffe02fea2dd726049af212e774537efac6afb210a6"
FILES = ("small-encoder.int8.onnx", "small-decoder.int8.onnx", "small-tokens.txt")


def phrases(silences, seconds, shortest=0.25):
    """[(start, end)] of the sound between the pauses; a breath shorter than `shortest` is left out."""
    out, at = [], 0.0
    for start, end in [*silences, (seconds, seconds)]:
        if start - at >= shortest:
            out.append((at, start))
        at = max(at, end)
    return out


def spread(text, start, end):
    """Give each word of a phrase its share of the phrase's time, by length."""
    words = text.split()
    size = [len(re.sub(r"\W", "", w)) + 1 for w in words]
    out, done = [], 0
    for word, n in zip(words, size):
        a = start + (end - start) * done / sum(size)
        done += n
        out.append({"text": word, "start": round(a, 3), "end": round(start + (end - start) * done / sum(size), 3)})
    return out


def model(folder):
    paths = [os.path.join(folder, f) for f in FILES]
    if all(os.path.exists(p) for p in paths):
        return paths
    os.makedirs(folder, exist_ok=True)
    archive = os.path.join(folder, "model.tar.bz2.part")
    print("Downloading Whisper small (640 MB, once)…", file=sys.stderr)
    digest = hashlib.sha256()
    with urllib.request.urlopen(URL, timeout=60) as src, open(archive, "wb") as dst:
        while chunk := src.read(1 << 20):
            digest.update(chunk)
            dst.write(chunk)
    if digest.hexdigest() != SHA256:
        os.remove(archive)
        sys.exit("The downloaded model does not match its checksum. Nothing was unpacked.")
    with tarfile.open(archive) as tar:
        for name, path in zip(FILES, paths):
            with tar.extractfile(f"{NAME}/{name}") as src, open(path + ".part", "wb") as dst:
                while chunk := src.read(1 << 20):
                    dst.write(chunk)
            os.replace(path + ".part", path)
    os.remove(archive)
    return paths


def silences(path):
    from trusted_program import find_program

    try:
        ffmpeg = find_program("ffmpeg")
    except FileNotFoundError:
        sys.exit("FFmpeg is not installed: see hyperframes/references/setup.md.")
    run = subprocess.run(
        [ffmpeg, "-hide_banner", "-nostdin", "-i", path, "-af", "silencedetect=noise=-38dB:d=0.22", "-f", "null", "-"],
        capture_output=True, text=True, errors="replace",
    )
    starts = [max(0.0, float(x)) for x in re.findall(r"silence_start: (-?[\d.]+)", run.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", run.stderr)]
    return list(zip(starts, ends + [float("inf")] * (len(starts) - len(ends))))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--project", default=".")
    ap.add_argument("--lang", default="id")
    ap.add_argument("--all", action="store_true", help="also redo voices that already have words")
    ap.add_argument("--model-dir", default=os.path.join(os.path.expanduser("~"), ".cache", "hyperframes", NAME))
    opt = ap.parse_args()
    meta_path = os.path.join(opt.project, "audio_meta.json")
    with open(meta_path, encoding="utf-8") as f:
        meta = json.load(f)
    todo = [v for v in meta.get("voices", []) if opt.all or not v.get("words")]
    if not todo:
        print("Every voice already has words.")
        return
    try:
        import sherpa_onnx
        import soundfile
    except ImportError:
        sys.exit("Install the reader first: pip install sherpa-onnx soundfile numpy")
    encoder, decoder, tokens = model(opt.model_dir)
    reader = sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=encoder, decoder=decoder, tokens=tokens, language=opt.lang, task="transcribe", num_threads=min(4, os.cpu_count() or 1)
    )
    for voice in todo:
        path = os.path.join(opt.project, voice["path"])
        sound, rate = soundfile.read(path, dtype="float32", always_2d=True)
        sound = sound.mean(axis=1)
        words = []
        for start, end in phrases(silences(path), len(sound) / rate):
            stream = reader.create_stream()
            # 0.3 s of room at each end: a tight cut makes Whisper drop the last syllable.
            stream.accept_waveform(rate, sound[int(max(0, start - 0.1) * rate) : int((end + 0.3) * rate)])
            reader.decode_stream(stream)
            words += spread(stream.result.text.strip(), start, end)
        voice["words"] = [{"id": f"w{i}", **w} for i, w in enumerate(words)]
        voice["words_from"] = "phrase-estimate"
        print(f"{voice['id']}: {' '.join(w['text'] for w in words)}")
    with open(meta_path + ".part", "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    os.replace(meta_path + ".part", meta_path)


if __name__ == "__main__":
    main()
