(() => {
  // The large email in the footer: pointed at, touched or focused, its letters become windows and his works pass inside them one by one, then it returns to plain ink.
  const a = document.querySelector('footer .mailto'); if (!a || !CSS.supports('background-clip:text') && !CSS.supports('-webkit-background-clip:text') || matchMedia('(forced-colors:active)').matches) return;
  const SRC = '/a/mail.webp?v=7e630e48', TW = 1120, TH = 176, N = 6, STEP = 2300, still = matchMedia('(prefers-reduced-motion:reduce)'), on = new Set(), img = new Image(); let run = null, end = 0, tap = 0, ready = null;
  const load = () => ready ??= (img.src = SRC, img.decode());
  new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting) && !navigator.connection?.saveData) { o.disconnect(); load().catch(() => {}); } }, { rootMargin: '400px' }).observe(a);
  const s = a.style, clear = () => { run?.cancel(); run = null; for (const p of ['background', '-webkit-background-clip', 'background-clip', 'color', 'transition', 'outline-color']) s.removeProperty(p); };
  const play = async () => {
    try { await load(); } catch { return; } if (!on.size) return; clearTimeout(end);
    if (!run) {
      const ink = getComputedStyle(a).color, w = a.clientWidth, h = a.clientHeight, k = Math.max(w / TW, h / TH), t = TW * k, y = (h - TH * k) / 2, pos = x => ({ backgroundPosition: `0 0, ${x}px ${y}px` });
      s.background = `linear-gradient(light-dark(rgb(0 0 0/.16),rgb(255 255 255/.2)) 0 0) 0 0/100% 100% no-repeat, url("${SRC}") 0 ${y}px/${t * (N + 1)}px auto no-repeat`; s.setProperty('-webkit-background-clip', 'text'); s.setProperty('background-clip', 'text'); s.outlineColor = ink;
      const f = [], rtl = document.documentElement.dir === 'rtl', side = (t - w) / 2, drift = Math.min(side + t * .03, t * .05);
      for (let i = 0; i < N; i++) { f.push({ ...pos(-i * t - side), offset: i / N, easing: 'linear' }, { ...pos(-i * t - side - drift), offset: (i + .66) / N, easing: 'cubic-bezier(.6,0,.2,1)' }); } f.push({ ...pos(-N * t - side), offset: 1 });
      run = a.animate(f, { duration: N * STEP, iterations: Infinity, direction: rtl ? 'reverse' : 'normal' }); run.currentTime = rtl ? STEP * .34 : 0;   // both ways start on a picture at rest

      if (still.matches) run.pause(); else { s.transition = 'color .5s'; a.offsetWidth; }
    }
    s.color = 'transparent';
  };
  const go = k => { on.add(k); play(); }, rest = k => { on.delete(k); if (on.size) return; s.removeProperty('color'); clearTimeout(end); end = setTimeout(clear, still.matches ? 0 : 520); };
  a.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') go('point'); }); a.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') rest('point'); });
  a.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { go('touch'); clearTimeout(tap); tap = setTimeout(rest, 3 * STEP, 'touch'); } });
  a.addEventListener('focus', () => { if (a.matches(':focus-visible')) go('focus'); }); a.addEventListener('blur', () => rest('focus')); addEventListener('resize', () => { if (run) { clear(); if (on.size) play(); } });
})();
