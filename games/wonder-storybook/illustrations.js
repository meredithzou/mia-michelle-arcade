/* Handcrafted gouache-inspired SVG illustrations for Wonder Storybook scenes,
   paired seamlessly with the painted Agrabah storybook illustrations. */
(function (root) {
  "use strict";

  var SCENES = {
    "rooftop-sunset": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aladdin, Jasmine, and little monkey Abu laughing together on a sunlit Agrabah rooftop overlooking the white palace domes">' +
        '<defs>' +
        '<linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#3a6b9f"/><stop offset="55%" stop-color="#f2a663"/><stop offset="100%" stop-color="#fce19c"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#rs-sky)"/>' +
        '<circle cx="620" cy="185" r="56" fill="#fff4bd"/>' +
        /* Distant palace domes */
        '<g fill="#fff8eb" stroke="#d9c6a3" stroke-width="3">' +
        '<path d="M475 340 L475 235 Q535 160 595 235 L595 340 Z"/>' +
        '<path d="M585 340 L585 260 Q625 205 665 260 L665 340 Z"/>' +
        '<path d="M415 340 L415 265 Q450 218 485 265 L485 340 Z"/>' +
        '<rect x="532" y="135" width="6" height="45" fill="#e5b34b" stroke="none"/>' +
        '<circle cx="535" cy="135" r="7" fill="#e5b34b" stroke="none"/>' +
        '</g>' +
        /* City houses below */
        '<rect x="0" y="325" width="800" height="275" fill="#d9a16c"/>' +
        '<rect x="0" y="375" width="800" height="225" fill="#c78a57"/>' +
        /* Cozy rooftop balcony foreground */
        '<path d="M40 430 L560 430 L610 600 L40 600 Z" fill="#e8c391" stroke="#b37b4b" stroke-width="4"/>' +
        '<rect x="75" y="470" width="380" height="82" rx="14" fill="#8f3b58" stroke="#f0be67" stroke-width="4"/>' +
        '<rect x="95" y="484" width="340" height="54" rx="8" fill="#b04a6b"/>' +
        /* Hanging lanterns */
        '<line x1="160" y1="0" x2="160" y2="120" stroke="#7d4f25" stroke-width="4"/>' +
        '<rect x="142" y="120" width="36" height="50" rx="10" fill="#ffe17d" stroke="#7d4f25" stroke-width="3"/>' +
        /* Aladdin */
        '<g transform="translate(150,315)">' +
        '<path d="M22 155 L34 85 L88 85 L100 155 Z" fill="#fff8eb"/>' +
        '<path d="M36 85 L52 145 L32 145 Z M86 85 L70 145 L90 145 Z" fill="#6b3b8c"/>' +
        '<circle cx="61" cy="56" r="26" fill="#f2c49b"/>' +
        '<path d="M34 52 Q61 18 88 52 Q70 38 34 52 Z" fill="#2d1f1b"/>' +
        '<polygon points="48,26 70,26 66,8 52,8" fill="#c93b42"/>' +
        '<circle cx="53" cy="56" r="3" fill="#231c1a"/><circle cx="69" cy="56" r="3" fill="#231c1a"/>' +
        '<path d="M53 67 Q61 75 69 67" fill="none" stroke="#8a4434" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        /* Jasmine in turquoise */
        '<g transform="translate(275,320)">' +
        '<path d="M24 150 L36 82 L90 82 L106 150 Z" fill="#2eb5a8"/>' +
        '<circle cx="63" cy="54" r="25" fill="#efc097"/>' +
        '<path d="M36 52 Q63 18 90 52 Q95 85 84 115 Q74 85 63 40 Q46 46 36 52 Z" fill="#21191a"/>' +
        '<path d="M40 36 Q63 26 86 36" fill="none" stroke="#62dfd2" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="55" cy="54" r="3" fill="#231c1a"/><circle cx="71" cy="54" r="3" fill="#231c1a"/>' +
        '<path d="M55 65 Q63 72 71 65" fill="none" stroke="#8a4434" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        /* Cute little monkey Abu with an apple */
        '<g transform="translate(415,402)">' +
        '<path d="M44 65 Q75 50 65 20" fill="none" stroke="#8c5834" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="32" cy="54" rx="22" ry="26" fill="#9c643c"/>' +
        '<circle cx="32" cy="24" r="18" fill="#9c643c"/>' +
        '<circle cx="13" cy="24" r="7" fill="#d9a57c"/><circle cx="51" cy="24" r="7" fill="#d9a57c"/>' +
        '<ellipse cx="32" cy="28" rx="12" ry="10" fill="#e6ba95"/>' +
        '<polygon points="24,8 40,8 37,-3 27,-3" fill="#c93b42"/>' +
        '<circle cx="27" cy="23" r="2.5" fill="#231c1a"/><circle cx="37" cy="23" r="2.5" fill="#231c1a"/>' +
        '<circle cx="15" cy="52" r="11" fill="#d9383a"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "jafar-dungeon": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A sneaky sorcerer in a dark cloak with his red parrot whispering a secret deal beside a glowing golden map">' +
        '<defs>' +
        '<linearGradient id="jd-bg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#1e2438"/><stop offset="100%" stop-color="#352a3f"/>' +
        '</linearGradient>' +
        '<radialGradient id="jd-glow" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#ffd966" stop-opacity="0.9"/><stop offset="100%" stop-color="#e07a22" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#jd-bg)"/>' +
        /* Palace stone arches */
        '<path d="M120 560 L120 190 Q400 45 680 190 L680 560 Z" fill="#292338" stroke="#5c4c6b" stroke-width="6"/>' +
        '<circle cx="400" cy="360" r="165" fill="url(#jd-glow)" opacity="0.45"/>' +
        /* Glowing floating tiger scarab map in center */
        '<g transform="translate(335,285)">' +
        '<ellipse cx="65" cy="70" rx="58" ry="68" fill="#f7c84d" stroke="#8f5812" stroke-width="5"/>' +
        '<ellipse cx="65" cy="70" rx="42" ry="52" fill="#ffe68a"/>' +
        '<path d="M65 20 L65 120" stroke="#8f5812" stroke-width="4"/>' +
        '<circle cx="46" cy="54" r="6" fill="#2a9d8f"/><circle cx="84" cy="54" r="6" fill="#2a9d8f"/>' +
        '</g>' +
        /* Jafar with snake staff on left */
        '<g transform="translate(155,195)">' +
        '<path d="M25 340 L55 125 Q88 95 122 125 L155 340 Z" fill="#181924"/>' +
        '<path d="M55 125 L88 265 L122 125 Z" fill="#8f242c"/>' +
        '<circle cx="88" cy="86" r="24" fill="#d9ad87"/>' +
        '<path d="M62 72 Q88 18 114 72 Z" fill="#181924"/>' +
        '<circle cx="88" cy="50" r="9" fill="#d63031" stroke="#f7c84d" stroke-width="3"/>' +
        '<path d="M74 98 L88 124 L102 98" fill="#181924"/>' +
        /* Golden cobra staff */
        '<line x1="158" y1="88" x2="152" y2="335" stroke="#e5b344" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M158 88 Q182 55 154 45 Q134 55 152 80" fill="#f7cf63" stroke="#8f5812" stroke-width="3"/>' +
        '<circle cx="150" cy="60" r="3" fill="#d63031"/>' +
        '</g>' +
        /* Red parrot Iago perched on right */
        '<g transform="translate(530,240)">' +
        '<rect x="-25" y="135" width="130" height="14" rx="6" fill="#7d5336"/>' +
        '<ellipse cx="42" cy="84" rx="28" ry="44" fill="#d9383a"/>' +
        '<ellipse cx="60" cy="94" rx="16" ry="30" fill="#2b5fa8"/>' +
        '<circle cx="38" cy="36" r="22" fill="#e64545"/>' +
        '<path d="M18 32 Q-6 36 8 56 Q22 50 24 38 Z" fill="#f5b93d" stroke="#8f5812" stroke-width="2.5"/>' +
        '<circle cx="32" cy="32" r="5" fill="#ffffff"/><circle cx="31" cy="32" r="2.5" fill="#181924"/>' +
        '<path d="M24 22 L42 28" stroke="#181924" stroke-width="4" stroke-linecap="round"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "cave-escape": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inside the glowing treasure cave, a flying purple-and-gold Magic Carpet zooms past piles of jewels to rescue Aladdin and Abu">' +
        '<defs>' +
        '<linearGradient id="ce-bg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#2e1e36"/><stop offset="60%" stop-color="#6b2e35"/><stop offset="100%" stop-color="#e3823b"/>' +
        '</linearGradient>' +
        '<radialGradient id="ce-lamp" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#fff4b8"/><stop offset="100%" stop-color="#f7b73b" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#ce-bg)"/>' +
        /* Golden treasure mounds */
        '<path d="M0 440 Q150 355 310 445 T640 425 L800 455 L800 600 L0 600 Z" fill="#d4962a"/>' +
        '<path d="M0 485 Q210 415 440 490 T800 465 L800 600 L0 600 Z" fill="#f0bd48"/>' +
        /* Big glowing red ruby Abu grabbed! */
        '<g transform="translate(605,365)">' +
        '<polygon points="48,0 92,42 48,96 4,42" fill="#e63946" stroke="#ffadb4" stroke-width="4"/>' +
        '<polygon points="48,14 75,42 48,78 21,42" fill="#ff6b78"/>' +
        '</g>' +
        /* Magic Carpet zooming in */
        '<g transform="translate(155,220) rotate(-10)">' +
        '<path d="M0 70 Q175 18 355 58 L325 148 Q160 112 -15 152 Z" fill="#5e3a8c" stroke="#f7c84d" stroke-width="7"/>' +
        '<path d="M40 78 Q175 40 310 68 L290 126 Q165 98 25 130 Z" fill="#824eb8" stroke="#f7c84d" stroke-width="3"/>' +
        '<circle cx="170" cy="88" r="22" fill="#f7c84d"/>' +
        /* Four golden tassels */
        '<circle cx="-12" cy="70" r="11" fill="#f7c84d"/><circle cx="364" cy="58" r="11" fill="#f7c84d"/>' +
        '<circle cx="-24" cy="154" r="11" fill="#f7c84d"/><circle cx="332" cy="152" r="11" fill="#f7c84d"/>' +
        '</g>' +
        /* Golden Lamp held aloft */
        '<g transform="translate(330,155)">' +
        '<circle cx="58" cy="52" r="68" fill="url(#ce-lamp)"/>' +
        '<ellipse cx="58" cy="56" rx="36" ry="16" fill="#e5a934" stroke="#6f4610" stroke-width="3.5"/>' +
        '<path d="M90 48 Q116 36 124 24 Q112 50 90 60 Z" fill="#f7cf63" stroke="#6f4610" stroke-width="3"/>' +
        '<path d="M24 52 Q4 40 20 30 Q26 38 30 46" fill="none" stroke="#6f4610" stroke-width="4.5"/>' +
        '</g>' +
        /* Sparkles & speed lines */
        '<g stroke="#fff2b8" stroke-width="4" stroke-linecap="round" opacity="0.8">' +
        '<line x1="60" y1="210" x2="135" y2="195"/><line x1="45" y1="265" x2="120" y2="250"/><line x1="80" y1="320" x2="145" y2="305"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "blue-genie": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A cheerful giant blue Genie rises out of a golden lamp with swirling blue smoke, stars, and a huge welcoming grin">' +
        '<defs>' +
        '<linearGradient id="bg-cave" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#192a4d"/><stop offset="65%" stop-color="#264575"/><stop offset="100%" stop-color="#3c5a7a"/>' +
        '</linearGradient>' +
        '<radialGradient id="bg-burst" cx="50%" cy="46%" r="48%">' +
        '<stop offset="0%" stop-color="#b5f4ff" stop-opacity="0.9"/><stop offset="55%" stop-color="#38b6ff" stop-opacity="0.35"/><stop offset="100%" stop-color="#38b6ff" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#bg-cave)"/>' +
        '<circle cx="415" cy="275" r="245" fill="url(#bg-burst)"/>' +
        /* Golden lamp on cave floor */
        '<g transform="translate(215,435)">' +
        '<ellipse cx="62" cy="68" rx="52" ry="22" fill="#e6ac37" stroke="#6e4612" stroke-width="4"/>' +
        '<path d="M108 58 Q144 42 155 24 Q140 60 108 74 Z" fill="#f7cf63" stroke="#6e4612" stroke-width="3.5"/>' +
        '<path d="M14 62 Q-12 46 10 34 Q20 44 24 54" fill="none" stroke="#6e4612" stroke-width="5.5"/>' +
        '<ellipse cx="62" cy="52" rx="18" ry="8" fill="#ffe599" stroke="#6e4612" stroke-width="3"/>' +
        '</g>' +
        /* Swirling magical blue genie tail rising from spout */
        '<path d="M362 462 C445 450 480 390 425 352 C382 322 405 280 438 258" fill="none" stroke="#56cbf9" stroke-width="42" stroke-linecap="round"/>' +
        '<path d="M362 462 C445 450 480 390 425 352 C382 322 405 280 438 258" fill="none" stroke="#a6ebff" stroke-width="14" stroke-linecap="round" opacity="0.7"/>' +
        /* Friendly big-hearted Blue Genie */
        '<g transform="translate(305,78)">' +
        /* Torso & red sash */
        '<path d="M55 155 Q130 120 205 155 L178 265 Q130 285 82 265 Z" fill="#32a8eb" stroke="#186096" stroke-width="4"/>' +
        '<path d="M84 240 Q130 262 176 240 L170 268 Q130 286 90 268 Z" fill="#d93b44"/>' +
        /* Open welcoming arms + golden cuffs */
        '<path d="M62 165 Q5 140 8 92" fill="none" stroke="#32a8eb" stroke-width="28" stroke-linecap="round"/>' +
        '<path d="M198 165 Q255 140 252 92" fill="none" stroke="#32a8eb" stroke-width="28" stroke-linecap="round"/>' +
        '<rect x="-6" y="102" width="28" height="16" rx="5" fill="#f7c84d" stroke="#8f5812" stroke-width="3"/>' +
        '<rect x="238" y="102" width="28" height="16" rx="5" fill="#f7c84d" stroke="#8f5812" stroke-width="3"/>' +
        /* Head, topknot, cheerful smile */
        '<circle cx="130" cy="96" r="46" fill="#46baf7" stroke="#186096" stroke-width="4"/>' +
        '<path d="M130 50 Q145 14 166 26 Q146 38 134 52 Z" fill="#182742"/>' +
        '<rect x="122" y="42" width="16" height="10" rx="4" fill="#f7c84d"/>' +
        '<circle cx="114" cy="90" r="6" fill="#ffffff"/><circle cx="146" cy="90" r="6" fill="#ffffff"/>' +
        '<circle cx="115" cy="90" r="3" fill="#182742"/><circle cx="147" cy="90" r="3" fill="#182742"/>' +
        '<path d="M104 78 Q114 70 124 78 M136 78 Q146 70 156 78" fill="none" stroke="#182742" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M106 108 Q130 132 154 108 Z" fill="#ffffff" stroke="#186096" stroke-width="3"/>' +
        '<path d="M124 134 Q130 152 136 134" fill="#182742"/>' +
        '</g>' +
        /* Floating colorful magic stars */
        '<g fill="#ffe37a">' +
        '<polygon points="155,155 162,174 182,178 162,184 155,204 148,184 128,178 148,174"/>' +
        '<polygon points="645,165 651,181 668,185 651,190 645,206 639,190 622,185 639,181"/>' +
        '<circle cx="230" cy="295" r="7"/><circle cx="615" cy="310" r="6"/><circle cx="550" cy="110" r="5"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "prince-parade": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A joyful parade through Agrabah with colorful banners, golden trumpets, confetti, and Prince Ali riding toward the palace">' +
        '<defs>' +
        '<linearGradient id="pp-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#6cc2f5"/><stop offset="100%" stop-color="#fdf0c9"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#pp-sky)"/>' +
        /* Palace & banners */
        '<path d="M250 320 L250 185 Q400 75 550 185 L550 320 Z" fill="#fffaf0" stroke="#dbc7a2" stroke-width="4"/>' +
        '<rect x="0" y="315" width="800" height="285" fill="#edd19d"/>' +
        '<path d="M240 600 L330 315 L470 315 L560 600 Z" fill="#d4566a"/>' +
        '<path d="M265 600 L345 315 L455 315 L535 600 Z" fill="#e67385"/>' +
        /* Festive garland flags */
        '<path d="M0 95 Q200 185 400 110 Q600 185 800 95" fill="none" stroke="#9e5a2b" stroke-width="4"/>' +
        '<polygon points="90,126 118,134 100,164" fill="#e63946"/>' +
        '<polygon points="180,148 210,150 194,182" fill="#2a9d8f"/>' +
        '<polygon points="280,136 310,130 298,164" fill="#f4a261"/>' +
        '<polygon points="490,130 520,136 502,164" fill="#6b4ca8"/>' +
        '<polygon points="590,150 620,148 606,182" fill="#e63946"/>' +
        '<polygon points="682,134 710,126 700,164" fill="#2a9d8f"/>' +
        /* Friendly decorated elephant Abu! */
        '<g transform="translate(275,260)">' +
        '<ellipse cx="125" cy="185" rx="95" ry="68" fill="#a8b4c4" stroke="#677587" stroke-width="4"/>' +
        '<circle cx="215" cy="165" r="46" fill="#b4c0cf" stroke="#677587" stroke-width="4"/>' +
        '<ellipse cx="182" cy="165" rx="22" ry="34" fill="#95a3b5"/>' +
        '<path d="M254 176 Q285 202 272 232 Q256 238 252 220" fill="none" stroke="#b4c0cf" stroke-width="18" stroke-linecap="round"/>' +
        /* Golden saddle blanket */
        '<path d="M62 145 Q125 112 185 145 L176 205 Q125 224 72 205 Z" fill="#f4b942" stroke="#9c6216" stroke-width="4"/>' +
        /* Prince Ali waving on top */
        '<circle cx="125" cy="90" r="22" fill="#f2c49b"/>' +
        '<path d="M100 80 Q125 48 150 80 Z" fill="#fffaf0" stroke="#d9c6a3" stroke-width="3"/>' +
        '<circle cx="125" cy="64" r="7" fill="#2a9d8f"/>' +
        '<path d="M102 142 L112 110 L138 110 L148 142 Z" fill="#fffaf0" stroke="#e5b344" stroke-width="3"/>' +
        '</g>' +
        /* Confetti shower */
        '<g>' +
        '<rect x="130" y="230" width="12" height="12" rx="2" fill="#e63946" transform="rotate(20 130 230)"/>' +
        '<rect x="650" y="210" width="12" height="12" rx="2" fill="#2a9d8f" transform="rotate(-15 650 210)"/>' +
        '<circle cx="215" cy="275" r="6" fill="#f4b942"/><circle cx="600" cy="270" r="6" fill="#6b4ca8"/>' +
        '<circle cx="165" cy="340" r="5" fill="#2a9d8f"/><circle cx="645" cy="330" r="5" fill="#e63946"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "jafar-lamp-trap": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A swirling red-and-gold magical ribbon pulls the greedy sorcerer right into a tiny black lamp while Aladdin and Jasmine cheer safely">' +
        '<defs>' +
        '<linearGradient id="jt-bg" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#1e2d4d"/><stop offset="100%" stop-color="#3a4c6e"/>' +
        '</linearGradient>' +
        '<radialGradient id="jt-swirl" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#ffe180"/><stop offset="55%" stop-color="#e86446" stop-opacity="0.45"/><stop offset="100%" stop-color="#e86446" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#jt-bg)"/>' +
        '<circle cx="420" cy="295" r="220" fill="url(#jt-swirl)"/>' +
        /* Swirling vortex pulling downward into the dark lamp */
        '<path d="M235 135 C375 95 570 140 535 245 C505 335 325 320 355 395 C375 445 430 452 448 470" fill="none" stroke="#f27149" stroke-width="22" stroke-linecap="round"/>' +
        '<path d="M235 135 C375 95 570 140 535 245 C505 335 325 320 355 395 C375 445 430 452 448 470" fill="none" stroke="#ffd97d" stroke-width="8" stroke-linecap="round"/>' +
        /* Small black lamp on marble pedestal */
        '<rect x="360" y="510" width="175" height="90" rx="10" fill="#d8cbb8"/>' +
        '<g transform="translate(385,446)">' +
        '<ellipse cx="62" cy="56" rx="44" ry="18" fill="#2b2d3b" stroke="#f7c84d" stroke-width="3.5"/>' +
        '<path d="M100 48 Q128 36 138 22 Q125 50 100 60 Z" fill="#3a3d4f" stroke="#f7c84d" stroke-width="3"/>' +
        '<path d="M22 52 Q2 40 18 30 Q26 38 30 46" fill="none" stroke="#f7c84d" stroke-width="4"/>' +
        '</g>' +
        /* Stars & sparkles bursting outward */
        '<g fill="#fff4c4">' +
        '<polygon points="180,290 186,306 202,310 186,314 180,330 174,314 158,310 174,306"/>' +
        '<polygon points="620,255 626,271 642,275 626,279 620,295 614,279 598,275 614,271"/>' +
        '<circle cx="290" cy="445" r="6"/><circle cx="605" cy="425" r="6"/>' +
        '</g>' +
        '</svg>'
      );
    },

    "genie-freedom": function () {
      return (
        '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="On a sunlit palace balcony, the happy blue Genie tosses his golden cuffs into the sky while hugging Aladdin and Jasmine as flower petals float in the breeze">' +
        '<defs>' +
        '<linearGradient id="gf-sky" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="#3e7bb6"/><stop offset="55%" stop-color="#f5b776"/><stop offset="100%" stop-color="#ffeab0"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<rect width="800" height="600" fill="url(#gf-sky)"/>' +
        /* Glowing golden sun */
        '<circle cx="400" cy="240" r="115" fill="#fff6c7" opacity="0.5"/>' +
        '<circle cx="400" cy="240" r="64" fill="#fff5bf"/>' +
        /* Palace balcony balustrade */
        '<rect x="0" y="455" width="800" height="145" fill="#f7ebd6"/>' +
        '<rect x="0" y="440" width="800" height="22" fill="#e5d2b3"/>' +
        /* Free golden cuffs flying joyfully upward! */
        '<g transform="translate(260,115) rotate(-25)">' +
        '<rect x="0" y="0" width="38" height="22" rx="6" fill="#f7c84d" stroke="#8f5812" stroke-width="3.5"/>' +
        '</g>' +
        '<g transform="translate(505,110) rotate(22)">' +
        '<rect x="0" y="0" width="38" height="22" rx="6" fill="#f7c84d" stroke="#8f5812" stroke-width="3.5"/>' +
        '</g>' +
        /* Joyful free Blue Genie in the center */
        '<g transform="translate(275,180)">' +
        '<path d="M55 140 Q125 108 195 140 L175 275 L75 275 Z" fill="#32a8eb" stroke="#186096" stroke-width="4"/>' +
        '<path d="M78 242 Q125 262 172 242 L170 275 L80 275 Z" fill="#d93b44"/>' +
        '<path d="M62 162 Q10 112 20 58" fill="none" stroke="#32a8eb" stroke-width="26" stroke-linecap="round"/>' +
        '<path d="M188 162 Q240 112 230 58" fill="none" stroke="#32a8eb" stroke-width="26" stroke-linecap="round"/>' +
        '<circle cx="125" cy="92" r="42" fill="#46baf7" stroke="#186096" stroke-width="4"/>' +
        '<path d="M125 50 Q140 18 158 28 Q140 40 128 52 Z" fill="#182742"/>' +
        '<path d="M104 86 Q112 78 120 86 M130 86 Q138 78 146 86" fill="none" stroke="#182742" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M102 104 Q125 128 148 104 Z" fill="#ffffff" stroke="#186096" stroke-width="3"/>' +
        '</g>' +
        /* Aladdin & Jasmine cheering on each side */
        '<g transform="translate(135,315)">' +
        '<path d="M18 140 L30 78 L80 78 L92 140 Z" fill="#fff8eb"/>' +
        '<path d="M32 78 L46 132 L28 132 Z M78 78 L64 132 L82 132 Z" fill="#6b3b8c"/>' +
        '<circle cx="55" cy="52" r="23" fill="#f2c49b"/>' +
        '<path d="M32 48 Q55 18 78 48 Q62 36 32 48 Z" fill="#2d1f1b"/>' +
        '<polygon points="44,24 64,24 60,8 48,8" fill="#c93b42"/>' +
        '<path d="M47 62 Q55 70 63 62" fill="none" stroke="#8a4434" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(560,318)">' +
        '<path d="M18 138 L30 76 L80 76 L94 138 Z" fill="#2eb5a8"/>' +
        '<circle cx="55" cy="50" r="23" fill="#efc097"/>' +
        '<path d="M32 48 Q55 18 78 48 Q82 78 74 106 Q64 78 55 38 Q42 44 32 48 Z" fill="#21191a"/>' +
        '<path d="M35 34 Q55 24 75 34" fill="none" stroke="#62dfd2" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M47 60 Q55 68 63 60" fill="none" stroke="#8a4434" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        /* Floating pink & gold flower petals */
        '<g opacity="0.9">' +
        '<ellipse cx="145" cy="185" rx="10" ry="6" fill="#ff8fab" transform="rotate(-30 145 185)"/>' +
        '<ellipse cx="660" cy="175" rx="10" ry="6" fill="#ff8fab" transform="rotate(25 660 175)"/>' +
        '<ellipse cx="215" cy="245" rx="9" ry="5" fill="#ffd166" transform="rotate(40 215 245)"/>' +
        '<ellipse cx="620" cy="255" rx="9" ry="5" fill="#ffd166" transform="rotate(-20 620 255)"/>' +
        '<ellipse cx="400" cy="110" rx="10" ry="6" fill="#ff8fab" transform="rotate(12 400 110)"/>' +
        '</g>' +
        '</svg>'
      );
    }
  };

  root.STORYBOOK_SVG_SCENES = SCENES;
})(typeof window !== "undefined" ? window : globalThis);
