const JALUR = [[170,760],[430,800],[640,900],[820,985]];
const JAWA = [[-260,700],[20,660],[330,690],[640,790],[940,870],[1300,900],[1340,1070],[1000,1090],[640,1030],[300,960],[0,930],[-240,880]];
const VIDEO = { title:"peta", w:1080, h:1920, bg:"#CCE2E9", ink:"#22262B", font:"Nunito", scenes:[
{ vo:"Dari Jakarta, lewat Cirebon, sampai di Yogyakarta. Sekitar lima ratus enam puluh kilometer.", draw() {
  const k = p(.15,.75), t = tipOf(JALUR, k), z = p(.02,.15)-p(.75,.92);
  cam(1+.9*z, mix(540,t[0],z), mix(940,t[1],z), () => {
    land(JAWA); text("PULAU JAWA", 480, 1130, 40, 1, {color:"#9C8A6B", weight:800, ls:.3});
    route(JALUR, k); pin(170,760,p(.02,.12),"Jakarta"); pin(430,800,p(.34,.44),"Cirebon"); pin(820,985,p(.74,.84),"Yogyakarta"); });
  g.fillStyle="#CCE2E9"; g.fillRect(0,0,W,450);
  text("Rute Mudik", 80, 290, 110, 1, {align:"left", weight:900}); text("peta stilisasi, bukan skala", 80, 385, 42, 1, {align:"left", weight:700, color:"#6E7F86"});
  info("± "+count(0,560,k)+" km · "+(k<1?"dalam perjalanan":"sampai"), 80, 1230, 908, p(.12,.22,"out")); }, captions:false } ] };
