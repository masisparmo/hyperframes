const VIDEO = { title:"rute", w:1080, h:1920, bg:"#F4F5F5", ink:"#1B1E24", font:"Inter", scenes:[
{ vo:"Dari Pasar Baru ke Stasiun Kota, hanya dua belas menit.", draw() {
  const k = p(.05,.75), c = city([[0,0],[0,2],[2,2],[2,5],[3,5]], k, {far:p(.75,.95)});
  pinRed(...c.end, p(.74,.9), 1.5);
  eta(k<1 ? Math.ceil(12*(1-k))+" menit" : "Sampai", k<1 ? count(3.4,0,k,1)+" km lagi" : "3,4 km dalam 12 menit", 80, 260, 1);
  if (k>=1) eta("Stasiun Kota", "ilustrasi, bukan peta asli", c.end[0], c.end[1]-420, p(.84,.94), {icon:false, align:"center"}); } } ] };
