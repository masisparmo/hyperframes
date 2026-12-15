const VIDEO = { title:"article", w:1080, h:1920, bg:"#0B0A13", ink:"#FFFFFF", font:"Inter", scenes:[
{ vo:"Kenapa tidur tujuh jam itu penting? Tidur cukup membantu fokus dan daya ingat.", draw() {
  glow(860, 420, 700, "#8B5CF6", .22); progress(0, P(0,1), "#8B5CF6", 16);
  tag("RINGKASAN ARTIKEL", 80, 330, 30, 1, {bg:"rgba(139,92,246,.18)", color:"#B79CFB", r:40});
  const h = text("Kenapa tidur 7 jam itu penting?", 80, 430, 112, 1, {align:"left", top:1, weight:800, ls:-.035, max:920});
  figure(count(0,7,p(.3,.5))+" jam", 80, 490+h, 920, p(.25,.35,"out"), {size:190});
  text("Tidur cukup membantu fokus dan daya ingat.", 80, 870+h, 54, p(.6,.75,"out"), {align:"left", top:1, color:"#B4AEC6", weight:500, lh:1.35, mode:"rise", max:900}); } } ] };
