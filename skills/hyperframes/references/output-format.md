# Where it will be posted — aspect ratio, safe area, length

Settle this before the concept: the frame's shape decides the layout of every scene, and changing it later means composing them again.

## Ask once

When the request does not say where the video goes or what shape it has, ask first, in the person's language, in one short message together with the other openings that are still unknown: the **length**, and what a supplied video is for (`video-reference.md`). Then end the turn. Use the app's own choice buttons when it has them.

> Videonya mau diunggah ke mana, dan kira-kira berapa detik?
> 1. TikTok · 2. Instagram Reels · 3. YouTube Shorts · 4. Beberapa platform vertikal sekaligus · 5. YouTube video (lebar) · 6. Feed Instagram/Facebook · 7. Presentasi atau website

**Don't ask** when it is already known:

- a platform, a ratio, "vertikal"/"lebar" or a size in the request ("Reels 30 detik", "16:9");
- an existing project, or an edit: keep its size;
- a frame-for-frame rebuild: the original's size;
- the person wants no stops: choose the likeliest and say which in one line. A reference video's own shape, else 9:16 for a short promo, tip or story under 60 s, else 16:9.

A reference video or a gallery sample being 9:16 does not settle it: those show style.

## What each choice sets

| Goes to | Size | `init --resolution` | `check` | Layout |
| --- | --- | --- | --- | --- |
| TikTok | 1080×1920 | `portrait` | `--safe-zone tiktok` | `types/vertical.md` |
| Instagram Reels | 1080×1920 | `portrait` | `--safe-zone reels` | `types/vertical.md` |
| YouTube Shorts | 1080×1920 | `portrait` | `--safe-zone shorts` | `types/vertical.md` |
| Several vertical apps, or just "vertikal" | 1080×1920 | `portrait` | default: the area all three leave clear | `types/vertical.md` |
| YouTube video | 1920×1080 | `landscape` | `--safe-zone standard` | wide, one idea across the frame, calmer pace |
| Instagram or Facebook feed | 1080×1350 (4:5) | `portrait`, then set the root's `data-height` and every full-frame height to 1350 | `--safe-zone standard` | one centred subject, few words |
| Square feed, ads | 1080×1080 | `square` | `--safe-zone standard` | as 4:5, tighter |
| Presentation, website, screen at an event | 1920×1080 | `landscape` | `--safe-zone standard` | as YouTube video; a website loop must read without sound |

30 fps unless asked. The platform also settles captions: on in vertical feeds, where many watch muted; for YouTube video, only when asked.

**Length.** When they leave it to you: 20 to 35 s vertical, 45 to 90 s for YouTube. An app's own upload limit changes over time and by account: look it up or leave it out, never quote it from memory.

Write the choice into the header of `SCRIPT.md` (`Tujuan`, `Format`), so it is approved with the script. No voiceover: put it in the concept message and in `SPEC.md` OUTPUT.

## Two shapes of one video

Finish and get approval for the main one, then compose the second: its own root and scene layouts, the same script, voice, music and timing. Never crop, stretch or put the first inside blurred bars. The voice is not made again. Say before starting that it is extra work, and check each with its own safe area.
