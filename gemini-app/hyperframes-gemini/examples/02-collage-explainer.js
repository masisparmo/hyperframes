const VIDEO = { title:"collage", w:1080, h:1920, bg:"#F3EEE5", ink:"#1B1714", font:"Inter", scenes:[
{ vo:"Tiga kebiasaan hemat listrik di rumah. Cabut charger, atur AC, dan ganti lampu.", draw() {
  dots(); tag("RANGKUMAN", 80, 250, 34, p(0,.1), {tilt:-.03});
  let y = 350 + text("3 Kebiasaan Hemat Listrik", 80, 345, 108, 1, {align:"left", top:1, weight:800, ls:-.04, max:920}) + 30;
  [["Cabut charger","Tetap menyedot daya walau HP sudah lepas."],["AC 25°C","Lebih hemat daripada suhu yang lebih dingin."],["Lampu LED","Lebih awet dan lebih irit dari lampu pijar."]]
    .forEach(([a,b],i) => { y += note("0"+(i+1), a, b, 80, y, 908, p(.2+i*.22,.3+i*.22,"out"), {active:p(.24+i*.22,.3+i*.22)-p(.42+i*.22,.48+i*.22)}) + 34; }); }, captions:false } ] };
