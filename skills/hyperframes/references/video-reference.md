# A video as reference — its style, its content, or both

Two different jobs. Settle which one before opening the video; when the person has not said, ask once ("Videonya untuk panduan gaya, sumber isi, atau keduanya?").

| | **Style guide** | **Source of content** |
| --- | --- | --- |
| Question | How is it made? | What does it say? |
| Take | pace, cuts, transitions, colour roles, type, how titles and captions move, framing, sound | message, facts, numbers, examples, order of ideas, each with its time |
| Leave | its topic, words, pictures, footage, logo, characters, faces, voice, music | its look; its sentences |
| Write | `STYLE.md` → LOOK and MOTION of `SPEC.md` | `SOURCE.md` (`sources.md`) → script |

They combine: content from video A, style from video B. One video for both jobs gets both files, kept apart. A frame-for-frame rebuild is neither: `/reverse-any-video`.

## 1. Get the video

| The person gives | Do |
| --- | --- |
| A file (MP4, MOV, WebM), from any platform | `study-video.mjs` below. The best route: measured, and it needs no Gemini |
| A YouTube link, content | their transcript or subtitles, else `read-source.mjs <link>` (`sources.md`) |
| A YouTube link, style | `read-source.mjs <link> --style`: Gemini's description, an estimate. For measured pace and colours, ask for the file |
| A TikTok or Reels link | it cannot be read from the link. Ask them to save it with the app's own Share menu (the option is missing when the owner turned it off) and attach the file |
| Nothing they can save | a few screenshots and their words on what they like about it |

**yt-dlp** is only for a video that is the person's own, or that they say they have permission to download or is under a licence that allows it: ask that once. Then, only if it is already installed on their computer, `yt-dlp -f "bv*[height<=1080]+ba/b" -o "refs/%(id)s.%(ext)s" <link>`. Never offer it for someone else's video without permission, never install it, pass cookies or a login to it, or work around a block; on a failure go back to the table. Their own YouTube videos also download from YouTube Studio.

## 2. Study the file

```bash
node "<SKILLS>/hyperframes/scripts/study-video.mjs" <video> --for style|content|both --lang id
```

It writes `refs/<name>/`: `study.json` (shot lengths, cuts a minute, cuts in the first 3 s, main colours, light, loudness, BPM), picture sheets, and `transcript.md` for content. No HyperFrames plan is needed.

- **Open every picture in `look_at` yourself.** The numbers say how often it cuts; only looking says what it does. Go closer where a title, caption or transition moves: `npx hyperframes measure frames <video> --range 3.2,4.1`.
- `hard_cuts_per_minute` counts hard cuts only. Dissolves, wipes and camera moves between scenes are not in it: look for them, and at `soft_changes`.
- **Speech** is read on this computer with Whisper, which downloads its model (466 MB) the first time. Exit code 3 with `speech_missing` means it was not read: say so and offer the routes it names. `--speech gemini` uploads the sound to the person's Gemini account, so ask first.
- Ignore what the platform added: watermark, user name, buttons, progress bar, the end card of the app.

## 3. Write `STYLE.md`

At the project root, in the person's language. Grammar as numbers and rules, so another topic can use it:

```markdown
# Panduan gaya

Acuan: <nama file / tautan>, <durasi>, <rasio> · dipakai untuk gaya saja

| Unsur | Aturan | Dasar |
| ----- | ------ | ----- |
| Tempo | potongan tiap ±2,1 dtk; 2 potongan di 3 dtk pertama | diukur |
| Pembuka | pertanyaan besar, langsung bergerak di frame pertama | dilihat 00:00–00:02 |
| Warna | latar krem #F2E8D2, tinta #1B1B1B, satu aksen merah | diukur |
| Huruf | sans tebal, tinggi ±9% layar, rata kiri | dilihat |
| Teks masuk | naik dari bawah, ±0,3 dtk, berhenti tegas | dilihat 00:04 |
| Caption | 2–4 kata, kata kunci berwarna aksen | dilihat |
| Transisi | potong langsung; zoom cepat tiap pindah bab | dilihat 00:12 |
| Suara | musik ±120 BPM, efek pada tiap judul | diukur / dugaan |

## Diubah untuk video ini
<what will differ: own palette or brand, other length, other aspect>

## Tidak dibawa
<its topic, wording, characters, logo, footage, music, catchphrase, signature layout>
```

- **Dasar** is `diukur` (from `study.json`), `dilihat <time>` or `dugaan`. A font's name is nearly always `dugaan`: name the closest one you can use.
- Three to eight rules that make the style recognisable beat a full inventory.
- Change at least the palette or type, and always the world of the pictures, so the film is in the style and not a copy of it. When the reference's look is one maker's signature, take its craft (pace, framing, how text lands) and give the film its own face. The person's own brand or `DESIGN.md` wins over the reference's colours and type.
- Nothing from the reference file goes into `assets/` unless the person owns it.

Show the main rules in three or four lines with the storylines; there is no separate stop for `STYLE.md`. The storylines then differ in story and device, all inside this style.

## 4. Content

Follow `sources.md` from its step 2, citing `[MM:SS]`. Read `transcript.md` to the end and the pictures with text in them: a number on screen that nobody says is content too. Short clips often claim things without a source: mark those `[cek]`. The script is retold, never the transcript with other words swapped in.
