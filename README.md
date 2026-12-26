# HyperFrames skills, masisparmo edition

**[English](#english)** | **[Bahasa Indonesia](#bahasa-indonesia)** | **[Style Gallery](http://styleanimasi.isparmo.com)**

![Papercut, papan-tulis, kinetik-warna](.github/styles.jpg)

## English

Make videos by chatting with an AI agent such as Claude. Give it a topic, a document or a reference video. It suggests concepts, writes the script, waits for your approval, adds a Gemini voiceover, animates it and renders an MP4.

This is a modified, slimmed-down edition of the [HyperFrames skills by HeyGen](https://github.com/heygen-com/hyperframes). It is not an official HeyGen release.

**Current version:** based on HyperFrames 0.10.63, December 2026.

### Quick start

1. **Install the plugin.** In the Claude desktop app: **Customize → Plugins → Add marketplace**, enter `masisparmo/hyperframes`, then install **hyperframes**.
2. **Install the two programs it needs:**

   | Windows | macOS |
   | --- | --- |
   | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
   | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |

   On Windows, close and reopen the app afterwards. Node.js must be 22.19 or newer.
3. **Open a new chat and ask:**

   > Make a 30-second Reel about the benefits of planting trees, use style-gallery no. 24 (papercut), voiceover in Indonesian.

### How a video is made

| Step | What happens | You |
| --- | --- | --- |
| 1. Platform | Sets the size and the safe area for text | Say where it goes and how long |
| 2. Source | Reads your document, link or video, and lists the facts with their origin | Give it, if you have one |
| 3. Concept | Three storylines and three styles | **Pick one** |
| 4. Script and voice plan | Every scene with the exact words, plus three speakers and a voice style | **Approve or change it** |
| 5. Design | Two or three still pictures of your video, with its colours and fonts | **Approve or change it** |
| 6. Voice and animation | Voiceover first, then scenes timed to it | Wait |
| 7. Preview | The finished video to watch | **Approve it**, then the MP4 is rendered |

Say "go straight through, no approval" to skip the stops.

**Out of quota halfway?** Progress is saved to `CEKPOIN.md` in the project folder at every stage and after every scene. In another chat, account or AI app with this plugin, open the same folder (or attach the checkpoint file) and say **"Continue the video from CEKPOIN.md"**. Approved work is not made again. API keys are never saved in it.

### What you can do

- **Post anywhere:** TikTok, Reels and Shorts (1080×1920), YouTube and presentations (1920×1080), feeds (1080×1350 or 1080×1080). One script can become two shapes.
- **Start from your own material:** web articles, PDF, Word, PowerPoint, Excel, text, Markdown and public YouTube videos.
- **Borrow a style from a video:** attach a Reel, TikTok or any MP4 as a style guide, as content, or both. It takes the style, not the footage.
- **Choose from 51 styles and 14 video types:** watch the samples in the [Style Gallery](http://styleanimasi.isparmo.com) and copy the prompt.

### Voiceover

Gemini TTS (`gemini-3.8-flash-tts`) is the default, Bahasa Indonesia included.

- **With an API key (automatic):** get one from [Google AI Studio](https://aistudio.google.com/apikey) and put it in a `.env` file in your video project: `GEMINI_API_KEY=your_key`. Never commit that file or paste the key into a chat.
- **Without a key (by hand):** you get a guide with the speaker, the style and the text to paste into Google AI Studio. Upload the `.wav` files and the work goes on from there.
- **Other choices:** your own recording, HeyGen, ElevenLabs, Kokoro, or no voiceover.

### Good to know

- **What leaves your computer:** the script's words go to Google for the voiceover, unless you record your own. YouTube links go to Gemini, and a video's sound only after you agree.
- **AI plan quota:** how much is left is shown at the start, before the render and at the end. The first time, you are asked for permission, because it reads your AI app's sign-in on your computer and asks only that provider. Works with Claude Code, Codex and Grok sign-ins; elsewhere it may show as unknown.
- **The preview opens your browser** by itself the first time you use it in a project. After that you get a link, which works for one hour; ask for a new one when it has expired.
- **Your preferences can be remembered:** say "always use blue" and it is kept on your computer for the next videos. Ask to see the list or to remove an item.
- **YouTube** gives AI notes, not a transcript. Check numbers and quotes.
- **TikTok and Reels links** cannot be read. Save the video from the app, when its owner allows it, and attach the file.
- **Eight styles take longer** and look a little different from the gallery, because they are built by hand: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa, pohon-garis.
- **Other people's work:** retell it, credit it, and use pictures, footage or music only with permission.

<details>
<summary><b>Claude Code and other AI apps</b></summary>

The app must be able to run programs on your computer. The web chat of ChatGPT cannot. For the Gemini web app there is a separate edition, see the next section.

| App | How to install |
| --- | --- |
| **Claude Code** | `claude plugin marketplace add masisparmo/hyperframes`, then `claude plugin install hyperframes@hyperframes` |
| **Antigravity** | In your project folder: `npx skills add masisparmo/hyperframes`, choose **all nine skills** and **Antigravity** |
| **Codex** | The same command, choose **Codex** |
| **Gemini CLI** | `gemini extensions install https://github.com/masisparmo/hyperframes` |
| **ChatGPT desktop app** | Add `masisparmo/hyperframes` as a marketplace under **Plugins** and work in **Codex** mode. Depends on your plan |
| **Cursor** | Copy this repository to `~/.cursor/plugins/local/hyperframes` |

Only Claude has been tested. For the others the installation files are provided, and how strictly the approval steps are followed depends on the model.

</details>

<details>
<summary><b>Gemini web app (gemini.google.com)</b></summary>

A lighter edition that needs no Node.js or FFmpeg: Gemini writes the script and the animation, and Google Chrome on your computer makes the MP4.

1. Download [hyperframes-gemini.zip](https://github.com/masisparmo/hyperframes/raw/main/gemini-app/hyperframes-gemini.zip).
2. In Gemini: **Customize → Skills → Create → Upload**, choose the ZIP, then **Create**.
3. Ask for a video. After the script you get a voiceover guide and a file `video.html`.
4. Open `video.html` in Chrome, choose your `.wav`, press **Buat MP4** (Make MP4).

It has 45 of the 51 styles: 31 match the gallery well, 14 are simpler, and six (mostly 3D) are not available. Caption timing is an estimate. `video.html` needs an internet connection, because it loads the drawing engine from this repository. The MP4 step has been tested in Chrome; the skill has not yet been tested inside Gemini. Source: [gemini-app](gemini-app).

</details>

<details>
<summary><b>Updating and problems</b></summary>

- **Update:** sync the marketplace, remove the plugin and install it again, then open a new chat. The version number follows the HyperFrames release, so a change here may not show up as an update by itself.
- **Duplicate skills:** keep either this edition or the official HyperFrames plugin, not both.
- **Something does not render:** ask "run hyperframes doctor". It checks Node.js, FFmpeg and Chrome.
- **In a Claude cloud session:** allow `generativelanguage.googleapis.com` in claude.ai under **Settings → Capabilities** for the voiceover.

</details>

<details>
<summary><b>The nine skills</b></summary>

| Skill | For |
| --- | --- |
| `hyperframes` | The main skill: concept, script, scenes, styles, render rules |
| `media-use` | Voiceover, music, sound effects, images, transcripts |
| `hyperframes-cli` | Preview, check and render commands |
| `hyperframes-registry` | Ready-made charts, maps, captions, transitions |
| `slideshow` | Presentations with a presenter mode |
| `figma` | Figma designs in a video |
| `remotion-to-hyperframes` | Porting Remotion projects |
| `reverse-any-video` | Rebuilding a video frame by frame (HyperFrames Pro) |
| `style-sampling` | Episodes in five series styles (HyperFrames Pro) |

</details>

---

## Bahasa Indonesia

Buat video cukup dengan mengobrol bersama agen AI seperti Claude. Beri topik, dokumen, atau video acuan. Claude menawarkan konsep, menulis naskah, menunggu persetujuan Anda, menambahkan VO Gemini, menganimasikannya, lalu merender MP4.

Repo ini adalah edisi modifikasi yang lebih ramping dari [skill HyperFrames buatan HeyGen](https://github.com/heygen-com/hyperframes). Ini bukan rilis resmi HeyGen.

**Versi saat ini:** berbasis HyperFrames 0.10.63, Desember 2026.

### Mulai cepat

1. **Pasang plugin.** Di aplikasi Claude Desktop: **Customize → Plugins → Add marketplace**, masukkan `masisparmo/hyperframes`, lalu pasang **hyperframes**.
2. **Pasang dua program yang dibutuhkan:**

   | Windows | macOS |
   | --- | --- |
   | `winget install OpenJS.NodeJS.LTS` | `brew install node` |
   | `winget install Gyan.FFmpeg` | `brew install ffmpeg` |

   Di Windows, tutup dan buka lagi aplikasinya setelah itu. Node.js harus versi 22.19 atau lebih baru.
3. **Buka chat baru dan minta:**

   > Buat Reels 30 detik tentang manfaat menanam pohon, pakai style-gallery no. 24 (papercut), VO bahasa Indonesia.

### Alur pembuatan video

| Tahap | Yang terjadi | Anda |
| --- | --- | --- |
| 1. Tujuan | Menentukan ukuran dan area aman teks | Sebutkan platform dan durasinya |
| 2. Sumber | Membaca dokumen, tautan, atau video Anda, lalu mencatat fakta beserta asalnya | Berikan, kalau ada |
| 3. Konsep | Tiga alur cerita dan tiga style | **Pilih satu** |
| 4. Naskah dan konsep VO | Setiap adegan dengan kalimat persisnya, ditambah tiga pilihan pembicara dan style suara | **Setujui atau revisi** |
| 5. Desain | Dua atau tiga gambar diam dari video Anda, dengan warna dan font-nya | **Setujui atau revisi** |
| 6. VO dan animasi | Suara dulu, lalu adegan mengikuti suaranya | Tunggu |
| 7. Preview | Video jadi untuk ditonton | **Setujui**, lalu MP4 dirender |

Katakan "langsung buat saja, tanpa persetujuan" kalau ingin melewati tahap berhenti.

**Token habis di tengah jalan?** Progres disimpan ke `CEKPOIN.md` di folder proyek pada setiap tahap dan setiap adegan selesai. Di chat, akun, atau aplikasi AI lain yang sudah dipasangi plugin ini, buka folder yang sama (atau lampirkan file cekpoinnya), lalu katakan **"Lanjutkan video dari CEKPOIN.md"**. Yang sudah disetujui tidak dibuat ulang. API key tidak pernah ikut tersimpan.

### Yang bisa dilakukan

- **Untuk platform apa saja:** TikTok, Reels, dan Shorts (1080×1920), YouTube dan presentasi (1920×1080), feed (1080×1350 atau 1080×1080). Satu naskah bisa dibuat dalam dua ukuran.
- **Mulai dari bahan Anda:** artikel web, PDF, Word, PowerPoint, Excel, teks, Markdown, dan video YouTube publik.
- **Mengambil gaya dari video:** lampirkan Reels, TikTok, atau MP4 apa pun sebagai panduan gaya, sumber isi, atau keduanya. Yang diambil gayanya, bukan cuplikannya.
- **Memilih dari 51 style dan 14 jenis video:** lihat contohnya di [Style Gallery](http://styleanimasi.isparmo.com), lalu salin prompt-nya.

### VO (voice over)

Gemini TTS (`gemini-3.8-flash-tts`) menjadi suara utama, termasuk untuk bahasa Indonesia.

- **Dengan API key (otomatis):** ambil di [Google AI Studio](https://aistudio.google.com/apikey), lalu simpan di file `.env` pada folder proyek video: `GEMINI_API_KEY=isi_key_anda`. Jangan mengunggah file itu ke GitHub atau menempel key di chat.
- **Tanpa key (manual):** Anda mendapat panduan berisi pembicara, style, dan teks untuk ditempel di Google AI Studio. Upload file `.wav`-nya, lalu pengerjaan dilanjutkan.
- **Pilihan lain:** rekaman suara sendiri, HeyGen, ElevenLabs, Kokoro, atau tanpa VO.

### Yang perlu diketahui

- **Data yang dikirim keluar:** kalimat naskah dikirim ke Google untuk VO, kecuali Anda merekam sendiri. Tautan YouTube dikirim ke Gemini, sedangkan suara video hanya setelah Anda setuju.
- **Kuota AI:** sisa kuota ditampilkan di awal, sebelum render, dan di akhir. Pertama kali Anda dimintai izin, karena pengecekan ini membaca data login aplikasi AI di komputer Anda dan hanya bertanya ke penyedianya. Berlaku untuk login Claude Code, Codex, dan Grok; di aplikasi lain kuotanya mungkin tidak terbaca.
- **Preview membuka browser otomatis** saat pertama kali dipakai di sebuah proyek. Setelah itu Anda cukup mendapat tautannya, yang berlaku satu jam; minta tautan baru kalau sudah kedaluwarsa.
- **Preferensi Anda bisa diingat:** katakan "selalu pakai warna biru", lalu pilihan itu disimpan di komputer Anda untuk video berikutnya. Anda bisa meminta daftarnya atau menghapus isinya.
- **YouTube** menghasilkan catatan AI, bukan transkrip. Periksa angka dan kutipannya.
- **Tautan TikTok dan Reels** tidak bisa dibaca. Simpan videonya lewat aplikasi, kalau pemiliknya mengizinkan, lalu lampirkan filenya.
- **Delapan style lebih lama dibuat** dan sedikit berbeda dari galeri karena dibangun khusus: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa, pohon-garis.
- **Karya orang lain:** ceritakan ulang, sebutkan sumbernya, dan pakai gambar, cuplikan, atau musiknya hanya dengan izin.

<details>
<summary><b>Claude Code dan aplikasi AI lain</b></summary>

Aplikasinya harus bisa menjalankan program di komputer Anda. Chat web ChatGPT tidak bisa. Untuk Gemini versi web ada edisi tersendiri, lihat bagian berikutnya.

| Aplikasi | Cara memasang |
| --- | --- |
| **Claude Code** | `claude plugin marketplace add masisparmo/hyperframes`, lalu `claude plugin install hyperframes@hyperframes` |
| **Antigravity** | Di folder proyek: `npx skills add masisparmo/hyperframes`, pilih **kesembilan skill** dan **Antigravity** |
| **Codex** | Perintah yang sama, pilih **Codex** |
| **Gemini CLI** | `gemini extensions install https://github.com/masisparmo/hyperframes` |
| **Aplikasi desktop ChatGPT** | Tambahkan `masisparmo/hyperframes` sebagai marketplace di **Plugins**, lalu pakai mode **Codex**. Tergantung paket Anda |
| **Cursor** | Salin repo ini ke `~/.cursor/plugins/local/hyperframes` |

Baru Claude yang sudah diuji. Untuk aplikasi lain, file pemasangannya sudah disediakan, dan kepatuhan pada tahap persetujuan bergantung pada modelnya.

</details>

<details>
<summary><b>Gemini versi web (gemini.google.com)</b></summary>

Edisi yang lebih ringan, tanpa Node.js dan FFmpeg: Gemini menulis naskah dan animasinya, lalu Google Chrome di komputer Anda membuat MP4-nya.

1. Unduh [hyperframes-gemini.zip](https://github.com/masisparmo/hyperframes/raw/main/gemini-app/hyperframes-gemini.zip).
2. Di Gemini: **Customize → Skills → Create → Upload**, pilih ZIP-nya, lalu **Create**.
3. Minta dibuatkan video. Setelah naskah disetujui, Anda mendapat panduan VO dan file `video.html`.
4. Buka `video.html` di Chrome, pilih file `.wav`, lalu tekan **Buat MP4**.

Tersedia 45 dari 51 style: 31 cocok dengan galeri, 14 lebih sederhana, dan enam (kebanyakan 3D) tidak tersedia. Waktu caption berupa perkiraan. `video.html` butuh internet, karena mesin gambarnya dimuat dari repo ini. Pembuatan MP4 sudah diuji di Chrome, tetapi skill ini belum diuji di dalam Gemini. Sumbernya: [gemini-app](gemini-app).

</details>

<details>
<summary><b>Memperbarui dan mengatasi masalah</b></summary>

- **Memperbarui:** sync marketplace, hapus plugin lalu pasang lagi, kemudian buka chat baru. Nomor versinya mengikuti rilis HyperFrames, jadi perubahan di sini belum tentu terdeteksi otomatis.
- **Skill dobel:** pakai edisi ini atau plugin HyperFrames resmi, jangan keduanya.
- **Gagal render:** minta "jalankan hyperframes doctor" untuk memeriksa Node.js, FFmpeg, dan Chrome.
- **Di cloud Claude:** izinkan `generativelanguage.googleapis.com` di claude.ai, menu **Settings → Capabilities**, supaya VO bisa dibuat.

</details>

<details>
<summary><b>Sembilan skill</b></summary>

| Skill | Kegunaan |
| --- | --- |
| `hyperframes` | Skill utama: konsep, naskah, adegan, style, aturan render |
| `media-use` | VO, musik, efek suara, gambar, transkrip |
| `hyperframes-cli` | Perintah preview, pemeriksaan, dan render |
| `hyperframes-registry` | Grafik, peta, caption, dan transisi siap pakai |
| `slideshow` | Presentasi dengan mode presenter |
| `figma` | Desain Figma di dalam video |
| `remotion-to-hyperframes` | Memindahkan proyek Remotion |
| `reverse-any-video` | Membuat ulang video frame demi frame (HyperFrames Pro) |
| `style-sampling` | Episode dalam lima gaya serial (HyperFrames Pro) |

</details>

---

<details>
<summary><b>For maintainers / Untuk pengelola repo</b></summary>

- **Version:** the number must be the same in `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `plugin.json` and `gemini-extension.json`. It decides which HyperFrames release is downloaded from npm, so use only a published one. Change it in the two "Current version" lines above as well.
- **Left out of HeyGen's version on purpose, keep it out when updating:** the community skill `agent-wrapped`, and HeyGen's wording of the plan quota check. Here the check runs at three moments, asks permission once and keeps the answer with `hyperframes memory` (`skills/hyperframes-cli/references/upgrade-info-misc.md`). Take skill text from the release tag (`v0.10.63`), not from HeyGen's `main`, which can describe commands the published engine does not have yet.
- **Original repository:** everything from before the slimming is on the branch [`arsip-lengkap`](https://github.com/masisparmo/hyperframes/tree/arsip-lengkap).
- **Where the additions are:** `skills/hyperframes/references` (`output-format`, `sources`, `video-reference`, `style-catalog`, `script-approval`, `design-approval`, `checkpoint`, `hook-cta`, `setup`), `skills/hyperframes/scripts` (`read-source`, `study-video`, `style`, `add-font`, `local-libs`, `checkpoint`), `skills/hyperframes/assets/style-catalog.json`, and `skills/media-use/audio` (`references/gemini-tts`, `references/manual-vo`, `scripts/manual-vo`, `scripts/transcribe-fallback`).
- **Tests:** `node --test skills/hyperframes/scripts/*.test.mjs skills/media-use/audio/scripts/*.test.mjs`. Two tests in `literal-media-paths.test.mjs` fail here because they compare with source code that only the full repository has.

</details>

## License / Lisensi

[Apache License 2.0](LICENSE). HyperFrames is made by [HeyGen](https://github.com/heygen-com/hyperframes). This edition is modified and maintained by [masisparmo](https://github.com/masisparmo). The way reference videos are studied was inspired by [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0); no code was taken from it.
