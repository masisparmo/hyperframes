# HyperFrames skills (masisparmo, Gemini TTS default)

The nine HyperFrames skills by HeyGen (Apache 2.0), packaged without the rest of the repository so the plugin fits Claude's upload limits.

Local change: voiceovers use Google Gemini TTS (`gemini-3.8-flash-tts`) by default when `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) is set in the environment or the project's `.env`. HeyGen, ElevenLabs and Kokoro still work when named. Changed files are all in `skills/media-use`: `SKILL.md`, `audio/scripts/lib/tts.mjs` and its test, `audio/references/tts.md`, `references/audio.md`, `references/setup-providers.md`.

Local change: every video with a voiceover stops for the person's approval of the full script (`SCRIPT.md`) before any voice or animation is made. See `skills/hyperframes/references/script-approval.md`.

Local change: a video can be made from a web article, PDF, Word, PowerPoint, Excel, text, Markdown or YouTube video. `skills/hyperframes/scripts/read-source.mjs` reads the files and `skills/hyperframes/references/sources.md` holds the steps. YouTube links are read with Gemini and `GEMINI_API_KEY`.

Local change: a reference video is read as a style guide (`STYLE.md`), as content (`SOURCE.md`) or both, with `skills/hyperframes/scripts/study-video.mjs` and `references/video-reference.md`. The approach (look at key frames first, keep measured apart from guessed, cite times) was inspired by [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0); no code was taken from it.

Local change: `skills/hyperframes/references/setup.md` checks Node.js, FFmpeg and Chrome first, and `scripts/local-libs.mjs` keeps GSAP and other libraries inside the project.

Local change: a catalogue of 51 animation styles and 14 video types (`skills/hyperframes/references/style-catalog.md`, `assets/style-catalog.json`), measured from the sample videos at http://styleanimasi.isparmo.com by masisparmo.

Rendering needs Node.js 22.19+ and FFmpeg.
