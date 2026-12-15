const VIDEO = { title:"mockup", w:1080, h:1920, bg:"#F0F3F6", ink:"#14161C", font:"Inter", scenes:[
{ vo:"Ketik perintah yang jelas, lalu kirim. Asisten langsung memberi idenya.", draw() {
  glow(850, 1300, 900, "#3B6CF2", .16); glow(150, 300, 700, "#7C9BFF", .14);
  const z = p(.05,.15)-p(.42,.52), sent = p(.42,.46), prompt = "Buat 3 ide caption promo kopi";
  cam(1+.75*z, mix(540,540,z), mix(960,1240,z), () => {
    const q = phone({name:"Asisten AI", input: sent<.5 ? prompt : "", kin:p(.12,.34,"lin"), msgs:[
      {me:true, text:prompt, k:p(.43,.5)}, {text:"1. Pagi lebih semangat\n2. Diskon 20% hari ini\n3. Ngopi bareng teman", k:p(.55,.85,"lin")}]}, 540, 430, 1040, 1);
    tap(...q.send, p(.36,.46,"lin")); });
  g.save(); g.globalAlpha = clamp(1-z*12); tag(sent<.5?"LANGKAH 1":"LANGKAH 2", 540, 225, 32, 1, {bg:"#3B6CF2", r:40, align:"center"});
  text(sent<.5?"Ketik perintah yang jelas":"Kirim, lalu baca hasilnya", 540, 350, 72, 1, {weight:800, ls:-.02}); g.restore(); }, captions:false } ] };
