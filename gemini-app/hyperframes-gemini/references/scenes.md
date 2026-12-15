# Menulis adegan

```js
const VIDEO = {
  title: "Judul file", w: 1080, h: 1920,
  bg: "#FAFBF6", ink: "#1B1B1B", font: "Patrick Hand", fonts: ["Anton"],  // fonts: huruf tambahan, boleh tidak ada
  captions: true,            // true | false | "pop" (1-2 kata besar, untuk stick-figure)
  transition: "slide",       // slide | fade | zoom | whip | none
  scenes: [ { vo: "teks VO persis", len: 6 /* opsional, hanya tanpa suara */, bg: "#...", captions: false, transition: "fade", draw() { ... } }, ... ]
};
```

`draw()` dipanggil untuk setiap frame dan menggambar seluruh adegan dari nol. Semua gerak berasal dari `p(a,b)`. Dilarang: `Math.random()`, `Date`, `setTimeout`, `requestAnimationFrame`, gambar atau file dari internet, dan variabel yang berubah di luar `draw()`.

Huruf dimuat sendiri dari Google Fonts menurut `font` dan `fonts`. Data yang dipakai beberapa adegan (misalnya titik rute) ditulis sebagai `const` di atas `const VIDEO`.

## Fungsi yang tersedia

| Fungsi | Arti |
| --- | --- |
| `p(a,b,ease)` | kemajuan 0 sampai 1 antara bagian a dan b dari adegan (0 = awal, 1 = akhir); ease `"io"`, `"out"`, `"back"`, `"lin"`. a boleh negatif: gerak sudah berjalan saat adegan mulai |
| `P(a,b)` | seperti `p`, tetapi dihitung dari seluruh video; untuk progress bar |
| `T`, `W`, `H` | detik sejak adegan mulai, lebar, tinggi; `T` untuk gerak yang terus berjalan (`Math.sin(T*2)`) |
| `mix(a,b,k)`, `clamp(x)`, `rnd(n)` | nilai antara a dan b, batasi 0..1, acak yang tetap |
| `text(isi,x,y,ukuran,k,{color,weight,align,mode,max})` | pusat di x,y; mode `write` (ditulis), `fade`, `pop`, `rise` (naik); membungkus baris pada lebar `max`. Opsi lain: `top:1` (y = tepi atas), `ls` (jarak huruf, -.03 untuk judul tebal), `lh`, `font`, `outline`. Mengembalikan tinggi blok |
| `fit(isi,ukuran,max,tebal)` | ukuran yang membuat teks muat satu baris |
| `count(dari,ke,k,desimal)` | angka berjalan, sebagai teks |
| `line([[x,y],...],k,warna,tebal)` | garis yang tergambar |
| `path(d,x,y,skala,k,warna,tebal,isi)` | jalur SVG apa pun yang tergambar; titik 0,0 jalur ada di x,y |
| `circle(x,y,r,k,warna,tebal,isi)` | lingkaran |
| `box(x,y,w,h,k,warna,tebal,isi,sudut)` | kotak, x,y = pojok kiri atas |
| `arrow(x1,y1,x2,y2,k,warna,tebal)` | panah |
| `check(x,y,s,k,warna)`, `cross(x,y,s,k,warna)` | centang, silang |
| `cup`, `person`, `heart`, `bulb` `(x,y,s,k,warna,isi,tebal)` | ikon, pusat di x,y |
| `rr(x,y,w,h,sudut,isi,garis,tebal)`, `dot(x,y,r,warna)`, `poly(titik,isi,garis,tebal)` | bentuk langsung jadi, tanpa animasi gambar |
| `at(x,y,()=>{...},putar,skala,alpha)` | gambar di sekitar titik 0,0 yang dipindah, diputar, diskalakan |
| `glow(x,y,r,warna,kuat)`, `sky(atas,bawah)`, `fill(warna)`, `dots()` | latar |
| `cam(zoom,cx,cy,()=>{...})` | kamera yang berpusat di cx,cy |
| `g` | konteks canvas 2D, untuk bentuk lain; bungkus dengan `g.save()` dan `g.restore()` |

`tebal` 0 = tanpa garis tepi. Gambar lain (pohon, rumah, uang) dibuat dari `path`, dengan titik pusat di 0,0 dan ukuran sekitar 200.

## Tata letak: tidak boleh ada yang bertumpuk

Untuk 1080 x 1920, dari atas ke bawah:

| Daerah | y | Isi |
| --- | --- | --- |
| Kosong | 0 - 220 | tertutup tampilan aplikasi |
| Judul | 240 - 450 | satu baris, ukuran 110 sampai 150, pakai `fit()` |
| Gambar utama | 500 - 1080 | satu gambar besar atau satu perbandingan |
| Simpulan | 1120 - 1320 | satu baris, ukuran 80 sampai 120 |
| Caption | 1340 - 1480 | dibuat otomatis, kosongkan |
| Kosong | 1480 - 1920 | tertutup tampilan aplikasi |

Kiri dan kanan 90 px kosong; kanan 150 px mulai y 1000. Untuk 1920 x 1080: judul y 110 - 250, gambar 290 - 830, simpulan 850 - 960 (caption mati).

Ruang yang dipakai, hitung sebelum menaruh sesuatu di dekatnya:

- `cup`: uap sampai `y - 0.8*s`, dasar `y + 0.45*s`, gagang sampai `x + 0.63*s`, kiri `x - 0.4*s`
- `person`, `heart`, `bulb`: `0.5*s` ke segala arah
- `text` satu baris: tinggi `1.1*ukuran`, lebar kira-kira `0.45*ukuran*jumlah huruf`; dua baris membutuhkan dua kali tingginya
- `arrow` berhenti 30 px sebelum benda yang ditunjuk

## Waktu dan gerak

- Benda muncul saat kata itu diucapkan: kata di tengah VO berarti `p(.45,.65)`.
- Frame pertama video tidak boleh kosong: beri judul adegan 1 nilai `k` = 1.
- Adegan selesai tergambar paling lambat di .92 supaya sempat dibaca.
- Setiap 2 sampai 3 detik ada yang berubah. Adegan panjang: tambah angka berjalan, panah, atau `cam` perlahan.
- Satu warna aksen untuk hal terpenting, merah untuk salah, hijau untuk benar.

Sebelum memberikan file, periksa: tanda kurung lengkap, tidak ada tumpang tindih menurut angka di atas, semua `vo` sama dengan naskah, ejaan benar, angka cocok dengan sumber.

Contoh video lengkap 30 detik dengan empat adegan: `examples/36-papan-tulis.js`. Contoh lain di `examples/` masing-masing satu sampai tiga adegan.
