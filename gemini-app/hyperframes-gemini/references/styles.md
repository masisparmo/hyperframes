# Style Gallery

Contoh geraknya: http://styleanimasi.isparmo.com. Pengguna menyebut nomor atau nama, misalnya `style-gallery no. 36 (papan-tulis)`. Nomor yang menentukan.

Resep di bawah dipakai untuk warna, huruf, bentuk, dan gerak. Adegan digambar dengan fungsi di `scenes.md`, jadi style bertanda **mendekati** tampil lebih sederhana daripada di galeri: katakan itu saat style tersebut dipilih. Yang punya **contoh** sudah dibandingkan dengan galeri dan memakai alat di `tools.md`. Huruf diambil dari Google Fonts; bila tidak ada di sana, pakai yang paling mirip.

Tidak tersedia di Gemini: 13 kartun-3d, 16 breakdown, 18 low-poly, 19 dunia-balok, 20 vektor-antariksa, 21 pohon-garis. Tawarkan yang terdekat: untuk kartun-3d tawarkan 12 atau 22, untuk vektor-antariksa 47, untuk pohon-garis 14.

## 1. product-launch (cocok, contoh: `examples/01-product-launch.js`)
Showcase produk: badge berdenyut, judul besar, kartu fitur beranimasi, dan tombol ajakan. Cocok untuk peluncuran produk dan promosi.
- Latar: near-black #08090F with one wide warm radial glow behind the product · Warna: ink #FFFFFF, soft #8B8F99, one accent (sample: orange #E07A0C) taken from the product
- Huruf: Inter 800, title 120 px tight (-3%), labels 34 px spaced capitals
- Bentuk: badge pill over the title, one-line promise, 3 glass feature rows (6% white, 1 px line, dot in the accent), one solid pill button
- Gerak: badge pulses once, title rises 40 px in 0.5 s, rows 0.12 s apart, button last with one soft press
- Hindari: three empty dark rows on a screen: fill the frame with the product; more than one accent

## 2. collage-explainer (cocok, contoh: `examples/02-collage-explainer.js`)
Kolase kartu bergaya kertas yang muncul bergantian. Cocok untuk ringkasan berita, rangkuman materi, dan ikhtisar.
- Latar: warm paper #F3EEE5 with a faint dot pattern · Warna: ink #1B1714, cards #FFFDF8, accent orange #EA580C
- Huruf: Inter 800 title 110 px; card title 46 px, body 34 px
- Bentuk: white cards with a 3 px ink border and a solid 10 px ink shadow, numbered 01 02 03, a tilted accent tag
- Gerak: cards drop in one by one 0.35 s each with a 2 degree turn that settles; the card being spoken grows 4%
- Hindari: soft blurred shadows; cards that all arrive at once

## 3. finance-explainer (cocok)
Bar progres dan angka perbandingan yang bergerak. Cocok untuk laporan bisnis, KPI, harga, dan ROI.
- Latar: deep green-black #051113 · Warna: ink #FFFFFF, soft #7E9792, bar #1BC28A on track #12322B
- Huruf: Inter 800 title 96 px; figures 64 px tabular
- Bentuk: two to four horizontal bars, label left and value right, rounded ends, unit always written
- Gerak: bars grow from the left in 0.9 s with the number counting along; the winner lands last and holds
- Hindari: values without source or unit; bars that do not start at zero

## 4. science-explainer (cocok)
Alur proses langkah demi langkah di atas grid teknis. Cocok untuk menjelaskan cara kerja sistem atau produk.
- Latar: navy #05101E with a 60 px technical grid at 6% · Warna: ink #FFFFFF, soft #8A97AB, accent cyan #22B8CF, panels #0C1A2E
- Huruf: Inter 800 title 92 px; step label Space Mono 30 px
- Bentuk: numbered step panels joined by a thin line, a small animated icon per step
- Gerak: a pulse runs down the line and lights each step as it is named
- Hindari: text-only steps: every step shows its part working

## 5. kinetik-gelap (cocok)
Teks tebal ritmis yang menghentak mengikuti suara. Cocok untuk hook, kutipan, peringatan, dan nasihat.
- Latar: black #09090B · Warna: ink #FFFFFF, one accent red #EF4444
- Huruf: Inter 900, lines 130 px left-aligned, tight
- Bentuk: a small label with a short red rule, then 3 to 4 short lines stacked; only the punch line is red
- Gerak: each line snaps up on its spoken word (0.18 s), earlier lines stay; the last lands with a 6% overshoot
- Hindari: more than 5 words a line; centred text

