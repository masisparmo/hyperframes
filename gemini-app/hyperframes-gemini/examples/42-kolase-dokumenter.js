const VIDEO = { title:"kolase", w:1080, h:1920, bg:"#C8A778", ink:"#1C1913", font:"Nunito", fonts:["Anton"], scenes:[
{ vo:"Harga cabai melonjak di pasar. Penyebabnya, curah hujan tinggi membuat panen gagal.", draw() {
  const z = p(.3,.5)-p(.72,.85);
  cam(1+.28*z, mix(540,690,z), mix(960,760,z), () => { cork();
    clip("Harga cabai melonjak di pasar", 70, 300, 560, p(.02,.12,"out"), {seed:1, tilt:-.05});
    clip("Curah hujan tinggi, panen gagal", 450, 640, 570, p(.2,.3,"out"), {seed:5, tilt:.04});
    clip("Pasokan ke kota turun separuh", 90, 960, 590, p(.55,.65,"out"), {seed:9, tilt:-.02, mark:p(.66,.8), rows:2});
    marker(735, 780, 620, 270, p(.38,.52));
    letters("KENAPA?", 560, 1430, 130, p(.8,.95,"lin")); });
  text("kliping ilustrasi", 540, 240, 38, 1, {weight:700, color:"#5A3D17"}); }, captions:false } ] };
