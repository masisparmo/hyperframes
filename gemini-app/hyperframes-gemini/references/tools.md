# Alat khusus per style

`k` = kemunculan 0 sampai 1, biasanya `p(a,b)` atau `p(a,b,"out")`. Semua ukuran untuk lebar 1080. Contoh pemakaian ada di `examples/`. Yang bertanda → mengembalikan nilai.

## Kertas (24 papercut, 25 origami, 42 kolase-dokumenter)

- `layer(y, warna, {peak, step, seed, shift, k})`: lapisan bukit kertas dari y sampai bawah. Gambar dari yang terjauh. `shift: T*60*faktor`, faktor makin besar makin dekat.
- `sun(x,y,r,warna,k)`, `cone(x,y,tinggi,warna,k)` pohon kerucut, `title(teks,x,y,ukuran,warna,k)` judul berbayang kertas.
- `cut(nama,x,y,ukuran,warna,k,balik)`: guntingan `kancil`, `ikan`, `perahu`, `rumah`, `burung`, `daun`, `orang`, `pohon`, atau jalur SVG sendiri (pusat 0,0, ukuran sekitar 200).
- Origami: `oMountain(x,yDasar,lebar,tinggi,k,terang,gelap)`, `oTree(x,yDasar,tinggi,k)`, `oBird(x,y,ukuran)`, `oRiver(y,tinggi,k)`, `facet(titik,warna,k,xLipatan)` untuk bentuk lain: selalu satu sisi terang dan satu gelap.
- Kolase: `cork()` latar meja, `clip(judul,x,y,lebar,k,{seed,tilt,mark,rows})` → tinggi, `marker(x,y,w,h,k)` lingkaran spidol, `letters("KATA",x,y,ukuran,k)` huruf guntingan. Tulis "kliping ilustrasi" di layar, dan jangan memakai nama media sungguhan.

## Kartu, promosi, aplikasi (1, 2, 8, 9, 10, 11, 51)

- `tag(teks,x,y,ukuran,k,{bg,color,tilt,r,align,stroke})`: label kecil; `r:40` menjadi kapsul.
- `note(nomor,judul,isi,x,y,lebar,k,{accent,active})` → tinggi: kartu bernomor; taruh kartu berikutnya di `y + tinggi + 34`.
- `card(x,y,w,h,k,{bg,stroke,lw,r,hard,soft,tilt},(w,h)=>{...})`: kartu umum; isinya digambar dari pojok kiri atas kartu.
- `pill(teks,x,y,ukuran,k,{bg,press,align})` tombol, `feature(teks,x,y,lebar,k,{accent,on})` baris fitur.
- `post({name,handle,quote,mark,note},x,y,lebar,k,km)` → tinggi: kartu kutipan; `km` = sorotan pada kata `mark`. Hanya kutipan asli dari pengguna atau sumber.
- `app({metric:[label,nilai],rows:[...]},x,y,lebar,k,kr,active,ka,accent)` → tinggi: panel aplikasi; `appRow(i,y)` → y baris untuk `cursor(x,y,klik)`.
- `slide({deck,page,pages,title,points},k,kp)`: satu halaman slide penuh.
- `progress(y,k,warna,tinggi)` dengan `P(0,1)`, `figure(teks,x,y,lebar,k,{size})` → tinggi: kotak angka.
- `phone({name,status,msgs:[{me,text,k}],input,kin},xTengah,y,tinggi,k)` → `{send,field}`: HP berisi chat; `tap(...q.send,k)` ketukan jari. `browser(alamat,x,y,w,h,k,(w,h)=>{...},{dark})`: jendela browser. Jangan menggambar ulang layar aplikasi sungguhan dari ingatan; sebut sebagai contoh.

## Peta (43, 15)

- `land(titik,{color,edge})` pulau halus, `route(titik,k,warna)` → ujung `[x,y]`, `tipOf(titik,k)` → ujung tanpa menggambar (untuk kamera), `pin(x,y,k,nama)`, `info(teks,x,y,lebar,k)`.
- Urutan dan arah kota harus benar. Selalu tulis "peta stilisasi, bukan skala".
- `city([[0,0],[0,2],[2,2]],k,{seed,far,yaw,size,river})` → `{tip,end,start}`: kota 3D dengan rute lewat persimpangan; `far` 0 ke 1 = kamera menjauh. `pinRed(...c.end,k)`, `eta(judul,keterangan,x,y,k,{icon,align})`. Kotanya karangan: tulis "ilustrasi, bukan peta asli".

## Stick figure (12)

- `world("taman"|"kota"|"ruang"|"kelas", geser)`: latar penuh. Lantai mulai di 56% tinggi. `T*70` membuat tokoh tampak berjalan di taman atau kota.
- `stick(x,yKaki,tinggi,{pose,from,km,face,shirt,stripe,hat,flip,look,k})`
  - pose: `berdiri`, `jalan`, `lari`, `lompat`, `sorak`, `tunjuk`, `pikir`, `angkatbahu`, `panik`, `duduk`, `sedih`; pindah pose: `from:"berdiri", km:p(.2,.35)`
  - face: `senang`, `sedih`, `kaget`, `marah`, `bicara`, `pikir`, `datar`
  - hat: `topi`, `helm`, `bandana`, `rambut`, `kuncir`, atau kosong
- `bubble(teks,x,y,k,{size,max,dir})`: balon kata, x,y = ujung ekor.
- Di 1080 x 1920: kaki di y 1250 sampai 1340, tinggi 500 sampai 640, paling banyak tiga tokoh. Pakai `captions:"pop"`, `transition:"whip"`, font `Poppins`. Baju tiap tokoh tetap sama di semua adegan.
