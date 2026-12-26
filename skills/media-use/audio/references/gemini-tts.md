# Gemini voiceover

The default voiceover. Two ways to the same result: **with an API key**, below, or **by hand in Google AI Studio** when there is no key ([manual-vo.md](manual-vo.md)).

Order: approved `SCRIPT.md` with its speaker and style (`../../../hyperframes/references/script-approval.md`) → approved design stills → `audio_request.json` → voice → `audio_meta.json` → scenes timed to it.

## No key?

Check the environment and the project's `.env`. With none set, don't stop at asking for a key and don't change provider: offer these once, in the person's language, and wait.

1. **API key:** they put `GEMINI_API_KEY=...` in the project's `.env` (from https://aistudio.google.com/apikey), never in the chat. Automatic from then on.
2. **By hand in Google AI Studio, no key:** you prepare the speaker, style and text to copy; they upload the `.wav` files. Follow [manual-vo.md](manual-vo.md).
3. **Their own voice:** they record it and upload it (`audio` lines, `../../references/audio.md`).
4. **No voiceover:** text on screen and music.

The same offer applies when Gemini's address is blocked or the key's quota is used up.

## With a key

Use the shared audio engine, not `hyperframes tts`. Authenticate with either:

- `GEMINI_API_KEY` or `GOOGLE_API_KEY` (first set key wins).
- A service-account JSON file at `GOOGLE_APPLICATION_CREDENTIALS`, or injected
  JSON in `GCS_CREDS`. Install `google-auth requests` in the Python 3 environment
  used by the helper. A configured file takes precedence over injected JSON.

API keys take precedence over service accounts: unset both key variables to use
OAuth. Never put credentials in a request file or composition. The helper
obtains a fresh OAuth token for each generation with the
`generative-language.retriever` scope. The quota project resolves from
`GOOGLE_CLOUD_PROJECT`, then `GCLOUD_PROJECT_ID`, then the service-account JSON.
User ADC files and metadata-server authentication are not supported.

Both routes call the Gemini Developer Interactions API, not Cloud TTS or Vertex
AI. Those APIs have separate model catalogs and access requirements.

Save this as `audio_request.json` in the project:

```json
{
  "provider": "gemini",
  "tts_model": "gemini-3.8-flash-tts",
  "voice": "Kore",
  "lang": "en",
  "style": "Warm, clear, conversational. Leave a short pause between sentences.",
  "lines": [
    { "id": "intro", "text": "Every word has a moment. Let the picture follow the voice." }
  ],
  "bgm": { "mode": "none" }
}
```

For Bahasa Indonesia, set `lang` to `id` (English timing otherwise uses an
English-only model) and write the text as it should be spoken:

```json
{
  "provider": "gemini",
  "tts_model": "gemini-3.8-flash-tts",
  "voice": "Kore",
  "lang": "id",
  "style": "Narator ramah, bahasa Indonesia sehari-hari, tempo sedang, artikulasi jelas.",
  "lines": [{ "id": "pembuka", "text": "Halo! Hari ini kita belajar hal baru." }],
  "bgm": { "mode": "none" }
}
```

```bash
node <SKILL_DIR>/audio/scripts/audio.mjs \
  --request ./audio_request.json --hyperframes . --out ./audio_meta.json --only tts
```

The engine saves `assets/voice/intro.wav` (or `intro-2.wav` when a file of yours already has that name; `voices[].path` says which), measures its duration, and transcribes
it into `voices[].words` in `audio_meta.json`. Check that every requested line
has audio and nonempty word timings before building a captioned video. Review
the timings against the actual audio; transcription is estimated alignment,
not native TTS timestamps. Do not distribute words evenly across a clip.

- **Models:** `gemini-3.8-flash-tts` (default), `gemini-3.8-flash-lite-tts`,
  `gemini-3.1-flash-tts-preview`, `gemini-2.5-pro-preview-tts`, and
  `gemini-2.5-flash-preview-tts`. Use these exact Developer API IDs; Cloud TTS
  aliases such as `gemini-2.5-flash-tts` are not accepted.
- **Voice:** the speaker approved in `SCRIPT.md`; `Kore` only when the person asked for no stops and nothing fits better. Pass another prebuilt voice or an existing custom
  voice ID for 3.8. Older models require prebuilt voices. Creating or replicating
  voices is outside this helper.
- **Delivery:** Put directions in `style`, not in spoken `text`. Each line can
  override `style`. 3.8 uses structured annotations; older models receive a
  delivery prompt before the transcript. Check that directions were not spoken.
  Use style for pacing; numeric `speed` must be omitted or 1.
- **Audio:** 3.8 returns a complete WAV. Older models return mono 16-bit PCM,
  which the helper wraps as WAV at the returned sample rate without resampling.
  No generation calls run during playback or rendering.
- **Timing:** This adapter requests no native word timestamps. It uses the
  existing transcription pass. `lang` selects transcription language; Gemini
  infers speech language from the text.

A run that stopped partway or lost some lines: voice only the missing ones (`../../../hyperframes/references/checkpoint.md`).

An API error is reported as a failed line; an explicitly chosen Gemini voice
never silently falls back to another provider. Check the engine's anomalies
and output metadata, not only its exit code.

API contract: [Google's speech generation guide](https://ai.google.dev/gemini-api/docs/speech-generation).
