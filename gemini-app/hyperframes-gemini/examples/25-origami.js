const VIDEO = { title:"origami", w:1080, h:1920, bg:"#E6EEE1", ink:"#2C5F3F", font:"Nunito", scenes:[
{ vo:"Akar pohon menahan tanah supaya tidak longsor.", draw() {
  cam(1+.05*p(0,1,"lin"), 540, 960, () => {
    oMountain(200, 1060, 640, 400, p(-.3,.12)); oMountain(900, 1060, 620, 360, p(-.2,.18)); oMountain(540, 1060, 720, 520, p(-.3,.1));
    poly([[-60,1060],[1140,1060],[1140,2000],[-60,2000]], "#C9DFC3");
    oRiver(1270, 130, p(.05,.4));
    [[150,1270,360],[350,1200,290],[740,1200,270],[930,1290,400],[560,1250,310]].forEach(([x,y,h],i) => oTree(x, y, h, p(.2+i*.06,.45+i*.06)));
    oBird(mix(-100,1250,p(.3,1,"lin")), 620-Math.sin(T)*30, 130); });
  title("Hutan menjaga air", 540, 320, fit("Hutan menjaga air",108,900,900), "#2C5F3F", 1);
  title("akar menahan tanah dari longsor", 540, 1460, 54, "#2C5F3F", p(.55,.7)); }, captions:false } ] };
