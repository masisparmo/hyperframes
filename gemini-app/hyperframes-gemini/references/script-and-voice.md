# Naskah dan VO

## Naskah

- Kecepatan bicara bahasa Indonesia sekitar 2,3 sampai 2,6 kata per detik: 30 detik = 65 sampai 75 kata, 60 detik = 135 sampai 150 kata.
- 30 detik = 4 atau 5 adegan. Satu adegan satu gagasan, minimal 3 detik.
- Adegan pertama langsung ke pertanyaan atau kejutan, tanpa salam. Adegan terakhir berisi simpulan atau satu ajakan.
- Tulis seperti orang berbicara: kalimat pendek, angka dibulatkan, singkatan ditulis cara bacanya.
- Teks di layar paling banyak 5 kata per bagian, bukan salinan VO.
- Sumber fakta ditulis kecil di adegan terakhir.

Format yang ditunjukkan:

| Adegan | Visual | VO |
| --- | --- | --- |
| 1 (sekitar 6 dtk) | apa yang tergambar, urut | "teks persis" |

Di bawahnya: jumlah kata, perkiraan durasi, sumber fakta. Lalu konsep VO:

| Pilihan | Pembicara | Karakter |
| --- | --- | --- |
| 1 (disarankan) | dari daftar "Suara yang cocok" di bawah | |
| 2 | | |
| 3 | | |

Style suara: suasana, tempo, dan nada dalam satu baris. Cara baca: nama, angka, atau kata asing yang rawan salah ucap.

Akhiri dengan: "Setuju dengan pembicara 1, pilih yang lain, atau ada yang diubah?"

## Panduan VO (tulis lengkap, isi bagian dalam kurung siku)

> **Membuat suara di Google AI Studio**
> 1. Buka https://aistudio.google.com/generate-speech dan masuk dengan akun Google.
> 2. Pilih **Create new dialog**, dengan **satu** pembicara.
> 3. Di **Run settings**, pilih model **Gemini 3.8 Flash TTS**.
> 4. Di **Speaker 1**, pilih suara: [pembicara yang sudah dipilih], dengan [dua lainnya] sebagai cadangan, masing-masing dengan karakternya. Dengarkan contohnya dulu.
> 5. Tempel di kolom **Style**: [blok kode berisi suasana, tempo, dan nada dalam satu baris]
> 6. Tempel di kolom teks: [blok kode berisi seluruh VO; di antara dua adegan beri satu baris `<short pause>`]
> 7. Klik **Run**, dengarkan, dan ulangi bila ada yang salah baca.
> 8. Klik ikon unduh di pemutar, simpan sebagai `vo-lengkap.wav`. Jangan diubah ke MP3.
>
> Letak tombol bisa sedikit berbeda kalau Google mengubah tampilannya.

`<short pause>` wajib ada di antara adegan, karena jeda itu yang dipakai untuk menentukan pergantian adegan.

Suara yang cocok: penjelasan Charon (pria, informatif), Sulafat (wanita, hangat), Iapetus (pria, jernih) · promo Puck, Laomedeia, Fenrir · cerita Sulafat, Algieba, Vindemiatrix · berita Rasalgethi, Kore, Schedar · nasihat Achird (pria, ramah), Gacrux, Achernar · anak Leda, Puck, Aoede.

Tanpa VO: isi `len` (detik) di setiap adegan dan lewati langkah suara.
