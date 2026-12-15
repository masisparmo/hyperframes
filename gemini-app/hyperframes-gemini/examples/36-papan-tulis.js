const VIDEO = {
  title: "Kopi Hitam Tanpa Gula", w: 1080, h: 1920, fps: 30,
  bg: "#FAFBF6", ink: "#1B1B1B", font: "Patrick Hand",
  captions: true, transition: "slide",
  scenes: [
    { vo: "Kopi bisa bikin umur lebih panjang? Eits, tunggu dulu. Ternyata cara kamu meminumnya ikut berpengaruh.", draw() {
        text("Kopi = umur panjang?", 540, 330, fit("Kopi = umur panjang?", 150), 1);
        cup(540, 860, 420, p(.12,.5), "#1B1B1B", "#5a3a22");
        arrow(250, 1150, 385, 1000, p(.6,.75), "#2E7BD1");
        text("cara minumnya!", 400, 1230, 96, p(.7,.88), {color:"#2E7BD1"}); } },
    { vo: "Peneliti Tufts University mempelajari data sekitar 46 ribu orang dewasa di Amerika. Minum kopi hitam, atau yang rendah gula dan lemak jenuh, dikaitkan dengan risiko kematian 14 persen lebih rendah dibanding tidak ngopi.", draw() {
        for (let i = 0; i < 4; i++) person(240+i*200, 360, 180, p(.02+i*.04, .2+i*.04), "#1B1B1B", "#CFE3F7");
        text("46 ribu orang", 540, 550, 110, p(.18,.3));
        cup(270, 950, 270, p(.38,.55), "#1B1B1B", "#5a3a22");
        arrow(470, 950, 570, 950, p(.55,.65), "#2E7BD1");
        text("−" + count(0,14,p(.65,.8)) + "%", 800, 940, 200, p(.64,.66), {color:"#2E7BD1"});
        text("risiko kematian lebih rendah", 540, 1210, 84, p(.78,.92)); } },
    { vo: "Tapi kopi tinggi gula dan lemak jenuh? Kaitan itu tidak terlihat.", draw() {
        text("gula + krimer", 540, 330, 130, p(.02,.2));
        cup(540, 800, 380, p(.05,.4), "#1B1B1B", "#d9b98c");
        cross(540, 800, 440, p(.55,.75), "#D6502F", 24);
        text("kaitan tidak terlihat", 540, 1180, 110, p(.7,.9), {color:"#D6502F"}); } },
    { vo: "Ingat, ini baru kaitan, bukan bukti sebab-akibat. Jadi kalau mau ngopi, kurangi gulanya dulu.", draw() {
        text("kaitan ≠ sebab-akibat", 540, 330, fit("kaitan ≠ sebab-akibat", 130), p(0,.25));
        cup(500, 800, 380, p(.25,.55), "#1B1B1B", "#5a3a22");
        check(830, 950, 150, p(.6,.72));
        text("kurangi gulanya", 540, 1170, 120, p(.68,.86), {color:"#2E9E5B"});
        text("Sumber: Tufts University, 2025", 540, 1300, 46, p(.5,.6), {mode:"fade"}); } },
  ]
};
