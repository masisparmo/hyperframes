const VIDEO = { title:"papercut", w:1080, h:1920, bg:"#FAE1C1", ink:"#4A2A5E", font:"Nunito", scenes:[
{ vo:"Suatu pagi, si Kancil berlari menuju sungai yang deras.", draw() {
  const s = T*60;
  sun(760, 640+40*(1-p(0,.3)), 150, "#F0A658", p(0,.2));
  layer(960, "#D76438", {peak:330, step:230, seed:2, shift:s*.25, k:p(0,.15,"out")});
  layer(1110, "#8C3A43", {peak:230, step:170, seed:5, shift:s*.5, k:p(0,.2,"out")});
  for (let i=0;i<5;i++) cone(140+i*280-s*.8%280, 1330, 300, "#2B1B45", p(.05,.25,"out"));
  layer(1300, "#4A2A5E", {peak:60, step:110, seed:8, shift:s*.8, k:p(0,.25,"out")});
  cut("kancil", mix(-160, 620, p(.1,.9,"lin")), 1170-Math.abs(Math.sin(T*6))*26, 330, "#F0A658");
  layer(1560, "#597BB4", {peak:34, step:90, seed:11, shift:s*1.3, k:p(0,.3,"out")});
  layer(1680, "#3A5B91", {peak:26, step:80, seed:13, shift:s*1.7, k:p(0,.3,"out")});
  title("Si Kancil", 540, 320, 150, "#4A2A5E", 1);
  title("dan sungai yang deras", 540, 430, 60, "#8C3A43", p(.25,.4)); } } ] };
