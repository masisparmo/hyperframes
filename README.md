# HyperFrames skills, masisparmo edition

**English** | [Bahasa Indonesia](README.id.md)

Make videos by chatting with Claude. You bring a topic, a document or a reference video; Claude proposes concepts, writes the script, waits for your approval, records the voiceover with Gemini TTS, animates it and renders an MP4.

This is a slim, modified package of the skills from [HyperFrames by HeyGen](https://github.com/heygen-com/hyperframes) (Apache 2.0). It is not an official HeyGen release.

![Frames rendered with three styles from the gallery: papercut, papan-tulis and kinetik-warna](.github/styles.jpg)

## What this edition adds

| | |
| --- | --- |
| **Fits Claude** | Only the nine skills and the plugin settings, about 360 files instead of 11,000, so Claude can sync the repository |
| **Gemini voiceover** | `gemini-3.8-flash-tts` is the default voice, Bahasa Indonesia included. HeyGen, ElevenLabs and Kokoro still work when you name them |
| **Script approval** | Every video with a voiceover stops at `SCRIPT.md` until you approve the words |
| **Your own sources** | Web articles, PDF, Word, PowerPoint, Excel, text, Markdown and YouTube become `SOURCE.md`, with a page, cell or time for each fact |
| **Reference videos** | Use a video as a style guide (`STYLE.md`), as content, or both. It takes the style, not the footage |
| **Style Gallery** | 51 animation styles and 14 video types with ready script structures. See them move at [styleanimasi.isparmo.com](http://styleanimasi.isparmo.com) |
| **Setup check** | Looks for Node.js, FFmpeg and Chrome first, and keeps GSAP and other libraries inside the project |

## Install

**Claude desktop app:** open **Customize → Plugins → Add marketplace**, enter `masisparmo/hyperframes`, then install **hyperframes**.

**Claude Code:**

```
claude plugin marketplace add masisparmo/hyperframes
claude plugin install hyperframes@hyperframes
```

Updating: sync the marketplace, then remove and reinstall the plugin. The version number follows the HyperFrames release it runs, so a change here may not show up as an update by itself.

If you also have the official HyperFrames plugin, keep only one of the two installed.

## Requirements

- **Node.js 22.19 or newer** and **FFmpeg** on the computer that renders

  | Windows | macOS |
  | --- | --- |
  | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
  | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |

- **A Gemini API key** for the voiceover, from [Google AI Studio](https://aistudio.google.com/apikey). Put it in a `.env` file in your video project:

  ```
  GEMINI_API_KEY=your_key
  ```

  Never commit that file or paste the key into a chat.

In a Claude cloud session, allow `generativelanguage.googleapis.com` in claude.ai under **Settings → Capabilities**.

## Use it

Ask in your own words, in any language:

> Make a 30-second video about the benefits of planting trees, use style-gallery no. 24 (papercut), voiceover in Indonesian.

> Make a 45-second explainer from this PDF.

> This Reel is a style guide only. Make a video about saving electricity in that style.

### How a video is made

1. **Source or reference**, if you gave one, is read and written down.
2. **Concept:** three storylines and three styles. You pick.
3. **Script:** scene by scene, with the exact spoken words. You approve or change it.
4. **Voiceover**, then animation timed to it.
5. **Preview.** You approve, then the MP4 is rendered.

Say "go straight through, no approval" to skip the stops.

## The nine skills

| Skill | For |
| --- | --- |
| `hyperframes` | The main skill: concept, script, scenes, styles, render rules |
| `hyperframes-cli` | Preview, check, render and project commands |
| `hyperframes-registry` | Ready-made blocks: charts, maps, captions, transitions |
| `media-use` | Voiceover, music, sound effects, images, transcripts |
| `slideshow` | Presentations with a presenter mode |
| `figma` | Bringing Figma designs into a video |
| `remotion-to-hyperframes` | Porting Remotion projects |
| `reverse-any-video` | Rebuilding a video frame by frame (needs HyperFrames Pro) |
| `style-sampling` | Episodes in five series styles (needs HyperFrames Pro) |

## Good to know

- **What leaves your computer:** the script's words go to Google for the voiceover. A YouTube link, or a video's sound if you agree to it, goes to Gemini for reading. Generated media from HeyGen uses your HeyGen account.
- **YouTube** works for public videos only, and gives AI notes, not a transcript. Check numbers and quotes.
- **TikTok and Reels** links cannot be read. Save the video from the app when its owner allows it, and attach the file.
- **Eight gallery styles** come from another animation engine and are built by hand here, so they take longer and look a little different: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa and pohon-garis.
- **Other people's work:** retell it, credit it, and use pictures, footage or music only with permission.

## For maintainers

- Do not change `version` in `.claude-plugin/plugin.json` freely. It decides which HyperFrames release is downloaded from npm, so it must be a published one.
- The full original repository, as it was before slimming down, is on the branch [`arsip-lengkap`](https://github.com/masisparmo/hyperframes/tree/arsip-lengkap).
- Main additions, all in `skills/hyperframes`: `references/script-approval.md`, `sources.md`, `video-reference.md`, `style-catalog.md`, `setup.md`; `scripts/read-source.mjs`, `study-video.mjs`, `style.mjs`, `add-font.mjs`, `local-libs.mjs`; `assets/style-catalog.json`. The Gemini default is in `skills/media-use`.
- Tests: `node --test skills/hyperframes/scripts/*.test.mjs`. Two tests in `literal-media-paths.test.mjs` fail here because they compare with source code that only the full repository has.

## License and credits

Apache License 2.0, see [LICENSE](LICENSE). HyperFrames is made by [HeyGen](https://github.com/heygen-com/hyperframes); this edition is modified and maintained by [masisparmo](https://github.com/masisparmo).

The way reference videos are studied (look at key frames first, keep measured apart from guessed, cite times) was inspired by [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0). No code was taken from it.
