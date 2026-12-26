(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let raf = 0, bl = 1;
  const K = window.GAME, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  const art = (id, box, alt = '') => K.images[id.replace('w-', '')]
    ? `<img src="${K.images[id.replace('w-', '')]}" alt="${alt}">`
    : `<svg viewBox="${box}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}><use href="#${id}"/></svg>`;
  const FIG = '0 0 620 880', WPN = '0 0 1400 300';
  const icon = (id, box) => `<svg viewBox="${box}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const thumb = (id, svg) => K.thumbs[id] ? `<img src="${K.thumbs[id]}" alt="">` : svg;
  const replay = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };

  /* names and placeholders from config */
  document.title = K.name + ': samurai action RPG';
  { const t = $('.title'), h = Math.ceil(K.name.length / 2); t.setAttribute('aria-label', K.name); t.children[0].textContent = K.name.slice(0, h); t.children[1].textContent = K.name.slice(h); }
  $('.mark').setAttribute('aria-label', K.name + ', back to top'); $('[data-kanji]').textContent = K.kanji;
  $$('[data-name]').forEach(e => e.textContent = e.dataset.name ? K.name.toLowerCase() : K.name);
  $$('[data-city]').forEach(e => e.textContent = K.city);
  $$('[data-release]').forEach(e => e.textContent = K.releaseDate);
  $$('[data-price]').forEach(e => e.textContent = K.prices[e.dataset.price]);
  $$('[data-cover]').forEach(e => e.innerHTML = art(e.dataset.cover, FIG));

  /* keyboard support shared by both pickers */
  function tabs(list, pick) {
    const b = $$('[role=tab]', list);
    const sel = i => { b.forEach((x, j) => { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; }); pick(i); };
    b.forEach((x, i) => {
      x.onclick = () => x.getAttribute('aria-selected') !== 'true' && sel(i);
      x.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + b.length) % b.length; sel(n); b[n].focus(); } };
    });
    sel(0);
  }

  /* 02 clans */
  const clans = [
    ['kurogane', '黒鉄', 'Kurogane', '#1a1a1d', '#e4e4e0', 'They built the sun.', 'Foundry lords in black iron. Every beam in the machine carries their stamp, and they mean to keep it burning.'],
    ['shirasagi', '白鷺', 'Shirasagi', '#e4e4e0', '#0a0a0b', 'They pray to it.', 'Priests and archers of the white heron. They hear a voice inside the light, and lately it has started asking for things.'],
    ['homura', '焔', 'Homura', '#c8102e', '#ffffff', 'They want it to burn.', 'Dockhands, cooks and runaways from the lower wards. They have no plan for the day after. They have a lot of fuel.'],
    ['yofuke', '夜更', 'Yofuke', '#4a0716', '#f4eeee', 'They sell the dark by the hour.', 'Smugglers who rent out blind spots to anyone who can pay. If night comes back for free, they are finished.']
  ];
  $('.banners').innerHTML = clans.map(([id, kj, n, c, t, creed, d], i) =>
    `<button class="ban" aria-expanded="${i === 0}" style="--c:${c};--t:${t}"><span class="cloth">${icon('c-' + id, '0 0 200 200')}<span class="kj" lang="ja" aria-hidden="true">${kj}</span><span class="nm">${n}</span><span class="txt"><b aria-hidden="true">${n}</b><em>${creed}</em><span>${d}</span></span></span></button>`).join('');
  $$('.ban').forEach((b, _, all) => b.onclick = () => all.forEach(x => x.setAttribute('aria-expanded', x === b)));

  /* 03 world: name, text, map x%, map y%, label side, sun x, y, size (share of the scene height) */
  const places = [
    ['gate', 'The Broken Gate', 'Every road into the city runs under it. The scanners in its beams have read forty years of faces, and yours is not on the list.', 14, 84, '', .54, .52, .62],
    ['market', 'Chōchin Row', 'A night market in a city with no night. Traders hang ten thousand paper lanterns to blur the light, and business happens in the blur.', 34, 56, '', .5, .24, .3],
    ['shrine', 'Thousand Gate Hill', `The Shirasagi climb it barefoot at every bell. The gates throw the longest shadows in ${K.city}. Count the monks before you use them.`, 60, 27, '', .64, .3, .42],
    ['foundry', 'The Black Foundry', 'Three shifts, no windows. Kurogane pours spare ribs for the sun here, and the heat haze hides anyone willing to stand in it.', 88, 77, 'l', .28, .3, .24],
    ['core', 'The Core', 'The tower that holds up the sun. Nothing here casts a shadow, so you will have to bring your own.', 86, 10, 'l', .5, .278, .5]
  ];
  const world = $('.world'), pano = $('.pano'); let at = 0;
  GameWorld.build(pano);
  places.forEach(p => { if (K.images[p[0]]) pano.insertAdjacentHTML('beforeend', `<img class="photo" data-p="${p[0]}" src="${K.images[p[0]]}" alt="" loading="lazy">`); });
  $('.map-grid').innerHTML = `<svg viewBox="0 0 348 210" preserveAspectRatio="none" aria-hidden="true"><g stroke="#29292d" stroke-width="1">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 29 + 14} 0 V210"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${i * 27 + 10} H348"/>`).join('')}</g><path d="M232 0 Q206 60 236 110 T214 210" fill="none" stroke="#1f1f23" stroke-width="16"/><path d="M${places.map(p => p[3] * 3.48 + ' ' + p[4] * 2.1).join(' L')}" fill="none" stroke="#c8102e" stroke-width="2.5"/></svg>` +
    places.map((p, i) => `<button class="stop ${p[5]}" style="left:${p[3]}%;top:${p[4]}%" data-i="${i}"><i></i>${p[1]}</button>`).join('');
  // Move the scene with the pointer: the drawn skyline in layers, a photo by a few percent
  function slide(dx = 0) { GameWorld.go(pano, at, dx); const m = pano.clientWidth * .03; pano.style.setProperty('--dx', Math.max(-m, Math.min(m, dx * .08)) + 'px'); }
  function travel(i) {
    at = Math.max(0, Math.min(places.length - 1, i));
    const p = places[at];
    $('.place h2').textContent = p[1]; $('.place p').textContent = p[2]; replay($('.place'), 'swap');
    $$('.stop').forEach((s, j) => s.setAttribute('aria-current', j === at));
    $$('.photo').forEach(x => x.classList.toggle('on', x.dataset.p === p[0]));
    pano.classList.toggle('photos', !!K.images[p[0]]); slide(); aim();
  }
  $$('.stop').forEach(s => { s.onclick = () => travel(+s.dataset.i); s.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { travel(at + d); $$('.stop')[at].focus(); } }; });
  { let x0 = null;
    world.addEventListener('pointerdown', e => { if (!e.target.closest('button')) { x0 = e.clientX; pano.classList.add('drag'); } });
    addEventListener('pointermove', e => { if (x0 !== null) slide(e.clientX - x0); });
    const end = e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; pano.classList.remove('drag'); void pano.offsetWidth; if (e.type === 'pointerup' && Math.abs(d) > 60) travel(at - Math.sign(d)); else slide(); };
    addEventListener('pointerup', end); addEventListener('pointercancel', end); }

  /* 04 weapons */
  const weapons = [
    ['katana', 'Yoiyami', 'Katana', 'Drawn cut', 'Hold still until they commit, then finish it in one motion. A perfect draw from shadow leaves no sound.', [6, 5, 9, 8]],
    ['naginata', 'Hibana', 'Naginata', 'Wheel', 'Never stop turning. Each swing feeds the next, and the third pass sets the ground alight.', [7, 9, 6, 3]],
    ['kanabo', 'Iwao', 'Kanabō', 'Mountain', 'Slow, honest and final. Break guards, doors and floors. Take a hit to land a bigger one.', [10, 6, 2, 1]],
    ['yumi', 'Shizuku', 'Yumi', 'Still water', 'One breath, one arrow. Put out lamps from across the district and walk in through the dark you made.', [8, 10, 4, 9]]
  ];
  const now = $('.w-now'), wstage = $('.w-stage'); let first = true;
  $('.w-stats').innerHTML = ['Power', 'Reach', 'Speed', 'Stealth'].map(s => `<div><dt>${s}</dt><div class="bar"><i></i></div><dd></dd></div>`).join('');
  $('.w-pick').innerHTML = weapons.map(w => `<button role="tab">${thumb(w[0], icon('w-' + w[0], WPN))}${w[2]}</button>`).join('');
  tabs($('.w-pick'), i => {
    const [id, name, type, style, desc, st] = weapons[i];
    if (!first && !still) {
      const top = 'polygon(-20% -80%,120% -80%,120% 20%,-20% 80%)', bot = 'polygon(-20% 80%,120% 20%,120% 180%,-20% 180%)';
      $$('.half').forEach(h => h.remove());
      [[top, 'translate(70px,-150px) rotate(-5deg)'], [bot, 'translate(-70px,170px) rotate(6deg)']].forEach(([clip, to]) => {
        const h = document.createElement('div'); h.className = 'half'; h.style.clipPath = clip; h.innerHTML = now.innerHTML; wstage.append(h);
        h.animate([{ transform: 'none', opacity: 1, offset: .18 }, { transform: to, opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'both' }).onfinish = () => h.remove();
      });
      $('.slash').animate([{ transform: 'rotate(-24deg) scaleX(0)', opacity: 1 }, { transform: 'rotate(-24deg) scaleX(1)', opacity: 1, offset: .35 }, { transform: 'rotate(-24deg) scaleX(1)', opacity: 0 }], { duration: 520, easing: 'ease-out' });
      now.animate([{ transform: 'translateX(-12%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 700, delay: 260, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    }
    first = false;
    now.innerHTML = art('w-' + id, WPN, `${name}, a ${type.toLowerCase()}`);
    $('.w-name h3').textContent = name; $('.w-name p').textContent = type;
    $('.w-style h4').textContent = style + ' style'; $('.w-style p').textContent = desc;
    $$('.w-stats>div').forEach((d, j) => { $('i', d).style.transform = `scaleX(${st[j] / 10})`; $('dd', d).textContent = st[j]; });
  });

  /* 05 characters */
  const chars = [
    ['ren', 'Ren', 'yofuke', 'Yofuke', 'The light never learned this face.', 'Stealth and speed', [['Shadow step', 'Slip into any shadow you can see and come out of another.'], ['Last lamp', 'Snuff every light in the room for four seconds.'], ['Quiet cut', 'A single draw from the dark that nobody hears.']]],
    ['tetsu', 'Tetsu', 'kurogane', 'Kurogane', 'Forged the sun’s ribs. Carries one now.', 'Armour and raw power', [['Anvil', 'Plant your feet and turn blows into charge.'], ['Bellows', 'Vent the suit in a wave of blinding heat.'], ['Topple', 'Bring down walls, pillars and whoever is behind them.']]],
    ['ito', 'Ito', 'shirasagi', 'Shirasagi', 'Stopped praying. Kept the bow.', 'Range and patience', [['Long prayer', 'The longer you hold a shot, the further it sees.'], ['White feather', 'Mark a target through walls.'], ['Hush', 'An arrow that swallows all sound where it lands.']]],
    ['akane', 'Akane', 'homura', 'Homura', 'If it is made of light, it can burn out.', 'Crowds and chaos', [['Flashpoint', 'Overload a lamp until it bursts.'], ['Ember trail', 'Leave fire wherever you dash.'], ['Riot', 'Nearby workers drop their tools and join in.']]]
  ];
  const HEAD = { ren: '140 62 320 230', tetsu: '140 4 320 240', ito: '140 70 320 230', akane: '110 120 300 215' };
  const big = $('.c-big');
  // Scale the name so it stays clear of the text column
  const fit = () => { big.style.fontSize = ''; const m = innerWidth <= 820, max = innerWidth * (m ? .94 : .55); big.style.width = 'max-content'; const w = big.offsetWidth; if (w > max) big.style.fontSize = parseFloat(getComputedStyle(big).fontSize) * max / w + 'px'; big.style.width = ''; };
  $('.c-pick').innerHTML = chars.map(c => `<button role="tab" aria-controls="c-panel">${thumb(c[0], `<svg viewBox="${HEAD[c[0]]}" aria-hidden="true"><use href="#${c[0]}" width="620" height="880"/></svg>`)}<span>${c[1]}</span></button>`).join('');
  let blink = 1;
  tabs($('.c-pick'), i => {
    const [id, n, cid, clan, line, good, ab] = chars[i];
    big.textContent = n; fit();
    $('.c-fig').innerHTML = art(id, FIG, `${n} of the ${clan} clan`); $('.c-fig').firstChild.classList.add('in');
    $('.c-info').innerHTML = `<p class="clan">${icon('c-' + cid, '0 0 200 200')}${n} of the ${clan}</p><h3>${line}</h3><p class="good">Best at: ${good.toLowerCase()}</p><dl class="abil">${ab.map(a => `<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl>`;
    replay($('.c-info'), 'swap'); blink = still ? 1 : 0; aim();
  });

  /* the sun: one position per section, blended by scroll */
  const sun = $('.sun'), sky = $('.sky'), secs = $$('[data-sun]');
  const cur = { x: innerWidth / 2, y: innerHeight * 1.2, d: innerHeight * .6, q: 1, o: .2 };
  function spot(name) {
    const w = innerWidth, h = innerHeight, m = w <= 820, v = Math.min(w, h);
    switch (name) {
      case 'hero': return m ? { x: w / 2, y: h * .36, d: w * 1.02, q: 1, o: .22 } : { x: w / 2, y: h * .43, d: Math.min(h * .8, w * .72), q: 1, o: .22 };
      case 'story': return { x: w * .87, y: m ? h * 1.04 : h * .7, d: v * .62, q: 1, o: .1 };
      case 'clans': return { x: w / 2, y: h * .98, d: Math.max(w * .9, h), q: 1, o: .3 };
      case 'world': { const p = places[at], H = pano.clientHeight, photo = K.images[p[0]]; return { x: m ? w * (.5 + (p[6] - .5) * .5) : w / 2 + (p[6] - .5) * 1600 * H / 900, y: (pano.offsetTop + p[7] * H), d: photo ? 1 : p[8] * H, q: 1, o: 1, local: true }; }
      case 'weapons': { const s = $('.weapons'); return { x: w / 2, y: wstage.offsetTop + wstage.offsetHeight / 2, d: w * 1.5, q: .004, o: .0, local: s }; }
      case 'characters': return m ? { x: w / 2, y: 90 + h * .4, d: w * .9, q: 1, o: .12, local: true } : { x: w * .38, y: h * .47, d: Math.min(h * .78, w * .62), q: 1, o: .12 };
      case 'pre': return { x: w / 2, y: h * 1.6, d: v, q: 1, o: .1 };
      default: return { x: w * .72, y: h * 1.02, d: Math.max(w * .8, h * .9), q: 1, o: .35 };
    }
  }
  const ease = t => t * t * (3 - 2 * t);
  function target() {
    const h = innerHeight, c = scrollY + h / 2;
    const s = secs.map(e => { const t = e.offsetTop, H = e.offsetHeight; return { n: e.dataset.sun, t, a: t + Math.min(h, H) / 2, b: t + H - Math.min(h, H) / 2 }; });
    const get = k => { const p = spot(k.n); if (p.local) p.y += Math.max(-h, Math.min(0, k.t - scrollY)); return p; };
    if (c <= s[0].b) return get(s[0]);
    for (let i = 0; i < s.length; i++) {
      if (c <= s[i].b && c >= s[i].a) return get(s[i]);
      if (s[i + 1] && c > s[i].b && c < s[i + 1].a) {
        const t = ease((c - s[i].b) / (s[i + 1].a - s[i].b)), p = get(s[i]), q = get(s[i + 1]), o = {};
        for (const k of ['x', 'y', 'd', 'q', 'o']) o[k] = p[k] + (q[k] - p[k]) * t;
        return o;
      }
    }
    return get(s[s.length - 1]);
  }
  function tick() {
    raf = 0; const t = target(), k = still ? 1 : .11; let move = 0;
    for (const p in cur) { const d = t[p] - cur[p]; cur[p] += d * k; move += Math.abs(d) * (p === 'q' || p === 'o' ? 300 : 1); }
    if (!blink) { bl += (0 - bl) * .3; if (bl < .04) blink = 1; move = 9; } else if (bl < .998) { bl += (1 - bl) * .16; move = 9; } else bl = 1;
    sun.style.transform = `translate3d(${cur.x}px,${cur.y}px,0) scale(${cur.d / 1000 * bl},${cur.d / 1000 * cur.q})`;
    sky.style.opacity = cur.o;
    if (move > .6) aim();
  }
  function aim() { if (!raf) raf = requestAnimationFrame(tick); }
  const top = $('.top'), links = $$('.top nav a');
  function onScroll() {
    aim(); cv.style.opacity = scrollY > innerHeight * .8 ? 0 : 1; top.classList.toggle('solid', scrollY > innerHeight * .6);
    let on = ''; for (const s of secs) if (s.offsetTop <= scrollY + innerHeight * .45) on = s.id; if (on === 'clans') on = 'story';
    links.forEach(a => a.classList.toggle('on', a.hash === '#' + on));
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { GameWorld.go(pano, at); aim(); size(); fit(); });
  document.fonts && document.fonts.ready.then(() => { fit(); aim(); });

  /* ash drifting across the hero */
  const cv = $('.ash'), cx = cv.getContext('2d'); let ash = []; const LEAF = ['#2f6b34', '#4c8f45', '#1f4d2a'];
  function size() { cv.width = innerWidth; cv.height = innerHeight; ash = Array.from({ length: Math.min(70, innerWidth / 18) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 3 + 1, v: Math.random() * .7 + .3, a: Math.random() * 6 })); ash.forEach((p, i) => { if (i % 5 === 0) { p.leaf = LEAF[i / 5 % LEAF.length]; p.r = Math.random() * 7 + 9; } }); }
  size();
  if (!still) (function fall() {
    if (scrollY < innerHeight && !document.hidden) {
      cx.clearRect(0, 0, cv.width, cv.height);
      for (const p of ash) { p.y += p.v; p.x += Math.sin(p.a += .012) * .7 + .35; if (p.y > cv.height) { p.y = -5; p.x = Math.random() * cv.width; } cx.fillStyle = '#050506'; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); if (p.leaf) { cx.fillStyle = p.leaf; cx.beginPath(); cx.moveTo(-p.r, 0); cx.quadraticCurveTo(-p.r * .2, -p.r * .42, p.r, 0); cx.quadraticCurveTo(-p.r * .2, p.r * .3, -p.r, 0); cx.fill(); } else cx.fillRect(-p.r, -p.r / 3, p.r * 2, p.r * .8); cx.restore(); }
    }
    requestAnimationFrame(fall);
  })();

  /* menu */
  const nav = $('#menu'), mb = $('.menu-btn');
  const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
  mb.onclick = () => menu(!nav.classList.contains('open')); nav.onclick = e => e.target.closest('a') && menu(false);
  addEventListener('keydown', e => e.key === 'Escape' && menu(false));

  /* 06 pre-order */
  const form = $('.editions'), buy = $('.btn', form), note = $('.note', form);
  $('.plats').innerHTML = Object.keys(K.stores).map((s, i) => `<label><input type="radio" name="plat" value="${s}" ${i ? '' : 'checked'}><span>${s}</span></label>`).join('');
  form.onchange = () => { buy.textContent = 'Pre-order ' + form.edition.value; note.textContent = ''; };
  form.onsubmit = e => { e.preventDefault(); const p = form.plat.value, url = K.stores[p]; if (url) location.href = url; else note.textContent = `${form.edition.value} edition for ${p}. This is a design concept, so no store is connected yet.`; };

  /* 07 community */
  const news = $('.news'), nn = $('#news-note'), em = $('#email');
  news.onsubmit = async e => {
    e.preventDefault(); const ok = em.validity.valid; em.setAttribute('aria-invalid', !ok);
    if (!ok) { nn.textContent = em.value ? 'That address looks incomplete. Check it and try again.' : 'Enter your email address first.'; return em.focus(); }
    if (!K.newsletter) { nn.textContent = 'This is a design concept, so sign-up isn’t connected yet. Nothing was sent.'; return; }
    try { const r = await fetch(K.newsletter, { method: 'POST', body: new FormData(news) }); if (!r.ok) throw 0; nn.textContent = 'Subscribed. Look out for our first email.'; news.reset(); }
    catch { nn.textContent = 'That didn’t go through. Check your connection and try again.'; }
  };
  const why = { Discord: 'Find a squad', YouTube: 'Watch footage', X: 'Short updates', Twitch: 'Live playtests' };
  $('.social').innerHTML = Object.entries(K.social).map(([n, u]) => `<li><a ${u ? `href="${u}"` : ''}>${n}<small>${why[n] || ''}</small></a></li>`).join('');

  /* teaser */
  const dlg = $('.teaser'), film = $('.film'), bar = $('.film-bar i');
  const track = () => { if (!dlg.open) return; bar.style.transform = `scaleX(${film.currentTime / film.duration || 0})`; requestAnimationFrame(track); };
  $('[data-teaser]').onclick = () => { film.currentTime = 0; dlg.showModal(); film.play().catch(() => {}); track(); run(); };
  $('.film-x').onclick = film.onended = () => dlg.close();
  dlg.onclose = () => { film.pause(); run(); };

  /* hero video: plays only while it can be seen, and starts still for reduced motion */
  const vid = $('.hero-vid'), hold = $('.hold'); let held = still, seen = true;
  function run() {
    hold.classList.toggle('off', held); hold.setAttribute('aria-label', (held ? 'Play' : 'Pause') + ' background video');
    if (held || !seen || dlg.open) vid.pause(); else vid.play().catch(e => { if (e.name === 'NotAllowedError') { held = true; run(); } });
  }
  hold.onclick = () => { held = !held; run(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; run(); }).observe(vid); else run();

  /* fetch the other figures and weapons just before they are needed */
  if ('IntersectionObserver' in window) { const pre = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { pre.disconnect(); [...weapons, ...chars].forEach(x => { if (K.images[x[0]]) new Image().src = K.images[x[0]]; }); } }, { rootMargin: '100% 0px' }); pre.observe($('#world')); }

  /* reveals */
  const rv = $$('.story h2,.story-text p,.pre-head>*,.ed,.comm h2,.comm-grid>*,.w-head>*');
  if (!still && 'IntersectionObserver' in window) { rv.forEach(e => e.classList.add('rv')); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); rv.forEach(e => io.observe(e)); }

  travel(0); onScroll();
})();
