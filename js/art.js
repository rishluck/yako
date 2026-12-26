/* Drawn artwork. Every figure is a silhouette (id "<name>-s") plus a rim light and a few details. */
(() => {
  const RIM = '#ff3550', INK = '#070708', STEEL = '#e6e6e2', RED = '#c8102e';

  const figures = {
    // Ren: wandering swordsman, wide straw hat, torn scarf, blade drawn low
    ren: {
      s: `
        <path d="M150 182 L290 84 Q300 78 310 84 L450 182 Q300 214 150 182Z"/>
        <path d="M262 185 H338 L334 232 Q300 258 266 232Z"/>
        <path d="M244 236 Q300 268 356 234 L372 262 Q450 226 560 262 Q500 262 462 284 Q540 296 588 352 Q500 312 430 316 Q480 340 500 384 Q420 330 340 300 L250 282Z"/>
        <path d="M250 246 L196 276 Q170 292 160 340 L128 470 L196 500 L226 410 L232 510 H370 L376 410 L412 486 L468 452 L432 336 Q424 290 398 274 L350 246Z"/>
        <path d="M132 462 L186 492 L214 512 L200 534 L158 520Z"/>
        <path d="M424 474 L462 446 L486 486 L462 512Z"/>
        <path d="M228 496 H374 L384 560 Q424 690 448 838 L332 846 L304 640 L268 846 L140 836 Q178 690 220 560Z"/>
        <path d="M372 500 Q440 580 470 690 L452 684 Q474 742 500 780 L430 742 L380 620Z"/>
        <path d="M160 832 L262 842 L258 868 L140 868Z M336 842 L440 834 L464 868 L342 868Z"/>
        <path d="M250 484 L262 500 L62 602 L52 588Z"/>`,
      d: `
        <path d="M466 492 L480 484 L596 846 L574 830Z" fill="${STEEL}" stroke="${INK}" stroke-width="5" paint-order="stroke"/><path d="M446 442 L460 434 L486 492 L470 500Z" fill="${INK}"/><path d="M456 502 L496 482 L499 489 L459 509Z" fill="${RED}"/>
        <g fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round">
          <path d="M176 178 Q300 204 424 178"/><path d="M300 262 L262 496 M300 262 L330 496"/><path d="M230 508 H372 M230 520 H374"/>
          <path d="M262 530 L226 832 M284 530 L256 836 M326 530 L352 838 M348 530 L398 834"/></g>
        <path d="M276 212 H324 L320 217 H280Z" fill="${RIM}"/>`
    },
    // Tetsu: iron giant, horned helmet, stacked shoulder plates, studded club
    tetsu: {
      s: `
        <path d="M300 96 Q352 96 358 160 L386 196 L352 200 L346 236 H254 L248 200 L214 196 L242 160 Q248 96 300 96Z"/>
        <path d="M262 142 Q196 116 176 22 Q214 88 282 112Z M338 142 Q404 116 424 22 Q386 88 318 112Z"/>
        <path d="M236 222 H364 L456 250 L512 380 L446 408 L410 330 L404 520 H196 L190 330 L154 408 L88 380 L144 250Z"/>
        <path d="M92 372 L156 400 L148 500 L170 552 L122 566 L84 500Z M508 372 L444 400 L450 486 L436 540 L484 552 L516 486Z"/>
        <path d="M184 500 H416 L452 640 L404 660 L392 626 L352 650 L300 626 L248 650 L208 626 L196 660 L148 640Z"/>
        <path d="M194 610 L292 620 L276 846 H160 Q168 720 194 610Z M406 610 L308 620 L324 846 H440 Q432 720 406 610Z"/>
        <path d="M150 840 H280 V872 H128Z M320 840 H450 L472 872 H320Z"/>
        <path d="M450 520 L478 516 L490 580 L520 868 H440 L456 580Z"/>`,
      d: `
        <g fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round">
          <path d="M232 262 H368 M222 300 H378 M216 340 H384 M210 380 H390 M206 420 H394 M202 460 H398"/>
          <path d="M136 280 L214 268 M124 312 L200 304 M110 344 L180 344 M464 280 L386 268 M476 312 L400 304 M490 344 L420 344"/>
          <path d="M186 540 H414 M176 580 H424"/></g>
        <path d="M262 172 L296 182 V190 L264 184Z M338 172 L304 182 V190 L336 184Z" fill="${RIM}"/>
        <g fill="${STEEL}"><circle cx="472" cy="620" r="5"/><circle cx="490" cy="650" r="5"/><circle cx="468" cy="680" r="5"/><circle cx="494" cy="712" r="5"/><circle cx="466" cy="744" r="5"/><circle cx="498" cy="776" r="5"/><circle cx="464" cy="808" r="5"/><circle cx="502" cy="838" r="5"/></g>`
    },
    // Ito: shrine archer, long hair, wide sleeves, tall asymmetric bow
    ito: {
      s: `
        <path d="M300 92 Q340 92 342 140 Q342 186 318 206 L320 232 H280 L282 206 Q258 186 258 140 Q260 92 300 92Z"/>
        <path d="M300 82 Q356 80 352 150 Q352 240 376 330 Q392 420 372 520 Q356 420 330 340 L322 200 Q334 130 300 116 Q264 130 264 170 L252 230 Q240 80 300 82Z"/>
        <path d="M278 226 H324 L376 252 L396 330 L480 322 L484 340 L470 470 L404 380 L372 380 L364 480 H240 L236 380 L200 430 L120 560 L92 420 L196 296 L226 252Z"/>
        <path d="M100 410 L128 432 L112 470 L88 452Z M470 318 L510 312 L514 334 L476 342Z"/>
        <path d="M238 470 H366 Q396 660 430 856 Q300 884 168 856 Q206 660 238 470Z"/>
        <path d="M230 250 L176 130 L190 122 L250 236Z M214 256 L146 148 L160 140 L236 246Z M244 240 L206 116 L220 112 L264 232Z"/>`,
      d: `
        <path d="M492 -4 Q560 130 520 322 Q486 560 548 872 L540 874 Q470 560 508 322 Q542 130 484 0Z" fill="${INK}" stroke="${RIM}" stroke-width="2.5"/>
        <path d="M488 0 L544 872" stroke="${STEEL}" stroke-width="1.6" fill="none"/>
        <g fill="none" stroke="${RED}" stroke-width="2.4" stroke-linecap="round">
          <path d="M282 236 L306 300 L326 236 M306 300 V470"/><path d="M240 474 H366 M238 490 H368"/><path d="M262 500 L216 856 M288 500 L268 864 M318 500 L330 864 M344 500 L386 858"/><path d="M118 540 L200 416 M462 456 L400 372"/></g>
        <g fill="${STEEL}"><path d="M176 130 L160 96 L178 104 L190 122Z M146 148 L128 116 L146 122 L160 140Z M206 116 L198 82 L214 92 L220 112Z"/></g>
        <path d="M272 150 H328 V160 H272Z" fill="${RIM}"/>`
    },
    // Akane: firestarter, low lunge, high ponytail, glaive held across the back
    akane: {
      s: `
        <path d="M286 172 Q332 164 338 212 Q340 250 312 268 L300 292 L262 282 L264 262 Q240 246 246 212 Q252 178 286 172Z"/>
        <path d="M262 190 Q220 150 160 172 Q110 194 60 160 Q84 226 150 226 Q120 244 84 240 Q140 280 200 246 Q240 226 262 220Z"/>
        <path d="M254 276 L318 284 L372 318 L404 392 L436 330 L466 344 L430 448 L384 462 L344 416 L346 520 L226 528 L222 420 L176 486 L112 470 L116 440 L160 432 L206 312Z"/>
        <path d="M430 312 L470 304 L478 338 L440 350Z M96 436 L132 432 L136 466 L98 472Z"/>
        <path d="M222 512 L350 506 L384 560 L470 640 L444 850 L380 850 L388 690 L300 628 L214 700 L118 854 L56 822 L150 660Z"/>
        <path d="M376 842 H450 L486 872 H376Z M60 812 L122 846 L104 876 L28 860Z"/>
        <path d="M226 500 Q160 560 96 566 Q150 590 200 570 Q170 620 120 640 Q200 640 250 560Z"/>`,
      d: `
        <path d="M22 486 L18 474 L520 300 L524 311Z" fill="${INK}" stroke="${RIM}" stroke-width="2"/>
        <path d="M514 296 Q580 262 600 184 Q604 270 528 318Z" fill="${STEEL}" stroke="${INK}" stroke-width="5" paint-order="stroke"/><path d="M502 290 L520 330 L528 326 L510 286Z" fill="${RED}"/>
        <g fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round">
          <path d="M262 290 L300 400 L322 292 M300 400 V506"/><path d="M226 512 L346 506 M226 526 L352 518"/>
          <path d="M250 540 L150 700 M284 540 L212 676 M334 536 L400 640 M352 540 L436 650"/></g>
        <path d="M252 232 L336 226 L330 252 Q312 272 290 268 Q262 262 252 232Z" fill="${STEEL}"/><path d="M280 212 L330 208 L328 216 L282 220Z" fill="${RIM}"/>`
    }
  };

  // Weapons lie flat, 1400 x 300, blade to the right
  const weapons = {
    katana: `
      <path d="M380 142 Q860 112 1330 176 L1376 206 Q1320 204 1280 200 Q860 146 380 172Z" fill="url(#steel)"/>
      <path d="M380 158 Q560 146 700 152 Q760 142 820 156 Q880 146 940 164 Q1000 156 1060 175 Q1130 168 1190 190 Q1250 186 1330 200 L1280 200 Q860 146 380 172Z" fill="#fff" opacity=".75"/>
      <path d="M344 118 H372 V196 H344Z" fill="#c8102e"/><path d="M372 134 H392 V180 H372Z" fill="#a9a9a4"/>
      <path d="M40 146 Q190 134 344 138 V178 Q190 174 44 190Z" fill="#1b1b1e" stroke="#55555a" stroke-width="2"/>
      <path d="${Array.from({length:9},(_,i)=>`M${66+i*31} ${163-i} l15 -14 l15 14 l-15 14Z`).join(' ')}" fill="#c8102e"/>`,
    naginata: `
      <path d="M20 146 H930 V170 H20Z" fill="#1b1b1e" stroke="#55555a" stroke-width="2"/>
      <path d="M20 142 H54 V174 H20Z M540 142 H560 V174 H540Z M590 142 H610 V174 H590Z" fill="#a9a9a4"/>
      <path d="M700 144 H900 V172 H700Z" fill="#c8102e"/>
      <path d="M916 128 H944 V188 H916Z" fill="#a9a9a4"/>
      <path d="M944 142 Q1130 160 1240 120 Q1330 84 1372 24 Q1370 130 1270 176 Q1150 222 944 174Z" fill="url(#steel)"/>
      <path d="M944 166 Q1150 206 1260 160 Q1340 124 1372 24 Q1370 130 1270 176 Q1150 222 944 174Z" fill="#fff" opacity=".8"/>
      <path d="M916 172 Q880 220 900 270 Q914 226 930 188Z M926 180 Q914 230 944 284 Q940 226 940 188Z" fill="#c8102e"/>`,
    kanabo: `
      <circle cx="56" cy="152" r="26" fill="none" stroke="#a9a9a4" stroke-width="12"/>
      <path d="M82 134 H420 V170 H82Z" fill="#1b1b1e" stroke="#55555a" stroke-width="2"/>
      <path d="${Array.from({length:10},(_,i)=>`M${100+i*30} 134 h12 l-14 36 h-12Z`).join(' ')}" fill="#c8102e"/>
      <path d="M420 122 L470 112 L1300 72 Q1356 80 1360 152 Q1356 224 1300 232 L470 192 L420 182Z" fill="url(#steel)"/>
      <g fill="#17171a">${Array.from({length:9},(_,i)=>{const x=540+i*88,h=26+i*4.2;return `<path d="M${x} ${152-h} l16 14 l-16 14 l-16 -14Z M${x+44} 138 l16 14 l-16 14 l-16 -14Z M${x} ${152+h-28} l16 14 l-16 14 l-16 -14Z"/>`}).join('')}</g>
      <path d="M460 108 H484 V196 H460Z M1286 70 H1304 V234 H1286Z" fill="#c8102e"/>`,
    yumi: `
      <path d="M24 214 Q60 214 110 176 Q300 60 520 78 Q900 60 1180 150 Q1300 196 1376 214 L1374 226 Q1290 214 1170 170 Q900 90 520 104 Q310 92 124 192 Q70 226 24 226Z" fill="url(#steel)"/>
      <path d="M470 76 H590 V108 H470Z" fill="#c8102e"/>
      <path d="${[250,340,720,820,920,1020].map((x,i)=>`M${x} ${[84,72,74,80,92,108][i]} h12 v32 h-12Z`).join(' ')}" fill="#17171a"/>
      <path d="M26 220 L1374 220" stroke="#e6e6e2" stroke-width="2.5"/>
      <path d="M330 268 H1090 V274 H330Z" fill="#a9a9a4"/><path d="M1090 258 L1160 271 L1090 284Z" fill="#fff"/>
      <path d="M330 271 L300 250 H390 L420 268Z M330 271 L300 292 H390 L420 274Z" fill="#c8102e"/>`
  };

  // Clan crests, 200 x 200, single colour
  const crests = {
    kurogane: `<path fill-rule="evenodd" d="M100 6 L181 53 V147 L100 194 L19 147 V53Z M100 28 L38 64 V136 L100 172 L162 136 V64Z"/><path d="M52 74 H148 L132 98 H116 V118 L138 138 H62 L84 118 V98 H68Z"/>`,
    shirasagi: `<path fill-rule="evenodd" d="M100 4 A96 96 0 1 0 100 196 A96 96 0 1 0 100 4Z M100 20 A80 80 0 1 1 100 180 A80 80 0 1 1 100 20Z"/><path d="M94 152 Q86 120 95 94 Q103 72 92 58 Q85 48 94 41 Q105 36 110 48 L134 55 L110 58 Q119 78 111 98 Q107 122 113 152 L122 172 L103 162 L84 172Z"/><path d="M98 130 Q60 134 28 96 Q44 101 54 98 Q38 84 34 64 Q50 78 62 80 Q52 64 54 46 Q86 76 98 130Z"/><path d="M98 130 Q60 134 28 96 Q44 101 54 98 Q38 84 34 64 Q50 78 62 80 Q52 64 54 46 Q86 76 98 130Z" transform="translate(206 0) scale(-1 1)"/>`,
    homura: `<path d="M104 4 Q112 44 146 74 Q186 110 160 156 Q142 190 100 196 Q50 190 36 146 Q28 110 56 80 Q58 104 74 110 Q66 50 104 4Z M102 92 Q104 118 122 132 Q138 152 120 170 Q110 180 100 180 Q78 176 76 154 Q76 138 88 130 Q92 142 98 144 Q92 116 102 92Z" fill-rule="evenodd"/>`,
    yofuke: `<path d="M128 10 A92 92 0 1 0 190 122 A74 74 0 1 1 128 10Z"/><path d="M142 62 L149 83 L170 90 L149 97 L142 118 L135 97 L114 90 L135 83Z"/>`
  };

  let out = `<defs><linearGradient id="steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d6d72"/><stop offset=".45" stop-color="#c9c9c5"/><stop offset=".55" stop-color="#8b8b90"/><stop offset="1" stop-color="#f1f1ed"/></linearGradient>`;
  for (const [k, f] of Object.entries(figures)) out += `<g id="${k}-s">${f.s}</g>`;
  out += '</defs>';
  for (const [k, f] of Object.entries(figures))
    out += `<symbol id="${k}" viewBox="0 0 620 880"><use href="#${k}-s" fill="${RIM}" transform="translate(-4 -3)"/><use href="#${k}-s" fill="${INK}"/>${f.d}</symbol>`;
  for (const [k, w] of Object.entries(weapons)) out += `<symbol id="w-${k}" viewBox="0 0 1400 300">${w}</symbol>`;
  for (const [k, c] of Object.entries(crests)) out += `<symbol id="c-${k}" viewBox="0 0 200 200"><g fill="currentColor">${c}</g></symbol>`;

  const holder = document.createElement('div');
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">${out}</svg>`;
  document.body.prepend(holder.firstChild);
})();
