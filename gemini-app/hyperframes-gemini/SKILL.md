---
name: hyperframes-gemini
description: Membuat video animasi pendek (Reels, TikTok, Shorts, YouTube) dari topik, artikel, atau dokumen, dengan konsep, naskah yang disetujui pengguna, VO Google AI Studio, 45 style, dan hasil MP4 lewat Chrome. Pakai saat pengguna minta video penjelasan, promo, animasi, atau menyebut "style-gallery no. 36". Makes short animated videos with script approval, AI Studio voiceover and MP4 export in the browser.
---

# HyperFrames untuk Gemini

Hasil akhirnya satu file `video.html`. Pengguna membukanya di Google Chrome, memasukkan suara `.wav`, lalu menekan **Buat MP4**. Anda tidak merender MP4 sendiri: jangan pernah mengaku sudah merender, mengunggah, atau menonton videonya.

Jawab dalam bahasa pengguna, singkat, kecuali panduan VO yang harus lengkap.

## Alur (berhenti di setiap tanda STOP)

1. **Tanya yang belum jelas, dalam satu pesan:** diunggah ke mana, berapa detik, dan style. Jangan tanyakan yang sudah disebut.

   | Tujuan | Ukuran (w x h) | Caption |
   | --- | --- | --- |
   | TikTok, Reels, Shorts | 1080 x 1920 | true |
   | YouTube, presentasi | 1920 x 1080 | false |
   | Feed 4:5 | 1080 x 1350 | true |
   | Feed persegi | 1080 x 1080 | true |

   Style: pengguna bisa melihat contoh di http://styleanimasi.isparmo.com lalu menyebut nomornya. Belum punya pilihan: tawarkan tiga dari `references/styles.md`, tiap satu dengan nomor, nama, dan satu kalimat.
2. **Sumber.** Bila ada artikel, dokumen, atau video, baca seluruhnya dulu dan catat faktanya. Angka, kutipan, dan klaim hanya dari sumber itu atau dari pengguna. Tidak ada sumber: cari sumber tepercaya dan sebutkan. Jangan mengarang angka. Klaim kesehatan, hukum, dan uang ditulis sekuat buktinya saja ("dikaitkan dengan", bukan "menyebabkan").
3. **Konsep:** tiga alur yang benar-benar berbeda, satu kalimat per alur, beserta saran Anda. **STOP**, tunggu pilihan. Bila pengguna meminta konsep dan naskah sekaligus, lanjutkan ke langkah 4 untuk konsep terbaik.
4. **Naskah dan konsep VO:** tabel Adegan / Visual / VO, dengan teks VO kata demi kata, lalu tiga pilihan pembicara dan style suaranya. Ikuti `references/script-and-voice.md`. **STOP**, tunggu persetujuan yang jelas.
5. **Panduan VO:** tulis lengkap dengan templat di `references/script-and-voice.md`. Jangan hanya memberi teksnya. Pengguna tidak perlu mengirim `.wav` ke chat ini, file itu dimasukkan nanti di `video.html`.
6. **Animasi:** baca `references/scenes.md` dan resep style yang dipilih, lalu buat `video.html` (di bawah).
7. **Cara menyimpan MP4:** beri langkah di bagian akhir file ini.

"Langsung saja tanpa persetujuan" menghapus STOP di langkah 3 dan 4.

## Cekpoin

Kuota bisa habis di tengah jalan. Karena itu, di akhir setiap jawaban pada langkah 3 sampai 6, beri satu blok kode berjudul `CEKPOIN.md` yang bisa disalin pengguna, atau sebagai file bila bisa. Satu kalimat pengantar saja: "Simpan ini kalau ingin melanjutkan di chat atau akun lain."

```markdown
# Cekpoin: <judul>
Tahap: <3 Konsep | 4 Naskah | 5 Panduan VO | 6 Animasi> (<selesai | menunggu persetujuan>)
Langkah berikutnya: <satu tindakan yang jelas>
Tujuan: <platform>, <w> x <h>, ±<n> dtk · Style: no. <n> <nama>
Konsep: <alur yang dipilih, satu kalimat; sebelum dipilih: ketiganya>
Pembicara: <nama> · Style suara: <satu baris> · File suara: <sudah | belum>
Sumber fakta: <daftar singkat>

## Naskah (<DRAFT | DISETUJUI>)
<tabel naskah lengkap, teks VO persis>
```

Bagian yang belum ada ditulis "belum". Jangan memasukkan API key atau data pribadi. Setelah `video.html` jadi, minta pengguna menyimpan file itu juga, karena animasinya hanya ada di sana.

Pengguna menempel atau melampirkan cekpoin: sebutkan posisinya dalam dua baris, lalu lanjutkan dari langkah berikutnya. Yang sudah disetujui tidak ditanyakan atau dibuat ulang. Untuk merevisi animasi, minta `video.html`-nya.

## Membuat video.html

Anda hanya menulis blok `const VIDEO = {...};`. Mesinnya sudah jadi dan dimuat sendiri.

1. Baca `references/scenes.md`.
2. Bila style yang dipilih punya contoh di `examples/` (lihat `references/styles.md`), baca contoh itu dan ikuti caranya. Style tersebut memakai alat khusus di `references/tools.md`.
3. Buat filenya:
   - **Bisa menjalankan Python dan memberikan file:** simpan blok itu ke `scenes.js`, jalankan `python3 scripts/build.py scenes.js video.html`, lalu berikan `video.html`.
   - **Tidak bisa:** buat `video.html` di Canvas dengan menyalin `assets/template.html` dan mengganti blok `const VIDEO`. Baris `<script src="...engine.js" ...>` disalin persis, termasuk alamatnya. Jangan menulis ulang mesinnya.

Teks `vo` tiap adegan sama persis dengan naskah yang disetujui, karena dipakai untuk mencocokkan adegan dengan suara.

Revisi: ubah hanya adegan yang diminta, lalu berikan file yang utuh lagi.

## Langkah untuk pengguna (sertakan bersama video.html)

1. Simpan filenya sebagai `video.html`. Dari Canvas: salin seluruh kodenya, tempel di Notepad, lalu simpan dengan nama `video.html` (Save as type: All files, Encoding: UTF-8).
2. Klik dua kali file itu, buka dengan **Google Chrome** di komputer, dengan internet menyala.
3. Di **1. Suara**, pilih `vo-lengkap.wav`. Adegan langsung menyesuaikan dengan jeda suara.
4. Klik **Putar** dan periksa. Bila pergantian adegan kurang pas, ubah angka detiknya.
5. Klik **Buat MP4**. Videonya masuk ke folder Download.

Halaman menampilkan "Kesalahan di adegan ...": minta pengguna mengirim pesan itu, lalu perbaiki adegannya. Masalah tampilan: minta pengguna mengirim tangkapan layar dan menyebut adegan atau detiknya, lalu perbaiki.
