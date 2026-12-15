# Skill HyperFrames, edisi masisparmo

[English](README.md) | **Bahasa Indonesia**

Buat video cukup dengan mengobrol bersama Claude. Anda memberi topik, dokumen, atau video acuan. Claude menawarkan konsep, menulis naskah, menunggu persetujuan Anda, membuat VO dengan Gemini TTS, menganimasikannya, lalu merender MP4.

Repo ini adalah versi ramping dan dimodifikasi dari skill [HyperFrames buatan HeyGen](https://github.com/heygen-com/hyperframes) (Apache 2.0). Ini bukan rilis resmi HeyGen.

![Cuplikan hasil render tiga style dari galeri: papercut, papan-tulis, dan kinetik-warna](.github/styles.jpg)

## Yang ditambahkan di edisi ini

| | |
| --- | --- |
| **Pas untuk Claude** | Hanya berisi sembilan skill dan pengaturan plugin, sekitar 360 file, bukan 11.000, sehingga bisa disinkronkan ke Claude |
| **VO Gemini** | `gemini-3.8-flash-tts` menjadi suara utama, termasuk untuk bahasa Indonesia. HeyGen, ElevenLabs, dan Kokoro tetap bisa dipakai kalau Anda menyebutnya |
| **Persetujuan naskah** | Setiap video dengan VO berhenti di `SCRIPT.md` sampai Anda menyetujui kalimatnya |
| **Sumber milik Anda** | Artikel web, PDF, Word, PowerPoint, Excel, teks, Markdown, dan YouTube dirangkum ke `SOURCE.md`, lengkap dengan halaman, sel, atau menit asal tiap fakta |
| **Video acuan** | Video bisa menjadi panduan gaya (`STYLE.md`), sumber isi, atau keduanya. Yang diambil gayanya, bukan cuplikannya |
| **Style Gallery** | 51 style animasi dan 14 jenis video dengan struktur naskah siap pakai. Lihat contohnya di [styleanimasi.isparmo.com](http://styleanimasi.isparmo.com) |
| **Cek kebutuhan** | Memeriksa Node.js, FFmpeg, dan Chrome di awal, serta menyimpan GSAP dan pustaka lain di dalam proyek |

## Cara memasang

**Aplikasi Claude Desktop:** buka **Customize → Plugins → Add marketplace**, masukkan `masisparmo/hyperframes`, lalu pasang **hyperframes**.

**Claude Code:**

```
claude plugin marketplace add masisparmo/hyperframes
claude plugin install hyperframes@hyperframes
```

Memperbarui: sync marketplace-nya, lalu hapus dan pasang lagi plugin. Nomor versinya mengikuti rilis HyperFrames yang dipakai, jadi perubahan di repo ini belum tentu terdeteksi otomatis sebagai pembaruan.

Kalau Anda juga memasang plugin HyperFrames resmi, pakai salah satu saja.

## Yang dibutuhkan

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

Kalau berjalan di cloud Claude, izinkan `generativelanguage.googleapis.com` di claude.ai, menu **Settings → Capabilities**.

## Cara memakai

Minta dengan kalimat Anda sendiri:

> Buat video pakai style-gallery no. 24 (papercut), tentang manfaat menanam pohon, 30 detik, VO bahasa Indonesia.

> Buat video penjelasan 45 detik dari PDF ini.

> Reels ini panduan gaya saja. Buat video tentang hemat listrik dengan gaya itu.

### Alur pembuatan video

1. **Sumber atau video acuan**, kalau ada, dibaca dan dirangkum.
2. **Konsep:** tiga alur cerita dan tiga style. Anda memilih.
3. **Naskah:** per adegan, dengan kalimat persis yang akan dibacakan. Anda menyetujui atau merevisi.
4. **VO**, lalu animasi yang mengikuti suaranya.
5. **Preview.** Setelah Anda setuju, MP4 dirender.

Katakan "langsung buat saja, tanpa persetujuan" kalau ingin melewati tahap berhenti.

## Sembilan skill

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

## Yang perlu diketahui

- **Data yang dikirim keluar:** kalimat naskah dikirim ke Google untuk dijadikan suara. Tautan YouTube, atau suara video kalau Anda mengizinkan, dikirim ke Gemini untuk dibaca. Media buatan HeyGen memakai akun HeyGen Anda.
- **YouTube** hanya bisa untuk video publik. Hasilnya catatan AI, bukan transkrip, jadi periksa angka dan kutipannya.
- **Tautan TikTok dan Reels** tidak bisa dibaca. Simpan videonya lewat aplikasi kalau pemiliknya mengizinkan, lalu lampirkan filenya.
- **Delapan style di galeri** berasal dari mesin animasi lain dan dibangun khusus di sini, sehingga lebih lama dan sedikit berbeda: stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa, dan pohon-garis.
- **Karya orang lain:** ceritakan ulang, sebutkan sumbernya, dan pakai gambar, cuplikan, atau musiknya hanya dengan izin.

## Untuk pengelola repo

- Jangan mengubah `version` di `.claude-plugin/plugin.json` sembarangan. Angka itu menentukan rilis HyperFrames yang diunduh dari npm, jadi harus versi yang sudah dirilis.
- Isi lengkap repo sebelum dirampingkan ada di branch [`arsip-lengkap`](https://github.com/masisparmo/hyperframes/tree/arsip-lengkap).
- Tambahan utama, semuanya di `skills/hyperframes`: `references/script-approval.md`, `sources.md`, `video-reference.md`, `style-catalog.md`, `setup.md`; `scripts/read-source.mjs`, `study-video.mjs`, `style.mjs`, `add-font.mjs`, `local-libs.mjs`; `assets/style-catalog.json`. Pengaturan Gemini ada di `skills/media-use`.
- Tes: `node --test skills/hyperframes/scripts/*.test.mjs`. Dua tes di `literal-media-paths.test.mjs` gagal di sini karena membandingkan dengan kode sumber yang hanya ada di repo lengkap.

## Lisensi dan kredit

Apache License 2.0, lihat [LICENSE](LICENSE). HyperFrames dibuat oleh [HeyGen](https://github.com/heygen-com/hyperframes); edisi ini dimodifikasi dan dikelola oleh [masisparmo](https://github.com/masisparmo).

Cara mempelajari video acuan (melihat gambar kunci dulu, memisahkan hasil ukur dari dugaan, mencantumkan menit) terinspirasi dari [rea-video](https://github.com/JuneYaooo/rea-video) (Apache 2.0). Tidak ada kode yang diambil dari sana.
