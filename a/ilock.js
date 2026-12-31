(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // Dot letters, the same 5 by 7 points as the product
  const G = {0:'01110 10001 10001 10001 10001 10001 01110',1:'00100 01100 00100 00100 00100 00100 01110',2:'01110 10001 00001 00110 01000 10000 11111',3:'01110 10001 00001 00110 00001 10001 01110',4:'00010 00110 01010 10010 11111 00010 00010',5:'11111 10000 11110 00001 00001 10001 01110',6:'01110 10000 10000 11110 10001 10001 01110',7:'11111 00001 00010 00100 00100 01000 01000',8:'01110 10001 10001 01110 10001 10001 01110',9:'01110 10001 10001 01111 00001 00001 01110',':':'0 0 1 0 1 0 0',' ':'00 00 00 00 00 00 00','%':'11001 11001 00010 00100 01000 10011 10011',A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',C:'01110 10001 10000 10000 10000 10001 01110',D:'11110 10001 10001 10001 10001 10001 11110',E:'11111 10000 10000 11110 10000 10000 11111',F:'11111 10000 10000 11110 10000 10000 10000',G:'01110 10001 10000 10111 10001 10001 01110',H:'10001 10001 10001 11111 10001 10001 10001',I:'111 010 010 010 010 010 111',J:'00111 00010 00010 00010 00010 10010 01100',K:'10001 10010 10100 11000 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10101 10011 10001 10001',O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',Q:'01110 10001 10001 10001 10101 10010 01101',R:'11110 10001 10001 11110 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 10001 01010 00100',W:'10001 10001 10001 10101 10101 11011 10001',X:'10001 10001 01010 00100 01010 10001 10001',Y:'10001 10001 01010 00100 00100 00100 00100',Z:'11111 00001 00010 00100 01000 10000 11111'};
  const row = (t, y, s) => { let x = 0, o = ''; for (const ch of t) { const r = (G[ch] || G[' ']).split(' '); r.forEach((l, j) => [...l].forEach((b, i) => { if (+b) o += `<circle cx="${((x + i + .5) * s).toFixed(2)}" cy="${(y + (j + .5) * s).toFixed(2)}" r="${(.43 * s).toFixed(2)}"/>`; })); x += r[0].length + 1; } return [o, (x - 1) * s]; };
  const say = (t, s1 = 1, s2 = 1.25) => { const [a, b] = t.split('|'), p = row(a, 0, b ? s1 : s2); if (!b) return [p[0], p[1], 7 * s2]; const q = row(b, 10 * s1, s2); return [p[0] + q[0], Math.max(p[1], q[1]), 10 * s1 + 7 * s2]; };
  const dm = (n, t) => { const [o, w, h] = say(t); n.innerHTML = o; n.setAttribute('viewBox', `0 0 ${Math.max(w, 44)} ${h}`); n.setAttribute('preserveAspectRatio', 'xMidYMid'); };
  $$('.dm').forEach(n => dm(n, n.dataset.t));
  $$('.dmk').forEach(n => { const [o, w] = row(n.dataset.t, 0, 4.4); n.innerHTML = o; n.setAttribute('transform', `translate(${92 - w / 2} 80)`); });

  // Clips play only on screen, and load just before
  const clips = $$('.case video.n'), seen = new Set(), run = v => { v.muted = true; if (v.paused) v.play().catch(() => {}); };
  if (calm) clips.forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; seen.add(e.target); run(e.target); } else { seen.delete(e.target); e.target.pause(); } }), { rootMargin: '200px' });
    clips.forEach(v => io.observe(v)); document.addEventListener('visibilitychange', () => document.hidden || seen.forEach(run)); }

  // The gallery passes slowly. It can be dragged
  $$('.pass').forEach(pass => { const dir = +pass.dataset.dir || -1, track = $('.track', pass), cells = $$('.c', track), half_ = 0; let half = 0, x = 0, vel = 0, on = false, down = null, moved = 0, last = 0;
  cells.forEach(c => { const d = c.cloneNode(true); d.ariaHidden = 'true'; track.append(d); });
  const size = () => { const k = track.children; half = k[cells.length].offsetLeft - k[0].offsetLeft; }; new ResizeObserver(size).observe(track); size();
  const step = t => { if (!on) return; const dt = Math.min(50, t - last); last = t; if (!down) { vel *= Math.pow(.94, dt / 16); x += vel * dt + (calm || pass.matches(':hover:not(.touch)') ? 0 : dir * .028 * dt); } if (half) { x = ((x % half) - half) % half; track.style.transform = `translate3d(${x}px,0,0)`; } requestAnimationFrame(step); };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(step); } }).observe(pass);
  pass.addEventListener('pointerdown', e => { if (e.button) return; pass.classList.toggle('touch', e.pointerType === 'touch'); down = { x: e.clientX, o: x, t: e.timeStamp, l: e.clientX }; moved = 0; vel = 0; });
  addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - down.x; moved = Math.max(moved, Math.abs(d)); if (moved > 5) { pass.classList.add('drag'); x = down.o + d; vel = (e.clientX - down.l) / Math.max(1, e.timeStamp - down.t); down.l = e.clientX; down.t = e.timeStamp; } });
  const up = () => { down = null; pass.classList.remove('drag'); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); });

  // Night and day. The key goes over in the dark, it lands, and the page has the other light
  const root = document.documentElement, sun = $('.sun'), k = $('.k', sun), pg = $('.pg', k), icons = { locked: $('.keys [data-k=locked] .pg').innerHTML, open: $('.keys [data-k=open] .pg').innerHTML }, twin = $$('.pr>.d');
  const load = n => n.tagName === 'VIDEO' ? (n.src ||= n.dataset.src, n.preload = 'auto', new Promise(r => n.readyState > 2 ? r() : n.addEventListener('canplay', r, { once: true }))) : (n.src ||= n.dataset.src, n.decode().catch(() => {}));
  const near = n => { const b = n.parentElement.getBoundingClientRect(); return b.bottom > -300 && b.top < innerHeight + 300 && b.right > -200 && b.left < innerWidth + 200; };
  const pair = () => { const a = $('.hero video.n'), b = $('.hero video.d'); if (b && b.src && !calm) { b.currentTime = a.currentTime; run(b); } };
  let turn = 0; const set = (day, first) => { const id = ++turn; try { localStorage.setItem('ilock', day ? 'day' : 'night'); } catch {} sun.ariaChecked = String(day); k.classList.add('dark'); k.style.setProperty('--x', day ? '233px' : '97px'); pg.style.transform = day ? '' : 'translateX(146px)';
    const show = () => { if (id !== turn) return; root.classList.toggle('day', day); k.dataset.k = day ? 'open' : 'locked'; pg.innerHTML = icons[k.dataset.k]; k.classList.remove('dark'); };
    if (!day) return void setTimeout(show, first || calm ? 0 : 380);
    const now = twin.filter(near), rest = twin.filter(n => !now.includes(n)), mark = n => load(n).then(() => { n.classList.add('in'); if (n.tagName === 'VIDEO') pair(); });
    Promise.all([Promise.race([Promise.all(now.map(mark)), new Promise(r => setTimeout(r, 1500))]), new Promise(r => setTimeout(r, first || calm ? 0 : 380))]).then(() => { show(); rest.forEach(n => n.tagName === 'IMG' ? eye.observe(n.parentElement) : mark(n)); }); };
  const eye = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const n = $('.d', e.target); eye.unobserve(e.target); load(n).then(() => n.classList.add('in')); }), { rootMargin: '900px 1200px' });
  sun.addEventListener('click', () => set(!root.classList.contains('day'))); set(root.classList.contains('day'), true); setInterval(() => { const a = $('.hero video.n'), b = $('.hero video.d'); if (root.classList.contains('day') && b && b.src && Math.abs(a.currentTime - b.currentTime) > .12 && seen.has(a)) b.currentTime = a.currentTime; }, 2000);
  new MutationObserver(() => sun.ariaLabel = sun.dataset[root.lang === 'ar' ? 'labelAr' : 'labelEn']).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
