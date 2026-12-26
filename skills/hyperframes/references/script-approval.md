# Script approval — the person approves the words and the voice before any voice is made

Every new video stops here once, short ones and ones without a voiceover included. A new voice take costs quota and moves every timing after it, so the words are settled while they are still text.

Order: platform and length (`output-format.md`) → source, if any (`sources.md`) → concept (`story.md`) → **script and voice plan, stop** → `SPEC.md` and design stills, stop (`design-approval.md`) → voice (`/media-use`) → scenes and motion → checks → preview, stop → render.

## Write `SCRIPT.md`

At the project root, in the person's language. A header, then one row per scene:

```markdown
# Naskah: <title>

Status: DRAFT
Tujuan: <platform> · Format: <W>x<H> · Durasi: ±<seconds> dtk (<n> kata) · Bahasa: <lang>
Pesan utama: <the one thing to remember>

## Konsep VO

Cara: <Gemini dengan API key | manual di Google AI Studio | rekaman sendiri | tanpa VO>
Pembicara: <picked voice, or "belum dipilih">

| Pilihan | Pembicara | Karakter | Cocok karena |
| ------- | --------- | -------- | ------------ |
| 1 (disarankan) | … | … | … |
| 2 | … | … | … |
| 3 | … | … | … |

Style: <mood, pace and tone in one line, as it is sent to the voice>
Cara baca: <names, numbers, foreign words → how they should sound; or –>

## Adegan

| # | Waktu | VO (dibacakan persis) | Teks di layar | Visual | Musik / efek | Sumber |
| - | ----- | --------------------- | ------------- | ------ | ------------ | ------ |
| 1 | 0–4 dtk | … | … | … | … | F1 |
```

- The order and shares of the scenes come from the video type: `node "<SKILLS>/hyperframes/scripts/style.mjs" --type <name>` (`style-catalog.md`).
- Row 1 is the **HOOK** and the last row the **CTA**, both written by `hook-cta.md`: show two of each to choose from. A film nobody meets in a feed (a class, a report) can do without.
- **Konsep VO:** Gemini TTS (`gemini-3.8-flash-tts`) is what you write in `Cara` unless the person names something else: `Gemini dengan API key` when a key is set, else `manual di Google AI Studio`, which is the same Gemini voice without a key. Never suggest another provider yourself. Three speakers that differ from each other, at least one man and one woman unless the film settles it. Their names, characters and which film they suit: `media-use/audio/references/manual-vo.md` § 1 and `VOICES` in `manual-vo.mjs`. Never write a character from memory. The style holds no age, gender or accent: those come from the speaker. A scene that needs another delivery, or a character with their own voice, gets its own line there (`Adegan 3: berbisik`). The person already named a speaker, a style or their own recording: write that one and leave the table out. Samples of every speaker play at https://aistudio.google.com/generate-speech.
- **Without a voiceover:** `Cara: tanpa VO`, no speakers, and no VO column; the on-screen text is then the script, word for word, timed by reading (`spec.md`: 0.5 s + 0.3 s a word).
- The VO column holds the exact words the voice will read and nothing else: no directions, with numbers, abbreviations and foreign names spelled the way they should sound.
- Time it from the word count, about 2.2 words a second (`film.md`), and call it an estimate; the real take sets the final timing.
- **Sumber** holds the fact numbers from `SOURCE.md` that the row relies on (`F1, F3`), or `–` for a row that claims nothing. Drop the column when the video has no source.
- Text on screen is short and does not repeat the VO sentence word for word.
- Mark any fact, number or name the person did not give and you could not trace to a source with `[cek]`, and list these under the table.

## Stop

Read the first and last rows once more against `hook-cta.md`. Show the whole script in your reply, not only a link to the file, and ask once: approve it with the speaker you suggest, name another speaker, or say what to change. Save the checkpoint (`checkpoint.md`), then end the turn. Until they approve: no voice, no music or other paid media, no scenes, no animation.

- **Approval** is the person's own clear yes to this script ("setuju", "oke lanjut", "approve"). Picking a storyline is not approval of a script that was not written yet; nor is silence, or a question. A plain "setuju" takes the suggested speaker, hook and call to action: say which in one line.
- **Notes:** change only what they named, show the changed rows, and stop again.
- **Approved:** set `Status: APPROVED <date>` in `SCRIPT.md`. Write the picked speaker in `Pembicara`. Copy the VO column word for word into `audio_request.json`, one line per scene, with `voice` and `style` from Konsep VO. The design stop comes next (`design-approval.md`), then the voice. No Gemini key, or the person says the voice is made by hand: the voice step is always the full guide from `node <SKILLS>/media-use/audio/scripts/manual-vo.mjs guide --voices <the picked one, then the other two> --project .` (`--full` for one file), shown whole in the reply: where to click, model, speakers, style, text, upload (`media-use/audio/references/manual-vo.md`). The bare text alone is not a guide. A request for short answers or few files does not skip it.
- **After approval** the words are locked. If a take runs long or a word is misread, propose the new wording and get a yes before voicing it. A pronunciation respelling that sounds the same needs no new yes.

When the concept step also applies, it keeps its own stop. Do not merge the two unless the person asks for both at once.

## When not to stop

- The person said in this conversation to go straight through ("langsung buat saja", "tanpa persetujuan", "no stops"). Asking for "the file" or "the MP4" alone is not that. Still write `SCRIPT.md`, with `Status: AUTO`, and show the script in the final reply.
- They asked only for a voice clip and gave its exact words: voice them as given.
- An edit that leaves the spoken words unchanged, and captions or overlays on the person's own footage.
- `/style-sampling`, whose first stop (the storyboard) already shows the script before any voice.

A script the person wrote is used verbatim: still show the scene table and stop, and offer wording changes as suggestions only.
