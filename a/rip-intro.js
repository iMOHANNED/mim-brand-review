(() => {
  // The wordmark explains itself: its weight, its grid, its balance. Every number is measured from the final outlines.
  const box = document.querySelector('.lx'); if (!box) return;
  const svg = box.querySelector('svg'), G = JSON.parse(svg.dataset.g), btn = [...document.querySelectorAll('.lxi button')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg', mk = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  const cl = v => Math.min(1, Math.max(0, v)), io = t => t < .5 ? 4 * t ** 3 : 1 - ((2 - 2 * t) ** 3) / 2, seg = (t, a, b) => io(cl((t - a) / (b - a))), mix = (a, b, t) => a + (b - a) * t;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), bl = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), rgb = c => `rgb(${c.map(Math.round)})`;
  const PALE = hex('#EFE3CC'), LEAF = hex('#123A28'), SKIN = hex('#F06400'), PITH = hex('#FFF6E4'), [x0, y0, x1, y1] = G.b, END = 15, ST = [1.7, 5.8, 9.8, 13.6];
  const defs = mk('defs', {}), body = mk('g', {}), stems = mk('g', {}), up = mk('g', {}), rules = mk('g', { fill: 'none' }), tags = mk('g', {});
  const letters = G.d.map(d => mk('path', { d, pathLength: 1, 'stroke-dasharray': '1 1', 'fill-rule': 'evenodd' }, body));
  const st = G.stems.map(([x, a, b]) => mk('rect', { x, y: a, width: 120, height: b - a }, stems));
  const cp = mk('clipPath', { id: 'lxc' }, defs); G.hi.forEach(([x, y, w, h]) => mk('rect', { x, y, width: w, height: h }, cp)); up.setAttribute('clip-path', 'url(#lxc)'); G.d.forEach(d => mk('path', { d, 'fill-rule': 'evenodd' }, up));
  const H = G.lines.map(y => [y, mk('path', { pathLength: 1, 'stroke-dasharray': 1 }, rules)]), V = G.stems.flatMap(([x]) => [x, x + 120]).map(x => [x, mk('path', { pathLength: 1, 'stroke-dasharray': 1 }, rules)]), ax = mk('path', { pathLength: 1, 'stroke-dasharray': 1 }, rules);
  const txt = (s, a = 'middle') => { const e = mk('text', { 'text-anchor': a, 'font-weight': 600 }, tags); e.textContent = s; return e; }, num = G.stems.map(() => txt('120')), half = G.split ? [txt('50%'), txt('50%')] : [];
  let W = 0, h = 0, k = 1, ox = 0, oy = 0;
  const fit = () => { W = svg.clientWidth; h = svg.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${h}`); k = Math.min(W * (W < 700 ? .84 : G.w) / (x1 - x0), h * .58 / (y1 - y0)); ox = W / 2 - (x0 + x1) / 2 * k; oy = h / 2 - (y0 + y1) / 2 * k; [body, stems, up].forEach(g => g.setAttribute('transform', `translate(${ox} ${oy}) scale(${k})`)); };
  const go = T => {
    const X = x => ox + x * k, Y = y => oy + y * k, a = seg(T, 1.7, 2.6), b = seg(T, 5.7, 6.6), c = seg(T, 9.7, 10.6), d = seg(T, 13.4, 14.1), bye = 1 - seg(T, 14.3, 14.95);
    let bg = bl(bl(bl(PALE, SKIN, a), LEAF, b), PALE, c), ink = bl(bl(bl(LEAF, PITH, a), PITH, b), LEAF, c); box.style.backgroundColor = rgb(bg); const I = rgb(ink);
    const fill = seg(T, 5.7, 6.7); body.style.opacity = bye; letters.forEach((l, i) => { l.setAttribute('fill', I); l.setAttribute('stroke', I); l.setAttribute('stroke-width', 1.6 / k); l.style.strokeDashoffset = 1 - seg(T, .1 + i * .07, 1.3 + i * .07); l.style.fillOpacity = fill; l.style.strokeOpacity = 1 - fill; });
    // weight: every stem fills from the ground up, and is measured
    const sO = 1 - seg(T, 6, 6.8); stems.setAttribute('fill', I); stems.style.opacity = sO; st.forEach((r, i) => { const [, p, q] = G.stems[i], t = seg(T, 2.1 + i * .16, 3.1 + i * .16); r.setAttribute('y', q - (q - p) * t); r.setAttribute('height', (q - p) * t); });
    const fs = Math.max(W < 700 ? 15 : 17, Math.min(30, W * .0165)); num.forEach((e, i) => { const [x, p] = G.stems[i], t = seg(T, 2.8 + i * .16, 3.5 + i * .16); e.setAttribute('x', X(x + 60)); e.setAttribute('y', W < 700 && G.tag === 0 && i === 2 ? Y(G.stems[i][2]) + fs * 1.6 : Y(G.tag ?? p) - fs * .9 + (1 - t) * 8); e.setAttribute('font-size', fs); e.setAttribute('fill', I); e.style.opacity = t * (1 - seg(T, 5.5, 6.1)); });
    // grid: the heights cross the whole frame, the stem edges stand on them
    const gO = 1 - seg(T, 9.5, 10.2); H.forEach(([y, e], i) => { e.setAttribute('d', `M0 ${Y(y)}H${W}`); e.setAttribute('stroke', '#F06400'); e.setAttribute('stroke-width', 2); e.style.strokeDashoffset = 1 - seg(T, 6.3 + i * .14, 7.7 + i * .14); e.style.opacity = gO; });
    V.forEach(([x, e], i) => { e.setAttribute('d', `M${X(x)} ${h}V0`); e.setAttribute('stroke', rgb(PITH)); e.setAttribute('stroke-width', 1); e.style.strokeDashoffset = 1 - seg(T, 7 + i * .05, 8.2 + i * .05); e.style.opacity = gO * .5; });
    // balance
    const u = seg(T, 10.7, 11.7); up.setAttribute('fill', '#F06400'); up.style.opacity = u * (1 - d); ax.setAttribute('d', G.split ? `M${W / 2} 0V${h}` : 'M0 0'); ax.setAttribute('stroke', rgb(LEAF)); ax.setAttribute('stroke-width', 2); ax.style.strokeDashoffset = 1 - seg(T, 10.2, 11.2); ax.style.opacity = G.split ? 1 - d : 0;
    half.forEach((e, i) => { const t = seg(T, 11.3, 12); e.setAttribute('x', W / 2 + (i ? 1 : -1) * Math.max(56, W * .05)); e.setAttribute('y', h * .93); e.setAttribute('font-size', fs * 1.25); e.setAttribute('fill', rgb(LEAF)); e.style.opacity = t * (1 - d); });
    btn.forEach((q, i) => { q.style.setProperty('--p', cl((T - ST[i]) / (ST[i + 1] - ST[i]))); q.classList.toggle('on', T >= ST[i] && T < ST[i + 1]); });
  };
  let T = 0, on = false, last = 0; const tick = n => { if (!on) return; if (!box.held) { T = (T + Math.min(.05, (n - last) / 1000)) % END; go(T); } last = n; requestAnimationFrame(tick); };
  box.seek = t => { T = t; go(t); }; fit(); if (calm) T = 8.9; go(T); new ResizeObserver(() => { fit(); go(T); }).observe(svg);
  btn.forEach((q, i) => q.addEventListener('click', () => { T = ST[i] + (calm ? 3.2 : .05); go(T); }));
  if (!calm) new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!e.isIntersecting) on = false; }, { threshold: .2 }).observe(box);
})();
