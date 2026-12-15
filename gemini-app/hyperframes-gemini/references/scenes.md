# Menulis adegan

```js
const VIDEO = {
  title: "Judul file", w: 1080, h: 1920, fps: 30,
  bg: "#FAFBF6", ink: "#1B1B1B", font: "Patrick Hand",
  captions: true, transition: "slide",      // slide | fade | none
  scenes: [ { vo: "teks VO persis", len: 6 /* opsional, hanya tanpa suara */, bg: "#...", draw() { ... } }, ... ]
};
```

`draw()` dipanggil untuk setiap frame dan menggambar seluruh adegan dari nol. Semua gerak berasal dari `p(a,b)`. Dilarang: `Math.random()`, `Date`, `setTimeout`, `requestAnimationFrame`, gambar atau file dari internet, dan variabel yang berubah di luar `draw()`.

Font lain: ganti `font` dan nama keluarga di tag `<link>` Google Fonts (spasi menjadi `+`).

## Fungsi yang tersedia

| Fungsi | Arti |
| --- | --- |
| `p(a,b,ease)` | kemajuan 0 sampai 1 antara bagian a dan b dari adegan (0 = awal, 1 = akhir); ease `"io"`, `"out"`, `"back"`, `"lin"` |
| `text(isi,x,y,ukuran,k,{color,weight,align,mode,max})` | pusat di x,y; mode `write` (ditulis), `fade`, `pop`; membungkus baris pada lebar `max` |
| `fit(isi,ukuran,max)` | ukuran yang membuat teks muat satu baris |
| `count(dari,ke,k,desimal)` | angka berjalan, sebagai teks |
| `line([[x,y],...],k,warna,tebal)` | garis yang tergambar |
| `path(d,x,y,skala,k,warna,tebal,isi)` | jalur SVG apa pun yang tergambar; titik 0,0 jalur ada di x,y |
| `circle(x,y,r,k,warna,tebal,isi)` | lingkaran |
| `box(x,y,w,h,k,warna,tebal,isi,sudut)` | kotak, x,y = pojok kiri atas |
| `arrow(x1,y1,x2,y2,k,warna,tebal)` | panah |
| `check(x,y,s,k,warna)`, `cross(x,y,s,k,warna)` | centang, silang |
| `cup`, `person`, `heart`, `bulb` `(x,y,s,k,warna,isi,tebal)` | ikon, pusat di x,y |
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

## Contoh lengkap (papan-tulis, 30 detik)

```js
const VIDEO = {
  title: "Kopi Hitam Tanpa Gula", w: 1080, h: 1920, fps: 30,
  bg: "#FAFBF6", ink: "#1B1B1B", font: "Patrick Hand",
  captions: true, transition: "slide",
  scenes: [
    { vo: "Kopi bisa bikin umur lebih panjang? Eits, tunggu dulu. Ternyata cara kamu meminumnya ikut berpengaruh.", draw() {
        text("Kopi = umur panjang?", 540, 330, fit("Kopi = umur panjang?", 150), 1);
        cup(540, 860, 420, p(.12,.5), "#1B1B1B", "#5a3a22");
        arrow(250, 1150, 385, 1000, p(.6,.75), "#2E7BD1");
        text("cara minumnya!", 400, 1230, 96, p(.7,.88), {color:"#2E7BD1"}); } },
    { vo: "Peneliti Tufts University mempelajari data sekitar 46 ribu orang dewasa di Amerika. Minum kopi hitam, atau yang rendah gula dan lemak jenuh, dikaitkan dengan risiko kematian 14 persen lebih rendah dibanding tidak ngopi.", draw() {
        for (let i = 0; i < 4; i++) person(240+i*200, 360, 180, p(.02+i*.04, .2+i*.04), "#1B1B1B", "#CFE3F7");
        text("46 ribu orang", 540, 550, 110, p(.18,.3));
        cup(270, 950, 270, p(.38,.55), "#1B1B1B", "#5a3a22");
        arrow(470, 950, 570, 950, p(.55,.65), "#2E7BD1");
        text("−" + count(0,14,p(.65,.8)) + "%", 800, 940, 200, p(.64,.66), {color:"#2E7BD1"});
        text("risiko kematian lebih rendah", 540, 1210, 84, p(.78,.92)); } },
    { vo: "Tapi kopi tinggi gula dan lemak jenuh? Kaitan itu tidak terlihat.", draw() {
        text("gula + krimer", 540, 330, 130, p(.02,.2));
        cup(540, 800, 380, p(.05,.4), "#1B1B1B", "#d9b98c");
        cross(540, 800, 440, p(.55,.75), "#D6502F", 24);
        text("kaitan tidak terlihat", 540, 1180, 110, p(.7,.9), {color:"#D6502F"}); } },
    { vo: "Ingat, ini baru kaitan, bukan bukti sebab-akibat. Jadi kalau mau ngopi, kurangi gulanya dulu.", draw() {
        text("kaitan ≠ sebab-akibat", 540, 330, fit("kaitan ≠ sebab-akibat", 130), p(0,.25));
        cup(500, 800, 380, p(.25,.55), "#1B1B1B", "#5a3a22");
        check(830, 950, 150, p(.6,.72));
        text("kurangi gulanya", 540, 1170, 120, p(.68,.86), {color:"#2E9E5B"});
        text("Sumber: Tufts University, 2025", 540, 1300, 46, p(.5,.6), {mode:"fade"}); } },
  ]
};
```
