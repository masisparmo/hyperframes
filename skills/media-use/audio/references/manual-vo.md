# Voiceover by hand in Google AI Studio

For a person without a Gemini API key. You write a guide they can copy from; they make the voice in the browser and **upload `.wav` files**. Nothing that depends on the voice is built before those files are in and checked.

## 1. Prepare

The script is approved and `audio_request.json` is written from it (`gemini-tts.md`): one line per scene, `lang`, and a short `style`. A style names mood, pace and tone in a few words ("Warm, friendly, medium pace, light smile"). It holds no age, gender, accent or "keep the same voice": those come from the speaker.

The speaker and the style were picked with the script (`SCRIPT.md`, Konsep VO): name that speaker first in `--voices`, the other two after it as spares. Not picked yet: choose **three speakers** that fit the film and differ from each other, best first. Suggestions: explainer Charon, Sulafat, Iapetus · promo Puck, Laomedeia, Fenrir · story Sulafat, Algieba, Vindemiatrix · news Rasalgethi, Kore, Schedar · advice Achird, Gacrux, Achernar · children Leda, Puck, Aoede. The rest are listed in the script.

Ask one thing, with your recommendation: **one file per scene** (default: fits the animation, one bad scene is redone alone) or **one file for everything** (one download, steadier tone; tried with 16 scenes and 2:23 minutes. One misread word means redoing that scene as its own file).

**In the person's own browser.** When you have browser tools for their Chrome and they ask you to make the voice, open the page, set the speaker and the style, paste the text and run it yourself. Use one file. You cannot hear it: they listen, and they download and attach the file.

**A second voice.** A character who speaks (a caller, a customer) is another person, never the narrator's voice: **Add speech block** gives Speaker 2 with its own voice and style. Put the character's line in the last block, cut the file yourself, and move the line to its place. A caller gets `highpass=f=380,lowpass=f=3000` in FFmpeg.

```bash
node <SKILL_DIR>/audio/scripts/manual-vo.mjs guide --voices Charon,Sulafat,Achird --project .   # add --full for one file
```

It writes `VO-MANUAL.md`: where to click, the speakers, the style, the exact text, the file names. The guide is in Bahasa Indonesia; for another language, translate everything except the VO text and the file names.

## 2. Hand it over and stop

Show the guide's content in your reply, with the style and each text in its own code block so it can be copied. Say how many `.wav` files you are waiting for, then **end the turn**. Until they arrive: no scenes, no animation, no stand-in voice, no other provider.

## 3. Take the files in

Only real `.wav` files are accepted. An MP3, M4A, screen recording or renamed file goes back with the reason: download it again from AI Studio with the player's download icon.

```bash
node <SKILL_DIR>/audio/scripts/manual-vo.mjs take adegan-01.wav adegan-02.wav … --project .
node <SKILL_DIR>/audio/scripts/manual-vo.mjs take 1=<file> 2=<file> … --project .     # other file names
node <SKILL_DIR>/audio/scripts/manual-vo.mjs take full=<file> --project .             # one file for everything
```

- `Still waiting for …`: tell the person which files are missing and stop again.
- File names that don't say the scene: ask. Never guess the order.
- A warning about length means the wrong file or a cut-off text: ask them to listen to that scene.

Then run the engine on the new request, and check the words:

```bash
node <SKILL_DIR>/audio/scripts/audio.mjs --request ./audio_request.manual.json --hyperframes . --out ./audio_meta.json --only tts
node <SKILL_DIR>/audio/scripts/manual-vo.mjs compare --project .
```

- `ok`: go on. From here everything is as with a key: the scenes follow `audio_meta.json`.
- `listen`: show the script line beside what was heard, and ask: redo that scene, or keep the spoken version and change `SCRIPT.md` and the captions to match. Transcription mishears names and numbers, so a small difference may be fine.
- `not checked`: there was no transcript (Whisper missing or blocked). Run the fallback below first. Still none: ask the person to confirm the words, and time captions per sentence from the pauses, not per word. Say that this timing is an estimate.

**Whisper's address is blocked** (`huggingface.co`): the same model also comes from the sherpa-onnx release on GitHub. Say it is a 640 MB download, once, then:

```bash
pip install sherpa-onnx soundfile numpy
python3 <SKILL_DIR>/audio/scripts/transcribe-fallback.py --project . --lang id
node <SKILL_DIR>/audio/scripts/manual-vo.mjs compare --project .
```

Its phrase times are measured, its word times are estimates (`words_from: "phrase-estimate"`): group captions by phrase. It writes numbers as digits and mishears foreign names, so `listen` is common there: read the two lines, and treat only a missing, extra or different sentence as a mistake. A scene whose words start or end with its neighbour's was cut in the wrong place: cut it at the pause between the right words.

A scene redone later: `take` again with all files, the new one in its place.
