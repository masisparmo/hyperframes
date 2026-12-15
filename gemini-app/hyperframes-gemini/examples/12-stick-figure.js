const VIDEO = { title:"stick", w:1080, h:1920, bg:"#BDE6F7", ink:"#1E1A1C", font:"Poppins", captions:"pop", transition:"whip", scenes:[
{ vo:"Bagaimana kalau kamu berhenti minum kopi?", draw() {
  world("taman", T*70); stick(540, 1330, 620, {pose:"jalan", face:"senang", shirt:"#E2453A", hat:"topi"}); } },
{ vo:"Hari pertama, kepalamu pusing dan semua orang panik!", draw() {
  cam(1+.08*p(0,1), 540, 1000, () => { world("ruang"); stick(330, 1290, 540, {pose:"pikir", face:"sedih", shirt:"#E2453A", hat:"topi"}); stick(800, 1330, 560, {pose:"panik", face:"kaget", shirt:"#2E7BD1", hat:"kuncir", k:p(.1,.25), flip:true});
    bubble("Aduh, pusing!", 400, 780, p(.2,.32)); }); } },
{ vo:"Seminggu kemudian, tidurmu lebih nyenyak!", draw() {
  world("kota", T*20); stick(300, 1330, 520, {pose:"sorak", face:"senang", shirt:"#2E7BD1", hat:"kuncir", stripe:false}); stick(720, 1330, 600, {pose:"tunjuk", from:"berdiri", km:p(.2,.35), face:"bicara", shirt:"#E2453A", hat:"topi", flip:true}); } } ] };
