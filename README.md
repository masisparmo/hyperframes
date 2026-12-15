# HyperFrames skills (masisparmo, Gemini TTS default)

The nine HyperFrames skills by HeyGen (Apache 2.0), packaged without the rest of the repository so the plugin fits Claude's upload limits.

Local change: voiceovers use Google Gemini TTS (`gemini-3.8-flash-tts`) by default when `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) is set in the environment or the project's `.env`. HeyGen, ElevenLabs and Kokoro still work when named. Changed files are all in `skills/media-use`: `SKILL.md`, `audio/scripts/lib/tts.mjs` and its test, `audio/references/tts.md`, `references/audio.md`, `references/setup-providers.md`.

Rendering needs Node.js 22.19+ and FFmpeg.
