const VIDEO = { title:"launch", w:1080, h:1920, bg:"#08090F", ink:"#FFFFFF", font:"Inter", scenes:[
{ vo:"Kopi Nusantara. Biji arabika Gayo, sangrai segar tiap minggu. Pesan sekarang.", draw() {
  glow(540, 620, 780, "#E07A0C", .42*p(-.3,.2)+.05*Math.sin(T*2));
  cup(530, 600, 350, p(-.4,.15), "#F5E6D3", "#5a3a22", 10);
  tag("PRODUK BARU", 80, 830, 32, p(.1,.2), {bg:"rgba(224,122,12,.16)", color:"#F2A044", r:40, stroke:"rgba(224,122,12,.5)"});
  text("Kopi Nusantara", 80, 990, fit("Kopi Nusantara",132,900,800), p(.12,.25,"out"), {align:"left", weight:800, ls:-.03, mode:"rise"});
  text("Biji arabika Gayo, sangrai tiap minggu.", 80, 1085, 44, p(.22,.35,"out"), {align:"left", color:"#A5A9B2", weight:500, mode:"rise", max:940});
  ["Sangrai segar","Kirim 1 hari"].forEach((t,i) => feature(t, 80+i*470, 1150, 450, p(.4+i*.08,.5+i*.08,"out")));
  pill("Pesan sekarang", 80, 1310, 46, p(.65,.75), {press:p(.85,.95,"lin")}); }, captions:false } ] };
