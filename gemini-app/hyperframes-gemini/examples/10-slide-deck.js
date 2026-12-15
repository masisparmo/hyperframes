const VIDEO = { title:"slide", w:1080, h:1920, bg:"#F7FAFB", ink:"#0F172A", font:"Inter", scenes:[
{ vo:"Masalahnya, stok sering habis dan catatan masih manual.", draw() {
  slide({deck:"Warung Digital", page:1, pages:2, title:"Masalah", points:["Stok sering habis tanpa diketahui","Catatan masih manual","Laporan baru ada di akhir bulan"]}, 1, p(.2,.8,"lin")); } },
{ vo:"Solusinya, aplikasi stok otomatis dengan laporan harian di HP.", draw() {
  slide({deck:"Warung Digital", page:2, pages:2, title:"Solusi", points:["Aplikasi stok otomatis","Laporan harian di HP"]}, 1, p(.2,.7,"lin")); } } ] };
