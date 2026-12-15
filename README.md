# HyperFrames skills (masisparmo, Gemini TTS default)

The nine HyperFrames skills by HeyGen (Apache 2.0), packaged without the rest of the repository so the plugin fits Claude's upload limits.

Local change: voiceovers use Google Gemini TTS (`gemini-3.8-flash-tts`) by default when `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) is set in the environment or the project's `.env`. HeyGen, ElevenLabs and Kokoro still work when named. Changed files are all in `skills/media-use`: `SKILL.md`, `audio/scripts/lib/tts.mjs` and its test, `audio/references/tts.md`, `references/audio.md`, `references/setup-providers.md`.

Local change: every video with a voiceover stops for the person's approval of the full script (`SCRIPT.md`) before any voice or animation is made. See `skills/hyperframes/references/script-approval.md`.

Local change: a video can be made from a web article, PDF, Word, PowerPoint, Excel, text, Markdown or YouTube video. `skills/hyperframes/scripts/read-source.mjs` reads the files and `skills/hyperframes/references/sources.md` holds the steps. YouTube links are read with Gemini and `GEMINI_API_KEY`.

Rendering needs Node.js 22.19+ and FFmpeg.
