(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Pictures stay on the page: no menu, no drag
  const media = e => e.target.closest?.('.cvm figure, .cvm svg'); ['contextmenu', 'dragstart'].forEach(t => document.addEventListener(t, e => media(e) && e.preventDefault()));


  // The mark is measured and drawn, then opens onto the coffee itself; the ground takes the colour of each stage
  const sec = $('.mark'), svg = $('svg', sec), NS = 'http://www.w3.org/2000/svg', mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), io = t => t < .5 ? 4 * t ** 3 : 1 - ((2 - 2 * t) ** 3) / 2, out = t => 1 - (1 - t) ** 4, seg = (t, a, b, e = io) => e(clamp((t - a) / (b - a))), mix = (a, b, t) => a + (b - a) * t;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), rgb = c => `rgb(${c.map(Math.round)})`;
  const TAN = hex('#ECDFAB'), INK = '#17110c', ROOM = ['#BE8A48', '#7A4122', '#1F474A', '#D2A15F'].map(hex), START = 1.7, STEP = 1.85, END = 17;
  // ---- The guide, live: one shape (three soft corners, one sharp) carries the eye from logo to icons and back
  (() => {
    const gd = $('.gd'); if (!gd) return; const q = (s) => $(s, gd), qq = s => $$(s, gd), L = 24.6, btn = $$('.idx button'), ST = btn.map(b => +b.dataset.t).concat(L); let w = 0, h = 0, S = 0, tall = false;
    const back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, tile = (x, y, a, b, r, flip) => { r = Math.max(0, Math.min(r, a / 2, b / 2)); a = Math.max(a, 0); b = Math.max(b, 0); return flip ? `M${x + r} ${y}H${x + a - r}Q${x + a} ${y} ${x + a} ${y + r}V${y + b}H${x + r}Q${x} ${y + b} ${x} ${y + b - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z` : `M${x + r} ${y}H${x + a - r}Q${x + a} ${y} ${x + a} ${y + r}V${y + b - r}Q${x + a} ${y + b} ${x + a - r} ${y + b}H${x}V${y + r}Q${x} ${y} ${x + r} ${y}Z`; };
    const C1 = ['#ECDFAB', '#701244', '#EB5B25', '#0c0a08'], C2 = ['#469490', '#4FAFDC', '#E99F88', '#834A1F', '#98C354', '#E9973D', '#6B6274', '#DADADA'], t1 = C1.map(c => mk('path', { fill: c }, q('.tl1'))), t2 = C2.map(c => mk('path', { fill: c }, q('.tl2')));
    const bg = q('.bg'), gb = q('.gb'), clr = q('.clr'), wd = [q('.w1'), q('.w2')], grd = q('.grd'), ps = qq('.ps'), ic = qq('.gi'), cl = [...Array(8)].map(() => mk('path', { pathLength: 1, 'stroke-dasharray': 1, stroke: '#EB5B25', 'stroke-width': 1.25 }, clr)), gl = [...Array(8)].map(() => mk('path', { pathLength: 1, 'stroke-dasharray': 1, 'stroke-width': 1 }, grd));
    const Z = JSON.parse(gd.dataset.z), SP = [[0, .12, .30, 1.0, -28], [0, .87, .68, 1.15, 155], [0, .62, .16, .72, 70], [0, .34, .84, .8, 205], [1, .30, .22, .9], [2, .42, .52, 1], [3, .74, .40, .8], [4, .20, .70, 1], [5, .52, .82, .8], [6, .50, .28, .9], [8, .66, .66, .95], [9, .88, .22, .95], [4, .78, .88, .7], [2, .06, .60, .7], [1, .95, .44, .7], [6, .08, .88, .8], [9, .24, .46, .6], [8, .47, .06, .7], [5, .76, .06, .6], [6, .93, .92, .7]].map(([n, x, y, s, r = 0], i) => ({ x, y, s, r, i, a: Z[n][0], b: Z[n][1], e: mk('image', { href: gd.querySelector('.w1 image').getAttribute('href').replace('ten', 'z' + n), width: Z[n][0], height: Z[n][1] }, q('.spr')) }));
    const fit = () => { w = gd.clientWidth; h = gd.clientHeight; tall = w < 760; S = Math.min(w, h * 1.7); gd.setAttribute('viewBox', `0 0 ${w} ${h}`); };
    const go = T => {
      const e = (a, b, f) => seg(T, a, b, f), set = (el, o) => { for (const k in o) el.setAttribute(k, o[k]); }, vis = (el, v) => el.style.display = v ? '' : 'none';
      const gap = S * .014, R = S * .05;
      // ground
      let c = blend(hex('#ECDFAB'), hex('#F4F0E3'), e(3, 4)); c = blend(c, hex('#DADADA'), e(11.5, 12.4)); c = blend(c, hex('#F2B3A2'), e(16.2, 17.1)); c = blend(c, hex('#701244'), e(20, 21)); c = blend(c, hex('#ECDFAB'), e(23.4, 24.4)); bg.style.fill = rgb(c);
      // four lead tiles: born from the bean, lined up, then opened into full bars, then orange alone, then a poster
      const cols = tall ? 2 : 4, mx = w * .07, tw = (w - 2 * mx - gap * (cols - 1)) / cols, up = e(4.9, 6), full = e(6.9, 8.1), th0 = tall ? h * .36 : h * .62, th1 = tall ? h * .22 : h * .40, th = mix(th0, th1, up), top0 = tall ? (h - 2 * th0 - gap) / 2 : (h - th0) / 2, top1 = tall ? h * .07 : h * .09, ty = mix(top0, top1, up);
      const wideO = e(8.9, 10), X = [0, 3 / 6, 5 / 6, 1, 1], ord = [0, 1, 2, 3];
      const sq = tall ? Math.min(w * .62, (h * .84 - 2 * gap) / 3) : Math.min((w * .86 - 2 * gap * 1.6) / 3, h * .66), pg = gap * (tall ? 1 : 1.6), pos = i => tall ? [(w - sq) / 2, (h - 3 * sq - 2 * pg) / 2 + i * (sq + pg)] : [(w - 3 * sq - 2 * pg) / 2 + i * (sq + pg), (h - sq) / 2], toP = e(12.5, 13.7);
      t1.forEach((p, i) => {
        const b = e(3.1 + i * .12, 4.5 + i * .12), x1 = mx + (i % cols) * (tw + gap), y1 = ty + (tall ? (i >> 1) * (th + gap) : 0); let x = mix(w / 2, x1, b), y = mix(h / 2, y1, b), a = tw * b, d = th * b, r = R * b;
        let fx = X[i] * w, fw = (X[i + 1] - X[i]) * w; if (i === 2) { fx = mix(fx, 0, wideO); fw = mix(fw, w, wideO); }
        x = mix(x, fx, full); y = mix(y, 0, full); a = mix(a, fw + (i < 3 ? 1 : 0), full); d = mix(d, h, full); r = mix(r, 0, full);
        if (i === 2 && toP > 0) { const [px, py] = pos(2); x = mix(0, px, toP); y = mix(0, py, toP); a = mix(w, sq, toP); d = mix(h, sq, toP); r = mix(0, R * .9, toP); }
        vis(p, T > 3.05 && (i === 2 ? T < 16.9 : T < 10)); p.setAttribute('d', tile(x, y, a, d, r)); p.style.opacity = i === 2 ? 1 - e(16, 16.6) : 1;
      });
      t2.forEach((p, i) => { const n = tall ? 4 : 8, sw = (w - 2 * mx - gap * (n - 1)) / n, sh = tall ? h * .15 : h * .24, b = e(5.1 + i * .07, 6.1 + i * .07), o = e(6.7 + i * .03, 7.4 + i * .03), y0 = tall ? h * .07 + 2 * th1 + 2.4 * gap : h * .09 + th1 + gap * 1.6, y = y0 + (tall ? (i >> 2) * (sh + gap) : 0); vis(p, b > 0 && o < 1); p.setAttribute('d', tile(mx + (i % n) * (sw + gap), y + (1 - b) * h * .5 + o * h * .7, sw, sh, R * .62)); });
      // the bean: clear space, then it becomes the black tile's mark, and comes home at the end
      const k0 = Math.min(h * .44, w * .46) / 74.5, in4 = e(3.1, 4.6), home = e(23.3, 24.5), bx = mx + (3 % cols) * (tw + gap) + tw / 2, by = ty + (tall ? th + gap : 0) + th / 2, kk = T > 20 ? k0 * (.55 + .45 * home) : mix(k0, Math.min(tw, th) * .42 / 74.5, in4), x = T > 20 ? w / 2 : mix(w / 2, bx, in4), y = T > 20 ? h / 2 : mix(h / 2, by, in4);
      gb.setAttribute('transform', `translate(${x - 41.115 * kk} ${y - 45.355 * kk}) scale(${kk})`); gb.style.fill = T > 20 ? '#17110c' : rgb(blend(hex('#17110c'), hex('#ECDFAB'), e(3.3, 4.1))); gb.style.opacity = T > 20 ? home : 1 - e(6.7, 7.1); vis(gb, T < 7.2 || T > 23.3);
      const bw = 64 * k0, bh = 74.5 * k0, u = 15 * k0, x0 = w / 2 - bw / 2, y0 = h / 2 - bh / 2, cu = .45, fx = 1 - e(2.5, 3.1); vis(clr, T < 3.2); clr.style.opacity = fx;
      [`M${x0 - u} ${y0 - u}H${x0 + bw + u}V${y0 + bh + u}H${x0 - u}Z`, `M${x0} ${y0}H${x0 + bw}V${y0 + bh}H${x0}Z`, ...[[x0 - u, y0 - u], [x0 + bw, y0 - u], [x0 - u, y0 + bh], [x0 + bw, y0 + bh]].map(([a, b]) => `M${a} ${b}h${u}v${u}h${-u}ZM${a} ${b}l${u} ${u}M${a + u} ${b}l${-u} ${u}`), `M${w / 2} ${y0 - u * 2}V${y0 + bh + u * 2}`, `M${x0 - u * 2} ${h / 2}H${x0 + bw + u * 2}`].forEach((d, i) => { cl[i].setAttribute('d', d); cl[i].style.strokeDashoffset = 1 - e(cu + i * .09, cu + 1 + i * .09); cl[i].style.strokeOpacity = i > 5 ? .45 : 1; });
      // type
      const ww = w * (tall ? .84 : .74), hs = [ww * 290 / 1933, ww * 322 / 2037], sp = tall ? h * .07 : h * .09, yy = (h - hs[0] - hs[1] - sp) / 2; wd.forEach((v, i) => { const a = e(9.5 + i * .25, 10.7 + i * .25, out), b = e(11.9 + i * .1, 12.7 + i * .1), n = i ? [2037, 322] : [1933, 290]; vis(v, a > 0 && b < 1); set(v, { x: (w - ww) / 2, y: yy + (i ? hs[0] + sp : 0), width: ww, height: hs[i], viewBox: `0 0 ${n[0]} ${n[1]}` }); v.firstElementChild.setAttribute('y', n[1] * 1.08 * (1 - a) - n[1] * 1.08 * b); });
      // grid and posters
      const gx = pos(0)[0], gy = pos(0)[1]; vis(grd, T > 12.8 && T < 17); grd.style.opacity = 1 - e(15.9, 16.5); (tall ? [0, 1, 2].flatMap(i => [`M0 ${pos(i)[1]}H${w}`, `M0 ${pos(i)[1] + sq}H${w}`]).concat([`M${gx} 0V${h}`, `M${gx + sq} 0V${h}`]) : [0, 1, 2].flatMap(i => [`M${pos(i)[0]} 0V${h}`, `M${pos(i)[0] + sq} 0V${h}`]).concat([`M0 ${gy}H${w}`, `M0 ${gy + sq}H${w}`])).forEach((d, i) => { gl[i].setAttribute('d', d); gl[i].style.strokeDashoffset = 1 - e(12.9 + i * .05, 14 + i * .05); });
      ps.forEach((v, i) => { const a = i === 2 ? 1 : e(13.5 + i * .18, 14.7 + i * .18), b = e(16 + i * .08, 16.8 + i * .08), [px, py] = pos(i); vis(v, a > 0 && b < 1 && T > 12); const g = sq * a; set(v, { x: px, y: py + sq - g + b * h * .12, width: sq, height: Math.max(g, .01), viewBox: `0 ${100 - 100 * a} 100 ${Math.max(100 * a, .01)}` }); v.style.opacity = i === 2 ? e(13.5, 14.3) * (1 - b) : 1 - b; });
      // the drawn flavours
      const s0 = (tall ? h * .00042 : S * .00046) ; SP.forEach(o => { const a = clamp((T - 16.6 - o.i * .07) / .9), b = e(19.7 + (o.i % 7) * .05, 20.5 + (o.i % 7) * .05), z = (a ? Math.max(0, back(a)) : 0) * (1 - b), z1 = z * o.s * s0; vis(o.e, z > .002); if (z > .002) o.e.setAttribute('transform', `translate(${o.x * w} ${o.y * h + Math.sin(T * 1.1 + o.i) * S * .004}) rotate(${o.r + (1 - a) * -50 + Math.sin(T * .8 + o.i * 2) * 3}) scale(${z1}) translate(${-o.a / 2} ${-o.b / 2})`); });
      // icons, one stroke
      const ni = tall ? 2 : 4, is = tall ? w * .2 : Math.min(w * .085, h * .2), ix = tall ? w * .36 : w * .2, iy = tall ? h * .21 : h * .38; ic.forEach((v, i) => { const a = e(20.6 + i * .1, 22.1 + i * .1), b = e(23, 23.5); vis(v, a > 0 && b < 1); set(v, { x: w / 2 + (i % ni - (ni - 1) / 2) * ix - is / 2, y: h / 2 + ((i / ni | 0) - (8 / ni - 1) / 2) * iy - is / 2, width: is, height: is }); v.style.opacity = 1 - b; v.style.setProperty('--d', 1 - a); });
      btn.forEach((b, i) => { b.style.setProperty('--p', clamp((T - ST[i]) / (ST[i + 1] - ST[i]))); b.classList.toggle('on', T >= ST[i] && T < ST[i + 1]); });
    };
    let T = 0, on = false, last = 0; const tick = n => { if (!on) return; if (!gd.held) { T = (T + Math.min(.05, (n - last) / 1000)) % L; go(T); } last = n; requestAnimationFrame(tick); };
    gd.seek = t => { T = t; go(t); }; fit(); go(calm ? 6.5 : 0); btn.forEach(b => b.addEventListener('click', () => { T = +b.dataset.t + (calm ? 2 : .05); go(T); })); new ResizeObserver(() => { fit(); go(T); }).observe(gd);
    if (calm) { T = 6.5; return; } new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!e.isIntersecting) on = false; }, { threshold: .15 }).observe(gd);
  })();
  const bean = $('.bean', svg), lines = $$('.ln', svg), stacks = $$('.half', svg).map(g => $$('image', g)), rulesG = $('.rules', svg), names = $('.nm', svg), all = $('.all', svg), letters = $$('.l', names), tags = $$('.t', names), ar = $('.a', names); let W = 0, H = 0;
  names.setAttribute('fill', INK); lines.forEach(l => { l.setAttribute('fill', INK); l.setAttribute('stroke', INK); }); rulesG.setAttribute('stroke', INK);
  const rules = [['v', 9.23], ['v', 41.1], ['v', 73], ['h', 8.09], ['h', 45.35], ['h', 82.62]].map(r => [r, mk('path', { pathLength: 1, 'stroke-dasharray': 1, 'stroke-width': 1, 'stroke-opacity': .35 }, rulesG)]);
  const size = () => { W = svg.clientWidth; H = svg.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); };
  const seek = T => {
    // A large bean first, then the bilingual lockup in its original geometry
    const small = seg(T, 9.1, 10.9), F = Math.min(W * (W < 760 ? .8 : .56) / 147, H * .46 / 25), k = Math.exp(mix(Math.log(Math.min(H * .62, W * .68) / 74.5), Math.log(.307 * F), small)), lx = W / 2 - 87.9 * F, ly = H / 2 - 34.6 * F, cx = mix(W / 2, lx + 88.1 * F, small), cy = mix(H / 2, ly + 34.53 * F, small), P = (x, y) => [cx + (x - 41.115) * k, cy + (y - 45.355) * k];
    bean.setAttribute('transform', `translate(${cx - 41.115 * k} ${cy - 45.355 * k}) scale(${k})`);
    let bg = TAN; ROOM.forEach((c, i) => bg = blend(bg, c, seg(T, START + i * STEP - .1, START + i * STEP + 1.1))); sec.style.backgroundColor = rgb(blend(bg, TAN, seg(T, 9.3, 11)));
    const solid = seg(T, 12.6, 13.9);
    stacks.forEach((s, h) => s.forEach((im, i) => { const t0 = START + i * STEP + h * .22, z = 1.16 - .13 * seg(T, t0 - .2, t0 + 3.2, out); im.style.opacity = seg(T, t0, t0 + .95); im.setAttribute('transform', `translate(41.1 45.35) scale(${z}) translate(-41.1 -45.35)`); }));
    lines.forEach((l, i) => { l.setAttribute('stroke-width', 1.5 / k); l.style.strokeDashoffset = 1 - seg(T, .25 + i * .15, 1.75 + i * .15); l.style.strokeOpacity = 1 - seg(T, 2, 2.6); l.style.fillOpacity = solid; });
    rulesG.style.opacity = 1 - seg(T, 1.6, 2.3); const M = Math.min(H * .09, 60), a = P(9.23, 8.09), z = P(73, 82.62);
    rules.forEach(([[d, v], e], i) => { const q = d === 'v' ? P(v, 0)[0] : P(0, v)[1]; e.setAttribute('d', d === 'v' ? `M${q} ${a[1] - M}V${z[1] + M}` : `M${a[0] - M} ${q}H${z[0] + M}`); e.style.strokeDashoffset = 1 - seg(T, i * .05, .9 + i * .05); });
    // The names settle outwards from the bean, letter by letter, then the small lines
    names.setAttribute('transform', `translate(${lx} ${ly}) scale(${F})`);
    letters.forEach((l, i) => { const t = seg(T, 10.3 + i * .09, 11.9 + i * .09, out); l.style.opacity = t; l.setAttribute('transform', `translate(${-(1 - t) * (2 + i * .9)} 0)`); });
    const at = seg(T, 10.3, 12.1, out); ar.style.opacity = at; ar.setAttribute('transform', `translate(${(1 - at) * 4} 0)`); tags.forEach(e => e.style.opacity = seg(T, 11.6, 12.9)); all.style.opacity = 1 - seg(T, END - 1.1, END - .2);
  };
  svg.seek = seek; size(); if (calm) { seek(15); addEventListener('resize', () => { size(); seek(15); }); return; }
  let on = false, T = 0, last = 0; const run = now => { if (!on || svg.held) return; T = (T + Math.min(.06, (now - last) / 1000)) % END; last = now; seek(T); requestAnimationFrame(run); }; seek(0);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(run); } else if (!e.isIntersecting) on = false; }, { threshold: .35 }).observe(svg); new ResizeObserver(() => { size(); seek(T); }).observe(svg);
})();
