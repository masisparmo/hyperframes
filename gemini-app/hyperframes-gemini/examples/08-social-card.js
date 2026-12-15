const VIDEO = { title:"social", w:1080, h:1920, bg:"#0C1217", ink:"#FFFFFF", font:"Inter", scenes:[
{ vo:"Kebiasaan kecil yang dilakukan setiap hari mengalahkan rencana besar yang tak pernah dimulai.", draw() {
  glow(540, 760, 800, "#1D9BF0", .13);
  cam(1+.05*p(0,1,"lin"), 540, 800, () =>
    post({name:"Isparmo", handle:"@isparmo", quote:"Kebiasaan kecil yang dilakukan setiap hari mengalahkan rencana besar yang tak pernah dimulai.", mark:"setiap hari", note:"Kutipan harian"}, 80, 480, 920, p(0,.15,"out"), p(.3,.5,"lin"))); }, captions:false } ] };
