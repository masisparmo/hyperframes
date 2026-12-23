# Setup check — before the first video on a computer

Run once per session, before the first preview, render or video study. Quiet when all is well.

1. `node -v`. Missing, or older than 22.19: stop and give the install line below; nothing here runs without it.
2. `npx hyperframes doctor --json`, and read these four checks by name: **Node.js**, **FFmpeg**, **FFprobe**, **Chrome**. Ignore its overall `ok`: it is false for optional parts (Docker, Kokoro, MusicGen). `whisper-cpp` matters only for captions timed to a voice and for reading a video's speech; it is set up on first use.
3. Something is missing: say what it is for in one line and give the command. These install programs on the person's computer, so they run it, or you do after their yes.

| | Windows (PowerShell) | macOS | Ubuntu / Debian |
| --- | --- | --- | --- |
| Node.js | `winget install OpenJS.NodeJS.LTS` | `brew install node` | Node 22 from nodejs.org |
| FFmpeg + FFprobe | `winget install Gyan.FFmpeg` | `brew install ffmpeg` | `sudo apt install ffmpeg` |
| Chrome | `npx hyperframes browser ensure` | same | same |

After an install on Windows, the app or terminal must be closed and opened again before it finds the program.

## Libraries without the internet

A new project loads GSAP from a CDN, and a render fails when that address is blocked (cloud sessions, offices) or the connection drops. Once the scenes are in place, and again after adding a registry block:

```bash
node "<SKILLS>/hyperframes/scripts/local-libs.mjs" <project>
```

It copies GSAP, three.js, d3 and other versioned npm libraries into `assets/vendor/` and points the pages there. `still_online` lists what it could not move.

## In a cloud session

Node.js, FFmpeg and Chrome are normally there. Websites may be blocked: Gemini needs `generativelanguage.googleapis.com` allowed, Whisper's model needs `huggingface.co` and the addresses it redirects to (without it: `/media-use`, `audio/references/manual-vo.md`, "Whisper's address is blocked"). The person allows them in claude.ai under Settings → Capabilities (a paid plan). Say which address is blocked; do not look for a way around it.
