const VIDEO = { title:"saas", w:1080, h:1920, bg:"#08080A", ink:"#FFFFFF", font:"Inter", scenes:[
{ vo:"Catat penjualan toko cukup sekali klik. Struk langsung tercetak.", draw() {
  const y = 640, yk = appRow(1, y), z = p(.5,.65);
  cam(1+.12*z, 540, mix(960,yk,z), () => {
    text("KASIR PINTAR", 80, 300, 34, 1, {align:"left", weight:700, color:"#818CF8", ls:.12});
    text("Catat penjualan cukup sekali klik.", 80, 345, 98, 1, {align:"left", top:1, weight:800, ls:-.035, max:920});
    app({metric:["Waktu hemat", count(0,3,p(.15,.35))+" jam/hari"], rows:["Scan barcode","Cetak struk","Laporan harian"]}, 80, y, 920, p(.05,.18,"out"), p(.15,.4,"lin"), 1, p(.58,.62));
    cursor(mix(980,640,p(.35,.55)), mix(1440,yk,p(.35,.55,"out")), p(.57,.72,"lin")); }); } } ] };