## 6. news-breakdown (mendekati)
Gaya siaran berita: tag breaking news, headline tebal, daftar fakta, dan ticker berjalan. Cocok untuk kabar terbaru dan regulasi.
- Latar: blue-black #090F18 · Warna: ink #FFFFFF, panel #161D27, signal red #DA2524
- Huruf: Inter 800 headline 104 px; facts 44 px; ticker 32 px capitals
- Bentuk: red tag, headline, fact rows with a 8 px red edge, a red ticker across the bottom
- Gerak: tag wipes in, headline line by line, facts 0.3 s apart, the ticker runs at constant speed
- Hindari: a real broadcaster's name or logo; 'breaking' for old news; hiding that a clip is an illustration

## 7. cinematic-trailer (mendekati)
Trailer sinematik: bar letterbox, kilau cahaya, dan judul dramatis. Cocok untuk teaser dan pengumuman besar.
- Latar: black #010205 with letterbox bars 8% top and bottom · Warna: ink #FFFFFF, flare cyan #38BDF8
- Huruf: Inter 800 capitals 120 px, spacing +6%; small line 34 px, spacing +30%
- Bentuk: one title in the centre, a horizontal light flare behind it, a quiet sub-line
- Gerak: slow 4% push-in, flare sweeps once across the title, cuts to black between lines
- Hindari: more than 6 words on screen; constant glow

## 8. social-card (cocok, contoh: `examples/08-social-card.js`)
Kartu kutipan ala postingan medsos: avatar, handle, kalimat kunci disorot. Cocok untuk kutipan viral dan opini singkat.
- Latar: ink blue #0C1217 · Warna: card #15202B with 1 px line #26323E, ink #FFFFFF, highlight blue #1D9BF0 at 25%
- Huruf: Inter 500 quote 58 px; name 700 38 px; handle 30 px
- Bentuk: one rounded post card: avatar, name, handle, quote, the key words highlighted
- Gerak: card rises and settles, highlight sweeps over the key words as they are spoken
- Hindari: inventing a quote or a person; copying a platform's logo; made-up like counts

## 9. saas-demo (cocok, contoh: `examples/09-saas-demo.js`)
Demo tampilan aplikasi: panel UI, kotak metrik, dan klik kursor. Cocok untuk memperkenalkan aplikasi atau layanan digital.
- Latar: black #08080A · Warna: panel #141417, row #1E1E24, accent indigo #6366F1, ink #FFFFFF
- Huruf: Inter 800 title 92 px; UI text 38 px
- Bentuk: an app panel with one metric and 3 to 4 rows, a round cursor
- Gerak: cursor travels on a curve, the row lights on click, the result changes, camera moves 15% closer to it
- Hindari: a fake screen shown as the real product; text under 34 px

## 10. slide-deck (cocok, contoh: `examples/10-slide-deck.js`)
Presentasi multi-slide dengan poin bullet, nomor halaman, dan progress bar. Cocok untuk pitch deck dan materi kelas.
- Latar: white #F7FAFB · Warna: ink #0F172A, soft #475569, accent blue #2563EB
- Huruf: Inter 800 title 104 px; points 46 px
- Bentuk: header with deck name and page number, title, 2 to 4 points with a blue left edge, a progress line at the bottom
- Gerak: slides push sideways 0.45 s, points come when spoken, progress moves evenly
- Hindari: more than 4 points; reading the slide word for word

## 11. article-short (cocok, contoh: `examples/11-article-short.js`)
Ringkasan artikel/URL: progress bar, hook pembuka, angka sorotan, dan kesimpulan. Cocok untuk merangkum tulisan atau riset.
- Latar: violet-black #0B0A13 · Warna: ink #FFFFFF, soft #9A94AD, accent violet #8B5CF6, box #1B1530
- Huruf: Inter 800 headline 100 px; figure 120 px; line 42 px
- Bentuk: progress bar along the top edge, question headline, one boxed figure, one-line takeaway
- Gerak: bar fills over the whole film, the figure counts up, takeaway fades in under it
- Hindari: a figure without its source; copying the article's sentences

