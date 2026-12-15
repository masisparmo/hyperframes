# HyperFrames skills, masisparmo edition

**[English](#english)** | **[Bahasa Indonesia](#bahasa-indonesia)**

![Papercut, papan-tulis, kinetik-warna](.github/styles.jpg)

## English

Make videos by chatting with Claude, or another AI agent that supports skills. You bring a topic, a document or a reference video; Claude proposes concepts, writes the script, waits for your approval, records the voiceover with Gemini TTS, animates it and renders an MP4.

This is a slim, modified package of the skills from [HyperFrames by HeyGen](https://github.com/heygen-com/hyperframes) (Apache 2.0). It is not an official HeyGen release.

### What this edition adds

| | |
| --- | --- |
| **Fits Claude** | Only the nine skills and the plugin settings, about 360 files instead of 11,000, so Claude can sync the repository |
| **Gemini voiceover** | `gemini-3.8-flash-tts` is the default voice, Bahasa Indonesia included. HeyGen, ElevenLabs and Kokoro still work when you name them |
| **Voiceover without a key** | No Gemini key? Claude writes a guide with the speaker, style and text to paste into Google AI Studio. You upload the `.wav` files and it carries on from there |
| **Script approval** | Every video with a voiceover stops at `SCRIPT.md` until you approve the words |
| **Your own sources** | Web articles, PDF, Word, PowerPoint, Excel, text, Markdown and YouTube become `SOURCE.md`, with a page, cell or time for each fact |
| **Reference videos** | Use a video as a style guide (`STYLE.md`), as content, or both. It takes the style, not the footage |
| **Style Gallery** | 51 animation styles and 14 video types with ready script structures. See them move at [styleanimasi.isparmo.com](http://styleanimasi.isparmo.com) |
| **Setup check** | Looks for Node.js, FFmpeg and Chrome first, and keeps GSAP and other libraries inside the project |

### Install

**Claude desktop app:** open **Customize → Plugins → Add marketplace**, enter `masisparmo/hyperframes`, then install **hyperframes**.

**Claude Code:**

```
claude plugin marketplace add masisparmo/hyperframes
claude plugin install hyperframes@hyperframes
```

Updating: sync the marketplace, then remove and reinstall the plugin. The version number follows the HyperFrames release it runs, so a change here may not show up as an update by itself.

If you also have the official HyperFrames plugin, keep only one of the two installed.

#### Other AI apps

The skills use the open `SKILL.md` format, so they are not tied to Claude. The app must be able to run programs on your computer (Node.js, FFmpeg, Chrome).

| App | How to install |
| --- | --- |
| **Antigravity** | In your project folder: `npx skills add masisparmo/hyperframes`, choose **all nine skills** and **Antigravity**. By hand: copy the contents of `skills/` into `.agents/skills/` |
| **Gemini CLI** | `gemini extensions install https://github.com/masisparmo/hyperframes` |
| **Codex** | `npx skills add masisparmo/hyperframes`, choose **all nine skills** and **Codex**. Or as a plugin: `codex plugin marketplace add masisparmo/hyperframes`, then install it from the plugin directory |
| **ChatGPT desktop app** | Add `masisparmo/hyperframes` as a marketplace under **Plugins**, install it, and work in **Codex** mode. Depends on your plan |
| **Cursor** | Copy this repository to `~/.cursor/plugins/local/hyperframes` and reload |

Start a new conversation afterwards. Install all nine skills together, because they call each other. The web chats of ChatGPT and Gemini are not a good fit: they cannot run the render on your computer.

This edition is made and tested with Claude. In the other apps the installation files are provided but not yet tested, and how strictly the approval steps are followed depends on the model.

### Requirements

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

  Without a key you can still make the voiceover by hand in Google AI Studio: Claude prepares the guide, you upload the `.wav` files.

In a Claude cloud session, allow `generativelanguage.googleapis.com` in claude.ai under **Settings → Capabilities**.

### Use it

Ask in your own words, in any language:

> Make a 30-second video about the benefits of planting trees, use style-gallery no. 24 (papercut), voiceover in Indonesian.

> Make a 45-second explainer from this PDF.

> This Reel is a style guide only. Make a video about saving electricity in that style.

#### How a video is made

1. **Platform and length.** Claude asks where you will post it: TikTok, Reels, Shorts, YouTube, a feed or a presentation. That sets the aspect ratio and the safe area.
2. **Source or reference**, if you gave one, is read and written down.
3. **Concept:** three storylines and three styles. You pick.
4. **Script:** scene by scene, with the exact spoken words. You approve or change it.
5. **Voiceover**, then animation timed to it.
6. **Preview.** You approve, then the MP4 is rendered.

Say "go straight through, no approval" to skip the stops.

### The nine skills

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

### Good to know

- **What leaves your computer:** the script's words go to Google for the voiceover. A YouTube link, or a video's sound if you agree to it, goes to Gemini for reading. Generated media from HeyGen uses your HeyGen account.
- **YouTube** works for public videos only, and gives AI notes, not a transcript. Check numbers and quotes.
- **TikTok and Reels** links cannot be read. Save the video from the app when its owner allows it, and attach the file.
- **Eight gallery styles** come from another animation engine and are built by hand here, so they take longer and look a little different: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa and pohon-garis.
- **Other people's work:** retell it, credit it, and use pictures, footage or music only with permission.

### For maintainers

- `version` must be the same in all five plugin files (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `plugin.json`, `gemini-extension.json`). Do not change it freely: it decides which HyperFrames release is downloaded from npm, so it must be a published one.
- The full original repository, as it was before slimming down, is on the branch [`arsip-lengkap`](https://github.com/masisparmo/hyperframes/tree/arsip-lengkap).
- Main additions, all in `skills/hyperframes`: `references/script-approval.md`, `sources.md`, `video-reference.md`, `style-catalog.md`, `setup.md`; `scripts/read-source.mjs`, `study-video.mjs`, `style.mjs`, `add-font.mjs`, `local-libs.mjs`; `assets/style-catalog.json`. The Gemini default and the manual voiceover (`audio/scripts/manual-vo.mjs`) are in `skills/media-use`.
- Tests: `node --test skills/hyperframes/scripts/*.test.mjs`. Two tests in `literal-media-paths.test.mjs` fail here because they compare with source code that only the full repository has.

### License and credits

Apache License 2.0, see [LICENSE](LICENSE). HyperFrames is made by [HeyGen](https://github.com/heygen-com/hyperframes); this edition is modified and maintained by [masisparmo](https://github.com/masisparmo).

The way reference videos are studied (look at key frames first, keep measured apart from guessed, cite times) was inspired by [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0). No code was taken from it.

---

## Bahasa Indonesia

Buat video cukup dengan mengobrol bersama Claude, atau agen AI lain yang mendukung skill. Anda memberi topik, dokumen, atau video acuan. Claude menawarkan konsep, menulis naskah, menunggu persetujuan Anda, membuat VO dengan Gemini TTS, menganimasikannya, lalu merender MP4.

Repo ini adalah versi ramping dan dimodifikasi dari skill [HyperFrames buatan HeyGen](https://github.com/heygen-com/hyperframes) (Apache 2.0). Ini bukan rilis resmi HeyGen.

### Yang ditambahkan di edisi ini

| | |
| --- | --- |
| **Pas untuk Claude** | Hanya berisi sembilan skill dan pengaturan plugin, sekitar 360 file, bukan 11.000, sehingga bisa disinkronkan ke Claude |
| **VO Gemini** | `gemini-3.8-flash-tts` menjadi suara utama, termasuk untuk bahasa Indonesia. HeyGen, ElevenLabs, dan Kokoro tetap bisa dipakai kalau Anda menyebutnya |
| **VO tanpa API key** | Tidak punya key Gemini? Claude menyiapkan panduan berisi pembicara, style, dan teks untuk ditempel di Google AI Studio. Anda upload file `.wav`-nya, lalu Claude melanjutkan |
| **Persetujuan naskah** | Setiap video dengan VO berhenti di `SCRIPT.md` sampai Anda menyetujui kalimatnya |
| **Sumber milik Anda** | Artikel web, PDF, Word, PowerPoint, Excel, teks, Markdown, dan YouTube dirangkum ke `SOURCE.md`, lengkap dengan halaman, sel, atau menit asal tiap fakta |
| **Video acuan** | Video bisa menjadi panduan gaya (`STYLE.md`), sumber isi, atau keduanya. Yang diambil gayanya, bukan cuplikannya |
| **Style Gallery** | 51 style animasi dan 14 jenis video dengan struktur naskah siap pakai. Lihat contohnya di [styleanimasi.isparmo.com](http://styleanimasi.isparmo.com) |
| **Cek kebutuhan** | Memeriksa Node.js, FFmpeg, dan Chrome di awal, serta menyimpan GSAP dan pustaka lain di dalam proyek |

### Cara memasang

**Aplikasi Claude Desktop:** buka **Customize → Plugins → Add marketplace**, masukkan `masisparmo/hyperframes`, lalu pasang **hyperframes**.

**Claude Code:**

```
claude plugin marketplace add masisparmo/hyperframes
claude plugin install hyperframes@hyperframes
```

Memperbarui: sync marketplace-nya, lalu hapus dan pasang lagi plugin. Nomor versinya mengikuti rilis HyperFrames yang dipakai, jadi perubahan di repo ini belum tentu terdeteksi otomatis sebagai pembaruan.

Kalau Anda juga memasang plugin HyperFrames resmi, pakai salah satu saja.

#### Aplikasi AI lain

Skill ini memakai format terbuka `SKILL.md`, jadi tidak terikat ke Claude. Aplikasinya harus bisa menjalankan program di komputer Anda (Node.js, FFmpeg, Chrome).

| Aplikasi | Cara memasang |
| --- | --- |
| **Antigravity** | Di folder proyek: `npx skills add masisparmo/hyperframes`, pilih **kesembilan skill** dan **Antigravity**. Cara manual: salin isi folder `skills/` ke `.agents/skills/` |
| **Gemini CLI** | `gemini extensions install https://github.com/masisparmo/hyperframes` |
| **Codex** | `npx skills add masisparmo/hyperframes`, pilih **kesembilan skill** dan **Codex**. Atau sebagai plugin: `codex plugin marketplace add masisparmo/hyperframes`, lalu pasang dari direktori plugin |
| **Aplikasi desktop ChatGPT** | Tambahkan `masisparmo/hyperframes` sebagai marketplace di menu **Plugins**, pasang, lalu pakai mode **Codex**. Tergantung paket Anda |
| **Cursor** | Salin repo ini ke `~/.cursor/plugins/local/hyperframes`, lalu muat ulang |

Setelah itu mulai percakapan baru. Pasang kesembilan skill sekaligus karena saling memanggil. Chat web ChatGPT dan Gemini kurang cocok, karena tidak bisa merender di komputer Anda.

Edisi ini dibuat dan diuji dengan Claude. Untuk aplikasi lain, file pemasangannya sudah disediakan tetapi belum diuji, dan kepatuhan pada tahap persetujuan bergantung pada modelnya.

### Yang dibutuhkan

- **Node.js 22.19 atau lebih baru** dan **FFmpeg** di komputer yang merender

  | Windows | macOS |
  | --- | --- |
  | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
  | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |

  Di Windows, tutup dan buka lagi aplikasinya setelah memasang.

- **API key Gemini** untuk VO, dari [Google AI Studio](https://aistudio.google.com/apikey). Simpan di file `.env` pada folder proyek video Anda:

  ```
  GEMINI_API_KEY=isi_key_anda
  ```

  Jangan pernah mengunggah file itu ke GitHub atau menempel key di chat.

  Tanpa key, VO tetap bisa dibuat manual di Google AI Studio: Claude menyiapkan panduannya, Anda upload file `.wav`-nya.

Kalau berjalan di cloud Claude, izinkan `generativelanguage.googleapis.com` di claude.ai, menu **Settings → Capabilities**.

### Cara memakai

Minta dengan kalimat Anda sendiri:

> Buat video pakai style-gallery no. 24 (papercut), tentang manfaat menanam pohon, 30 detik, VO bahasa Indonesia.

> Buat video penjelasan 45 detik dari PDF ini.

> Reels ini panduan gaya saja. Buat video tentang hemat listrik dengan gaya itu.

#### Alur pembuatan video

1. **Tujuan dan durasi.** Claude menanyakan videonya mau diunggah ke mana: TikTok, Reels, Shorts, YouTube, feed, atau presentasi. Jawabannya menentukan rasio dan area aman teks.
2. **Sumber atau video acuan**, kalau ada, dibaca dan dirangkum.
3. **Konsep:** tiga alur cerita dan tiga style. Anda memilih.
4. **Naskah:** per adegan, dengan kalimat persis yang akan dibacakan. Anda menyetujui atau merevisi.
5. **VO**, lalu animasi yang mengikuti suaranya.
6. **Preview.** Setelah Anda setuju, MP4 dirender.

Katakan "langsung buat saja, tanpa persetujuan" kalau ingin melewati tahap berhenti.

### Sembilan skill

| Skill | Kegunaan |
| --- | --- |
| `hyperframes` | Skill utama: konsep, naskah, adegan, style, aturan render |
| `hyperframes-cli` | Perintah preview, pemeriksaan, render, dan proyek |
| `hyperframes-registry` | Blok siap pakai: grafik, peta, caption, transisi |
| `media-use` | VO, musik, efek suara, gambar, transkrip |
| `slideshow` | Presentasi dengan mode presenter |
| `figma` | Memasukkan desain Figma ke video |
| `remotion-to-hyperframes` | Memindahkan proyek Remotion |
| `reverse-any-video` | Membuat ulang video frame demi frame (perlu HyperFrames Pro) |
| `style-sampling` | Episode dalam lima gaya serial (perlu HyperFrames Pro) |

### Yang perlu diketahui

- **Data yang dikirim keluar:** kalimat naskah dikirim ke Google untuk dijadikan suara. Tautan YouTube, atau suara video kalau Anda mengizinkan, dikirim ke Gemini untuk dibaca. Media buatan HeyGen memakai akun HeyGen Anda.
- **YouTube** hanya bisa untuk video publik. Hasilnya catatan AI, bukan transkrip, jadi periksa angka dan kutipannya.
- **Tautan TikTok dan Reels** tidak bisa dibaca. Simpan videonya lewat aplikasi kalau pemiliknya mengizinkan, lalu lampirkan filenya.
- **Delapan style di galeri** berasal dari mesin animasi lain dan dibangun khusus di sini, sehingga lebih lama dan sedikit berbeda: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa, dan pohon-garis.
- **Karya orang lain:** ceritakan ulang, sebutkan sumbernya, dan pakai gambar, cuplikan, atau musiknya hanya dengan izin.

### Untuk pengelola repo

- `version` harus sama di kelima file plugin (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `plugin.json`, `gemini-extension.json`). Jangan mengubahnya sembarangan. Angka itu menentukan rilis HyperFrames yang diunduh dari npm, jadi harus versi yang sudah dirilis.
- Isi lengkap repo sebelum dirampingkan ada di branch [`arsip-lengkap`](https://github.com/masisparmo/hyperframes/tree/arsip-lengkap).
- Tambahan utama, semuanya di `skills/hyperframes`: `references/script-approval.md`, `sources.md`, `video-reference.md`, `style-catalog.md`, `setup.md`; `scripts/read-source.mjs`, `study-video.mjs`, `style.mjs`, `add-font.mjs`, `local-libs.mjs`; `assets/style-catalog.json`. Pengaturan Gemini dan VO manual (`audio/scripts/manual-vo.mjs`) ada di `skills/media-use`.
- Tes: `node --test skills/hyperframes/scripts/*.test.mjs`. Dua tes di `literal-media-paths.test.mjs` gagal di sini karena membandingkan dengan kode sumber yang hanya ada di repo lengkap.

### Lisensi dan kredit

Apache License 2.0, lihat [LICENSE](LICENSE). HyperFrames dibuat oleh [HeyGen](https://github.com/heygen-com/hyperframes); edisi ini dimodifikasi dan dikelola oleh [masisparmo](https://github.com/masisparmo).

Cara mempelajari video acuan (melihat gambar kunci dulu, memisahkan hasil ukur dari dugaan, mencantumkan menit) terinspirasi dari [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0). Tidak ada kode yang diambil dari sana.
