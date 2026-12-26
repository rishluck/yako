/* The city: one long skyline in three depths. Travelling slides each depth at its own speed. */
window.GameWorld = (() => {
  const W = 1600, H = 900, PAD = 1600, SPEED = { far: .3, mid: .6, near: 1 };
  let seed = 7;
  const r = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const v = seed / 2147483647; return b === undefined ? v * a : a + v * (b - a); };
  const width = k => PAD * 2 + W + 4 * W * SPEED[k];
  const cx = (i, k) => PAD + W / 2 + i * W * SPEED[k];

  const roof = (x, y, w, h) => `M${x - w * .16} ${y} Q${x + w * .08} ${y - h * .18} ${x + w * .22} ${y - h} H${x + w * .78} Q${x + w * .92} ${y - h * .18} ${x + w * 1.16} ${y} L${x + w * 1.1} ${y + 7} H${x - w * .1}Z`;

  function skyline(k, lo, hi, wMin, wMax, lights, gaps = []) {
    let d = '', win = '', x = 0; const total = width(k);
    while (x < total) {
      const w = r(wMin, wMax); let h = r(lo, hi);
      for (const [a, b, m] of gaps) if (x + w > a && x < b) h = Math.min(h, m);
      const y = H - h; d += `M${x} ${y} h${w} V${H} H${x}Z`;
      const t = r();
      if (t < .3) d += roof(x, y, w, r(22, 46));
      else if (t < .5) { d += roof(x, y, w, 30); d += `M${x + w * .24} ${y - 30} h${w * .52} v-34 h${-w * .52}Z` + roof(x + w * .24, y - 62, w * .52, 26); }
      else if (t < .75) { const m = x + w * r(.2, .8); d += `M${m} ${y} v${-r(40, 130)} h3 V${y}Z`; }
      if (lights) for (let j = 0; j < lights; j++) { const wx = x + 8 + r(w - 22), wy = y + 16 + r(Math.max(20, h - 60)); win += r() < .8 ? `M${wx} ${wy} h${r(4, 12)} v5 h-8Z` : `M${wx} ${wy} h7 v${r(30, 90)} h-7Z`; }
      x += w + (r() < .25 ? r(4, 26) : 0);
    }
    return { d, win };
  }

  const wires = (a, b, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${a} ${y + i * 22} Q${(a + b) / 2} ${y + 90 + i * 30} ${b} ${y + 14 + i * 16}" fill="none" stroke="#050506" stroke-width="3"/>`).join('');

  function torii(x, base, w, fill = '#050506', edge = '#c8102e') {
    const h = w * .92, t = w * .075, y = base - h;
    return `<g fill="${fill}" stroke="${edge}" stroke-width="${Math.max(1, w * .005)}">
      <path d="M${x - w * .37} ${base} L${x - w * .32} ${y + t} h${t} L${x - w * .37 + t * 1.25} ${base}Z M${x + w * .37} ${base} L${x + w * .32} ${y + t} h${-t} L${x + w * .37 - t * 1.25} ${base}Z"/>
      <path d="M${x - w * .44} ${y + h * .24} H${x + w * .44} v${t * .8} H${x - w * .44}Z M${x - t * .5} ${y + t} h${t} V${y + h * .24} h${-t}Z"/>
      <path d="M${x - w * .58} ${y - t * .9} Q${x} ${y + t * .5} ${x + w * .58} ${y - t * .9} L${x + w * .53} ${y + t * .8} Q${x} ${y + t * 1.7} ${x - w * .53} ${y + t * .8}Z"/></g>`;
  }

  const lantern = (x, y, s, warm) => `<g class="lan" style="transform-origin:${x}px ${y - 60 * s}px;animation-delay:${-r(4)}s"><path d="M${x} ${y - 70 * s} V${y - 34 * s}" stroke="#050506" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${36 * s}" fill="${warm ? '#ecebe6' : '#e0152f'}"/><path d="M${x - 16 * s} ${y - 38 * s} h${32 * s} v${7 * s} h${-32 * s}Z M${x - 16 * s} ${y + 31 * s} h${32 * s} v${7 * s} h${-32 * s}Z" fill="#050506"/><path d="M${x - 28 * s} ${y - 12 * s} Q${x} ${y - 4 * s} ${x + 28 * s} ${y - 12 * s} M${x - 28 * s} ${y + 12 * s} Q${x} ${y + 20 * s} ${x + 28 * s} ${y + 12 * s}" fill="none" stroke="#050506" stroke-width="${1.6 * s}" opacity=".45"/></g>`;

  function features() {
    let o = '';
    const c = i => cx(i, 'near');
    // Gate
    o += torii(c(0) + 60, 800, 760);
    // Market: stalls and strings of lanterns
    { const x = c(1);
      o += `<path fill="#050506" d="M${x - 800} 520 h380 v380 h-380Z ${roof(x - 780, 524, 350, 90)} M${x + 440} 470 h420 v430 h-420Z ${roof(x + 460, 474, 360, 96)}"/>`;
      o += `<path d="M${x - 740} 640 h230 v90 h-230Z M${x + 520} 610 h230 v110 h-230Z" fill="#c8102e" opacity=".85"/><path d="M${x - 700} 640 v90 M${x - 640} 640 v90 M${x - 580} 640 v90 M${x + 570} 610 v110 M${x + 635} 610 v110 M${x + 700} 610 v110" stroke="#050506" stroke-width="7"/>`;
      o += wires(x - 430, x + 470, 330, 3);
      for (let i = 0; i < 9; i++) { const t = (i + .5) / 9; o += lantern(x - 430 + 900 * t, 410 + 175 * t * (1 - t) + 14 * t, i % 3 ? .72 : 1, i % 4 === 1); } }
    // Shrine: gates climbing a hill
    { const x = c(2);
      o += `<path fill="#050506" d="M${x - 900} 900 Q${x - 420} 800 ${x - 160} 560 Q${x} 420 ${x + 130} 410 Q${x + 330} 420 ${x + 520} 640 Q${x + 700} 800 ${x + 1000} 900Z"/>`;
      for (let i = 0; i < 26; i++) o += `<path d="M${x - 200 + i * 9.6 - (26 - i) * 2.6} ${850 - i * 16.4} h${120 - i * 2.6}" stroke="#c8102e" stroke-width="2" opacity=".5"/>`;
      for (let i = 5; i >= 0; i--) o += torii(x - 170 + i * 50, 842 - i * 82, 250 - i * 32); }
    // Foundry: stacks, crucible, sparks
    { const x = c(3);
      o += `<path fill="#050506" d="M${x - 760} 560 H${x + 720} V900 H${x - 760}Z M${x - 640} 560 L${x - 610} 210 h84 L${x - 494} 560Z M${x - 420} 560 L${x - 398} 300 h66 L${x - 310} 560Z M${x + 380} 560 L${x + 412} 160 h96 L${x + 540} 560Z M${x - 250} 560 L${x - 160} 450 V560 L${x - 70} 450 V560 L${x + 20} 450 V560 L${x + 110} 450 V560 L${x + 200} 450 V560Z"/>`;
      o += `<path d="M${x - 616} 232 h96 v12 h-96Z M${x + 408} 186 h104 v14 h-104Z M${x - 402} 318 h74 v10 h-74Z" fill="#c8102e"/>`;
      o += `<path d="M${x - 120} 640 h300 v150 q-150 60 -300 0Z" fill="#c8102e"/><path d="M${x - 120} 640 h300 v26 h-300Z" fill="#ff5a6d"/><path d="M${x - 60} 640 v170 M${x} 640 v184 M${x + 60} 640 v184 M${x + 120} 640 v170" stroke="#050506" stroke-width="12"/>`;
      for (let i = 0; i < 34; i++) o += `<circle class="spark" cx="${x + 30 + r(-150, 150)}" cy="${630 - r(40)}" r="${r(1.5, 4)}" fill="#ff5a6d" style="animation-delay:${-r(3)}s;--dx:${r(-120, 120)}px"/>`; }
    // Core: the tower that holds up the sun
    { const x = c(4);
      o += `<path fill="#050506" d="M${x - 230} 900 Q${x - 50} 760 ${x - 34} 470 H${x + 34} Q${x + 50} 760 ${x + 230} 900Z"/>`;
      o += [[.95, 800], [.72, 700], [.54, 610], [.4, 530]].map(([k, y]) => `<path fill="#050506" stroke="#c8102e" stroke-width="2" d="${roof(x - 190 * k, y, 380 * k, 46 * k + 10)}"/>`).join('');
      o += `<path fill="none" stroke="#050506" stroke-width="16" d="M${x - 250} 250 A250 250 0 0 0 ${x + 250} 250"/><path fill="none" stroke="#050506" stroke-width="5" d="M${x - 282} 250 A282 282 0 0 0 ${x + 282} 250 M${x - 34} 480 L${x - 176} 427 M${x + 34} 480 L${x + 176} 427"/><path fill="#050506" d="M${x - 268} 210 h36 v60 h-36Z M${x + 232} 210 h36 v60 h-36Z"/>`; }
    return o;
  }

  const svg = (k, inner) => `<svg class="lay ${k}" viewBox="0 0 ${width(k)} ${H}" preserveAspectRatio="xMinYMax slice" style="aspect-ratio:${width(k)}/${H}">${inner}</svg>`;

  function build(el) {
    const far = skyline('far', 260, 520, 50, 120, 5);
    const mid = skyline('mid', 170, 400, 70, 160, 6, [[cx(4, 'mid') - 300, cx(4, 'mid') + 300, 230]]);
    const near = skyline('near', 60, 170, 90, 230, 0);
    el.innerHTML =
      svg('far', `<path d="${far.d}" fill="#4b0a18"/><path d="${far.win}" fill="#d8304a" opacity=".5"/>`) + '<div class="haze a"></div>' +
      svg('mid', `<path d="${mid.d}" fill="#22070d"/><path d="${mid.win}" fill="#ff5a6d" opacity=".75"/>`) + '<div class="haze b"></div>' +
      svg('near', `${features()}<path d="${near.d}" fill="#050506"/>`);
  }
  function go(el, i, dx = 0) {
    const s = el.clientHeight / H, vw = el.clientWidth;
    for (const k of ['far', 'mid', 'near']) el.querySelector('.' + k).style.transform = `translate3d(${vw / 2 - cx(i, k) * s + dx * SPEED[k]}px,0,0)`;
  }
  return { build, go };
})();