## 12. stick-figure (cocok, contoh: `examples/12-stick-figure.js`)
Kartun stickman di dunia cerah dengan transisi cepat dan efek suara. Cocok untuk explainer "bagaimana kalau" dan cerita lucu.
- Latar: bright cartoon world with thick outlines (sample: ship deck, browns #C3844B, #A7412A) · Warna: white round heads, black limbs, one costume colour per person
- Huruf: Poppins 800 caption 64 px white, 1 to 2 words, low in the frame
- Bentuk: stick people with big heads and large eyes, expressive faces, a drawn set with depth
- Gerak: constant camera motion, whip pans between shots, limbs swing with overlap, captions pop per word
- Hindari: frozen poses; more than 3 characters in one film

## 14. minimalistic-graphics (cocok)
Garis tipis hitam-putih: titik putih menaiki tangga, satu kalimat tenang. Cocok untuk motivasi dan pengembangan diri.
- Latar: pure black #000000 · Warna: white lines #FFFFFF at 2 px, faded lines 25%
- Huruf: Poppins 400 lowercase 46 px, one line near the top
- Bentuk: outlined steps and one white dot, nothing else
- Gerak: dot hops up the steps 0.5 s each; at the top an orbit draws around it and the line of text swaps
- Hindari: colour, icons, capitals, a second sentence on screen

## 15. map-route (cocok, contoh: `examples/15-map-route.js`)
Peta kota 3D dengan rute yang tergambar sendiri, pin, ETA, dan kartu tujuan. Cocok untuk lokasi, rute, dan perjalanan.
- Latar: white city model #FBFCFB, greys #D3D4D5 · Warna: route blue #2E7BF5, water #9FCAF3, parks #A9D79A, pin red #E5322D
- Huruf: Inter 700 cards 38 px
- Bentuk: tilted 3D city blocks, parks and a river, ETA card, destination card
- Gerak: route draws itself while the camera follows, the ETA counts down, the pin drops with one bounce
- Hindari: an invented street plan shown as a real city

## 17. graph (cocok)
Grafik garis minimal yang tergambar sendiri sambil angka besar menghitung naik. Cocok untuk pertumbuhan dan pencapaian angka.
- Latar: white #FDFDFD · Warna: ink #0A0A0A, grid #E5E5E5
- Huruf: Inter 900 figure 190 px tabular; axis 26 px
- Bentuk: one huge number, one thin black line with a dot at its tip
- Gerak: line draws left to right in 3 s while the number counts with it; a dashed drop line at the end, then 1 s still
- Hindari: a second series; a curve that is not the data

## 22. flat-kartun (cocok)
Kartun datar warna lembut dengan karakter kepala besar berbentuk kurva (tanpa sudut lurus) dan pose luwes, seperti video explainer edukasi. Cocok untuk penjelasan santai.
- Latar: soft grey-blue wall #AAB6BB over a pale floor #C8CDD2 · Warna: shirt yellow #E5C149, trousers #3B597F, plant #4D8F5F, skin #F4D9BB, ink #2A2A2A
- Huruf: Nunito 900 title 84 px ink; note 46 px
- Bentuk: one big-headed character built from curves, no outline, limbs as thick curved strokes, few props, blurred foreground plant
- Gerak: body leans and breathes all the time, gestures follow the voice with 0.1 s overlap, blinks at irregular seeded times
- Hindari: straight stiff limbs; text over the plant or other busy areas

## 23. kartun-garis (cocok)
Gambar tangan bergaris cokelat dengan karakter stickman yang ekspresif. Cocok untuk cerita dan humor.
- Latar: wood tan #E8CDA1 with thin wavy grain lines · Warna: single brown line #4A2C1A, white faces #FBF6EE
- Huruf: Patrick Hand 70 px, capitals for the title
- Bentuk: hand-drawn brown outlines of one weight (6 px), stick person with an expressive round face, simple desk props
- Gerak: lines wobble at 8 poses a second, the face swaps between 3 to 4 moods, objects shrink or pile up with the story
- Hindari: perfectly straight lines; fills with gradients

## 24. papercut (cocok, contoh: `examples/24-papercut.js`)
Lapisan kertas guntingan bertumpuk dengan bayangan. Terasa hangat, cocok untuk dongeng, budaya, dan satwa.
- Latar: cream sky #FAE1C1 · Warna: layers #D76438, #8C3A43, #4A2A5E, #3A5B91, #597BB4, sun #F0A658
- Huruf: Nunito 900 title 130 px #4A2A5E with a light paper shadow; sub 56 px
- Bentuk: 5 to 7 stacked paper layers with irregular cut edges, each with a soft shadow (0 8px 14px, 28%), figures as one flat cut shape
- Gerak: parallax: nearer layers move faster, the figure glides through them, layers rise into place at the start
- Hindari: outlines; gradients inside a layer; more than one figure per layer

## 25. origami (cocok, contoh: `examples/25-origami.js`)
Dunia dari kertas lipat bersegi dengan sisi terang-gelap. Tenang dan elegan, cocok untuk alam dan lingkungan.
- Latar: pale green #E6EEE1 · Warna: greens #A5CB9C, #7CAF77, #4D8857, #2C5F3F, water #9AC4DA and #76ACC6, trunk #7A5A3C
- Huruf: Nunito 900 title 88 px #2C5F3F; note 46 px
- Bentuk: every object is 2 to 4 flat facets, one light and one dark side from the same light, white folded birds
- Gerak: objects unfold from a point facet by facet (0.4 s), a bird crosses once, very slow camera
- Hindari: curves; outlines; facets lit from different sides

## 26. stop-motion (mendekati)
Seperti boneka plastisin yang digerakkan patah-patah. Lucu dan terasa buatan tangan.
- Latar: warm paper wall #EEE1CA with a vignette, green table #7CC3A4 · Warna: clay blue #56A6E1, orange blocks #E28B57 and #CB5F35, star #F5C542
- Huruf: Nunito 900 title 88 px #8C2F3B
- Bentuk: rounded clay lumps with slightly uneven edges, small eyes and mouth, grainy surface
- Gerak: everything moves in steps of 12 poses a second, shapes change a little on each pose, squash on landing
- Hindari: smooth tweens: the stepping is the style

## 27. diorama-lowpoly (mendekati)
Miniatur bersegi dari sudut atas, seperti maket. Cocok untuk lokasi, perjalanan, dan peta.
- Latar: olive ground #C8C059 fading to #E2D69B at the top and bottom · Warna: roofs #D76439, walls #E9DFC8, trees #225235 and #3C7C52, road #8A9092
- Huruf: Nunito 900 title 84 px #3A2A14
- Bentuk: an isometric miniature seen from above: houses, trees, a road, one moving vehicle, three shades per box
- Gerak: slow diagonal drift of the whole model, the vehicle drives its route, trees pop up at the start
- Hindari: a title laid over trees: keep the top 20% clear; perspective distortion

## 28. voxel-blok (mendekati)
Dunia dari kubus-kubus kecil bertekstur piksel. Seru untuk anak muda dan topik game.
- Latar: sky #93CCFD to #C3E4FE · Warna: grass #7CC953, earth #8A5A33, wood #A17343, stone #9A9A9A, water #4C86D8
- Huruf: JetBrains Mono 700 72 px white with a hard dark shadow
- Bentuk: one floating island of cubes, three shades per cube, fine pixel texture
- Gerak: cubes fall into place 0.08 s apart, bottom to top, with a small settle; the island turns 10 degrees
- Hindari: a game's textures or characters; a cube falling through the title

## 29. avatar-blok (mendekati)
Karakter berbadan kotak dengan warna cerah seperti mainan plastik. Ceria, cocok untuk penonton muda.
- Latar: sky #A6D9FF to #D3EDFD, grey road #A1A1A4 · Warna: trees #4DAD58, blue #2B7BD0, violet #8B5FD0, orange #EE8A23, box #F0C057
- Huruf: Archivo Black 110 px orange with a 6 px dark outline; note Nunito 900 50 px
- Bentuk: toy people made of boxes with a round-cornered head and a glossy highlight, simple street
- Gerak: stiff toy walk from the hips, bob on every step, they work together on one object
- Hindari: a toy or game brand's figure, face print or logo

## 30. pixel-art (mendekati)
Gambar piksel ala game jadul. Nostalgia dan humor.
- Latar: night blue #1B2950, earth #A85135 · Warna: hills #00864F, grass #00E234, buildings #81749A, yellow #FFEC27, red #FF004D, white #FFF1E8
- Huruf: Press Start 2P 56 px, score line 30 px
- Bentuk: a side-scrolling game scene on a 8 px grid, 12 to 16 colours, a small runner, score counter
- Gerak: everything moves in whole 8 px steps at 12 poses a second, the background scrolls in 3 layers, words blink
- Hindari: half-pixels, rotation, smooth fades; a known game's character

## 31. synthwave (mendekati)
Neon ungu-magenta ala 80-an dengan grid menuju horizon. Cocok untuk teknologi dan musik.
- Latar: violet-black #12042B · Warna: sun #ECC94B to #EC754B to #EC4899, grid cyan #22D3EE, magenta #D61F8C
- Huruf: Archivo Black 100 px capitals, white core with a magenta or cyan glow
- Bentuk: striped sun on the horizon, a perspective neon grid, thin stars
- Gerak: grid lines run toward the viewer at constant speed, the sun rises 8%, each title line lights up with one flicker
- Hindari: neon on the body text; more than two glow colours

## 32. glitch-crt (mendekati)
Layar TV tabung yang rusak dan berkedip. Cocok untuk teknologi, misteri, dan siber.
- Latar: black #121213 with fine grain and scan lines · Warna: grey-white #C9CACA, split red #FF3B5C and cyan #22D3EE 3 px apart
- Huruf: JetBrains Mono 700, title 116 px capitals, text 58 px
- Bentuk: a failing tube screen: scan lines, grain, slight curve at the corners, text typed out
- Gerak: text types on, 2 to 3 short bursts (0.15 s) shift slices sideways, one roll of the picture before the key line
- Hindari: constant shaking; text left unreadable for over 0.2 s; fast full-screen flashes

## 33. liquid (mendekati)
Gumpalan cairan yang menyatu dan memisah. Abstrak, cocok untuk kesehatan dan topik kreatif.
- Latar: cream #FCF5EB · Warna: water #3AABF2 to #2D74FB, coral text #E8506A, ink #1D2340
- Huruf: Nunito 900 figure 170 px white inside the shape; text 60 px
- Bentuk: round blobs that merge and part, one gradient over all of them, lots of empty space
- Gerak: drops split, drift and join into one shape that holds the number; edges keep breathing
- Hindari: white text where the blob has a hole; more than 12 blobs

## 34. kinetik-warna (cocok)
Kata-kata besar yang muncul mengikuti suara. Cocok untuk kutipan, pengumuman, dan naskah padat.
- Latar: full colour fields that change: black #101010, yellow #FDCA00, orange #EE6F29, red #E43744 · Warna: black or white text, whichever reads on the field
- Huruf: Anton 150 to 300 px, mixed sizes in one sentence (see add-font; League Gothic is bundled)
- Bentuk: 2 to 4 words at a time filling the width, the key word twice as big
- Gerak: each word lands on its spoken moment in 0.12 s, the field colour cuts on the key word
- Hindari: small text; more than one idea per colour; text that leaves half the frame empty

## 35. ikon-offset (cocok)
Ikon datar bergaris tebal dengan bayangan solid di kertas berpetak, satu warna utama, caption per kata. Tegas seperti panduan darurat atau infografik berita.
- Latar: pale blue paper #F5FBFD with a fine grid · Warna: one colour #1B7CD6 plus ink #14213D, tints #D6E9F8
- Huruf: Inter 800 caption 64 px in the accent, one word at a time; Space Mono 28 px labels
- Bentuk: one flat icon in a rounded card with a solid 10 px offset shadow, corner marks, a step pill, a page count
- Gerak: card pops in, the icon draws its main part, a tick lands at the end, a solid bar wipes to the next step
- Hindari: a second accent colour; blurred shadows; icons of different line weight

## 36. papan-tulis (cocok, contoh: `examples/36-papan-tulis.js`)
Spidol hitam di papan putih, gambar dan panah tergambar sendiri sesuai urutan penjelasan. Cocok untuk pelatihan, konsep, dan langkah demi langkah.
- Latar: board white #FAFBF6 · Warna: marker black #1B1B1B, blue #2E7BD1, red #D6502F
- Huruf: Patrick Hand 84 px
- Bentuk: marker drawings with round ends, 7 px lines, arrows and short labels, one drawing that grows
- Gerak: each stroke draws itself in the order it is explained, labels write on after their part, camera steps back to show the whole
- Hindari: a hand graphic; everything already drawn; perfect geometry

## 37. grafik-data (cocok)
Grafik editorial yang bergerak: batang berurutan, garis waktu, penghitung angka. Cocok kalau angkanya adalah ceritanya.
- Latar: off-white #F4F3ED · Warna: grey #B7B3AB, one accent #E1562C, ink #1B1B1B
- Huruf: Nunito 900 title 84 px; values 52 px; figure 160 px
- Bentuk: bars or a dot grid, everything grey except the one figure the story is about, a direct label on it
- Gerak: bars grow in order 0.2 s apart, the accent one last, then the chart changes into the next shape
- Hindari: a legend, two accents, missing source line

## 38. swiss-grid (cocok)
Merah, biru, kuning, hitam di atas grid yang terlihat, dengan angka raksasa dan bentuk geometris. Cocok untuk prinsip, kerangka, dan perbandingan.
- Latar: paper #F3F0E7 with visible thin column lines · Warna: ink #101010, red #E53120, blue #1B4C9B, yellow #F4C500, one of them per point
- Huruf: Inter 800 number 520 px, title 100 px, small text 40 px
- Bentuk: giant number, a coloured rule, a short title, one geometric figure that shows the idea, all on the columns
- Gerak: number slides in on the grid, the rule draws, the figure builds from its parts; hard cuts
- Hindari: centred layouts; rounded corners; shadows; old and new numbers readable at the same time

## 39. terminal-kode (cocok)
Jendela editor dan terminal gelap dengan kode yang terketik sendiri. Cocok untuk topik AI, koding, dan perangkat lunak.
- Latar: near-black #090D12 · Warna: window #0D1117 with line #21262D, ink #E6EDF3, keyword #FF7B72, name #79C0FF, comment #8B949E, pass green #2EA043
- Huruf: JetBrains Mono 42 px code; Inter 800 title 80 px
- Bentuk: one editor or terminal window with a title bar, real code of at most 10 lines
- Gerak: code types at a steady pace with a block cursor, the test line turns from red to green, camera goes to the line that matters
- Hindari: code that does not run; text under 38 px; real keys or passwords

## 40. siluet (cocok)
Bentuk gelap orang dan tempat di depan langit fajar, senja, atau malam, dengan satu cahaya aksen. Cocok untuk cerita yang menyentuh, sejarah, dan alam.
- Latar: sky gradient that changes with time: #6B4796 to #F3757B, then #12111C to #2B1D4A · Warna: figures #12111C, far hills #5D3C53, one light #FFD27A
- Huruf: Nunito 900 title 120 px white; sub 46 px
- Bentuk: black shapes of people and places in 3 depths against a glowing sky, one window or lamp as the accent
- Gerak: the sun sinks, the sky colours move through the film, the figure walks slowly home, the window lights at the turn
- Hindari: details inside the black shapes; more than one accent light

## 41. matematika (cocok)
Goresan biru, kuning, dan teal di latar gelap: rumus tersusun sepotong demi sepotong dan kurva tergambar sendiri. Cocok untuk matematika, fisika, dan statistik.
- Latar: blackboard #10141B with a faint grid · Warna: blue #4FB3D9, yellow #E3B341, teal #5CD0A9, ink #E6E6E6
- Huruf: EB Garamond italic for variables 120 px, numbers 80 px
- Bentuk: thin drawn figures with tinted areas, each symbol in the colour of its part in the figure
- Gerak: the figure draws, then each term of the formula flies out of its part and joins the line; numbers are put in after
- Hindari: a formula that appears all at once; colours that change meaning

## 42. kolase-dokumenter (cocok, contoh: `examples/42-kolase-dokumenter.js`)
Meja penuh potongan kertas, kliping, dan stabilo, kamera mendekat ke bukti. Cocok untuk isu terkini, sejarah, dan "kenapa ini terjadi".
- Latar: cork brown #C8A778 with a light grain · Warna: paper #F3ECD7, ink #1C1913, marker red #C9203F, highlight #F8D13A
- Huruf: Anton 70 px clipping headlines; Nunito 700 34 px notes
- Bentuk: torn paper clippings with tape on a desk, grey lines for text, a red circle, yellow highlighter, cut-out letters
- Gerak: clippings land with a 3 degree turn, the camera moves closer to each piece of evidence, the circle draws, letters drop one by one
- Hindari: real newspapers' names or layouts; clippings not marked as illustrations

## 43. peta-perjalanan (cocok, contoh: `examples/43-peta-perjalanan.js`)
Peta bergaya dengan rute yang tergambar, pin berdenyut, dan kamera terbang antar lokasi. Cocok untuk geografi, sebaran, dan perjalanan.
- Latar: sea #CCE2E9 · Warna: land #EDE6CF with edge #B79C78, route #DD4A35, ink #22262B
- Huruf: Nunito 900 title 96 px; places 56 px; info card 44 px
- Bentuk: a simplified map, pins with a pulsing ring, a card with a hard shadow showing distance and time
- Gerak: the route draws while the camera follows its tip, pins drop on arrival, the camera pulls out to the whole route at the end
- Hindari: wrong borders or order of places; a camera that loses the route tip

## 44. panel-komik (mendekati)
Garis hitam tebal, warna cerah, arsir titik, balon bicara, dan kata bunyi. Cocok untuk cerita bertokoh dan sebelum-sesudah.
- Latar: cream page #FCF6E5 · Warna: teal #3BCBAA, yellow #FCD142, red #ED4265, violet #560F73, ink #111111
- Huruf: Bangers 70 px
- Bentuk: panels with a 8 px black border, dot pattern in the ground, speech bubbles, one starburst sound word
- Gerak: panels arrive one at a time, the bubble pops after the face changes, the sound word slams with a 3-frame shake, the page slides up
- Hindari: known comic characters; more than 12 words in a bubble; more than 3 panels at once

## 45. isometrik-garis (cocok)
Gambar teknik isometrik bergaris terang di latar gelap, tergambar garis demi garis lalu bagiannya bergerak. Cocok untuk sistem, alur, dan logistik.
- Latar: blue-black #0D171F · Warna: line #7FC4E8, face #16242E, flow amber #FBBF24, ink #FFFFFF
- Huruf: Inter 800 title 84 px; JetBrains Mono 34 px tags
- Bentuk: isometric outline boxes with small tags, amber path between them, one parcel that travels, a progress bar
- Gerak: lines draw the boxes one by one, then the parcel moves along the path and the status text changes
- Hindari: filled colourful boxes; paths that cross behind boxes without order

## 46. siaran-retro (mendekati)
Grafis TV 80-90an: judul krom, panel timbul, teks berjalan, dilihat lewat layar tabung. Cocok untuk nostalgia, sejarah teknologi, dan budaya.
- Latar: deep blue #0B0B4A to violet #341543, seen through a tube screen · Warna: orange #DE7601, pink #DC3596, cyan #35B6DC, green #6BE07A, chrome #C9D3E6
- Huruf: Archivo Black 120 px; chrome as a grey-blue gradient with a dark middle line
- Bentuk: raised panels, chrome titles, thick bars, a running text band, light scan lines
- Gerak: titles fly in from depth and lock with a glint, bars rise, the text band runs without stopping
- Hindari: a real station's logo or jingle; unreadable chrome on small text

## 47. flat-sains (cocok)
Bentuk gemuk tanpa garis tepi dengan gradasi kaya dan cahaya lembut di latar luar angkasa, dengan tokoh bulat bermata besar. Cocok untuk sains pop dan "cara kerja".
- Latar: space blue #0B0D33 to violet #341964 with stars and fine grain · Warna: planet blue #1D8CD2 and #43ADE4, green #36D07F, sun #FFC533, pink #F0648C
- Huruf: Nunito 900 title 88 px; white label pills 40 px with dark text
- Bentuk: plump shapes without outline, rich gradients, rim light and soft glow, a small round helper with big eyes
- Gerak: things float and breathe, light travels as a beam or particles, the helper reacts, labels pop on their word
- Hindari: a known channel's birds or mascots; facts simplified until wrong

## 48. memphis (cocok)
Pastel bertabrakan dengan warna primer, garis hitam tebal, bayangan keras, coretan zigzag dan konfeti ala desain 80-an. Cocok untuk listicle dan konten ceria.
- Latar: pastels that change per point: mint #A7E4CF, pink #F7C2D0, yellow #FDEFA5, with a violet #C9B6F4 corner · Warna: primary #FF4F9A, #2961FD, #00B29E, #FFC82E, ink #131313
- Huruf: Archivo Black 84 px; number 180 px white with a thick outline
- Bentuk: circle with a big number, black outlines (6 px), hard 12 px shadows, zigzags, dots, triangles
- Gerak: shapes spin and bounce in with the number, striped wipe between points, small shapes keep wiggling
- Hindari: calm or serious topics; two points sharing one ground; text on a striped area

## 49. isometrik-pastel (mendekati)
Maket isometrik berwarna pastel dengan satu aksen koral dan orang-orang kecil, ditelusuri kamera dari ujung ke ujung. Cocok untuk alur proses dan sistem.
- Latar: lilac white #F2EEF9 · Warna: platform #C3CAE9, towers #8D9BD4 and #717EBE, green #7CC9A5, peach #F0B49E, one accent coral #E85C4A, ink #2C2F57
- Huruf: Nunito 900 title 92 px; tags 30 px; counter 54 px on a dark pill
- Bentuk: a clean isometric model on one platform, rounded tags, tiny coral things that carry the process
- Gerak: pieces grow out of the platform, coral items travel from start to end, the camera follows them, the counter runs
- Hindari: a second accent; tags covering the title

## 50. manga (mendekati)
Halaman manga hitam-putih: panel miring, garis fokus, screentone, kata bunyi. Cocok untuk cerita dramatis dan mitos vs fakta.
- Latar: page #F4F2E8 · Warna: black #111111, white #FFFFFF, greys only as dot pattern
- Huruf: Archivo Black 52 px for speech; sound words 170 px slanted
- Bentuk: slanted panels with 7 px borders, dot screens, focus lines, one giant sound word
- Gerak: panels snap in, focus lines jitter at 12 poses a second for half a second, the sound word hits with a 2-frame white flash at most
- Hindari: colour; a known series' characters; small text in slanted boxes

## 51. mockup-layar (cocok, contoh: `examples/51-mockup-layar.js`)
Layar HP atau browser yang dipakai di depan penonton: jari mengetuk, teks terketik, pesan muncul, kamera mendekat ke bagian penting. Cocok untuk tutorial aplikasi dan AI, contoh prompt, dan promo aplikasi.
- Latar: white-blue #F0F3F6 with a soft blue glow · Warna: phone #16171C, bubble and button #3B6CF2, screen #EEF1F4, ink #14161C
- Huruf: Inter 800 title 76 px; chat text 40 px
- Bentuk: one phone or browser, real steps, a step pill above, a caption that names the action
- Gerak: text types, a finger dot taps with a ring, the answer comes line by line, camera goes to the field in use and back
- Hindari: a real app's screen redrawn from memory; private data; text under 36 px

# Jenis video

- **Sains pop / explainer**: Menjelaskan "kok bisa?" dengan analogi sehari-hari; rasa ingin tahu jadi mesinnya. Susunan: hook (0-3 dtk) > konteks (sekitar 15%) > inti (sekitar 40%) > dampak (sekitar 20%) > penutup (5-8 dtk)
- **Storytelling**: Cerita bertokoh dari awal sampai akhir: situasi, masalah, perjalanan, hasil. Susunan: pembuka (0-5 dtk) > masalah (sekitar 25%) > perjalanan (sekitar 35%) > akhir (sekitar 20%) > penutup (5-8 dtk)
- **Listicle (fakta bernomor)**: "3 hal yang...": poin-poin bernomor, poin terkuat di akhir. Susunan: hook (0-3 dtk) > poin (sekitar 80%) > penutup (5-8 dtk)
- **Mitos vs fakta**: "Katanya... Faktanya...": meluruskan anggapan yang keliru. Susunan: hook (0-3 dtk) > mitos-fakta (sekitar 80%) > penutup (5-8 dtk)
- **Berita singkat**: Inti kejadian, fakta 5W, kenapa penting, dan langkah berikutnya. Susunan: hook (0-3 dtk) > fakta (sekitar 40%) > alasan (sekitar 30%) > lanjutan (sekitar 15%) > penutup (5 dtk)
- **Tutorial langkah demi langkah**: Persiapan, langkah berurutan, lalu hasil akhirnya. Susunan: hook (0-3 dtk) > persiapan (sekitar 10%) > langkah (sekitar 70%) > hasil (sekitar 10%) > penutup (5-8 dtk)
- **Promo**: Masalah penonton, produk sebagai solusi, bukti, lalu satu ajakan jelas. Susunan: hook (0-3 dtk) > masalah (sekitar 15%) > solusi (sekitar 25%) > bukti (sekitar 35%) > ajakan (5-8 dtk)
- **Studi kasus**: Sebelum, apa yang dilakukan, sesudah, dengan hasil terukur. Susunan: hook (0-3 dtk) > kondisi-awal (sekitar 20%) > tindakan (sekitar 30%) > hasil (sekitar 30%) > penutup (5-8 dtk)
- **Tanya-jawab (FAQ)**: Pertanyaan yang sering muncul dijawab satu per satu. Susunan: hook (0-3 dtk) > tanya-jawab (sekitar 85%) > penutup (5-8 dtk)
- **Perbandingan A vs B**: Dua pilihan dibandingkan adil per aspek, lalu kapan memilih masing-masing. Susunan: hook (0-3 dtk) > kenalan (sekitar 15%) > banding (sekitar 60%) > kesimpulan (sekitar 15%) > penutup (5 dtk)
- **Presentasi**: Seperti slide: judul, agenda, materi per pokok bahasan, ringkasan. Susunan: judul (0-5 dtk) > agenda (sekitar 10%) > materi (sekitar 65%) > ringkasan (sekitar 15%) > penutup (5-8 dtk)
- **Peringatan**: Tanda bahaya, risikonya, lalu apa yang harus dan jangan dilakukan. Susunan: hook (0-3 dtk) > tanda (sekitar 25%) > risiko (sekitar 20%) > tindakan (sekitar 40%) > penutup (5-8 dtk)
- **Nasihat**: Situasi yang dekat dengan penonton, satu pesan utama, langkah kecil untuk hari ini. Susunan: hook (0-3 dtk) > cermin (sekitar 25%) > pesan (sekitar 40%) > langkah (sekitar 20%) > penutup (5-8 dtk)
- **Custom**: Struktur sendiri dari pengguna (mis. testimoni, profil lembaga, ucapan hari besar).
