{
  const root = document.documentElement, all = (s, r = document) => [...r.querySelectorAll(s)], one = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, system = matchMedia('(prefers-color-scheme:dark)'), ink = one('.name svg'), pen = 2600;
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches, words = { ar: ['داكن', 'فاتح'], en: ['Dark', 'Light'] }, mode = one('.mode');
  const label = () => mode.textContent = words[root.lang][+dark()];
  mode.addEventListener('click', () => { root.dataset.theme = dark() ? 'light' : 'dark'; root.style.setProperty('color-scheme', root.dataset.theme, 'important'); try { localStorage.setItem('mode', root.dataset.theme); } catch {} });
  new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] }); system.addEventListener('change', label); label();

  const speak = to => {
    root.lang = to; root.dir = to === 'ar' ? 'rtl' : 'ltr';
    all('[data-ar]').forEach(n => n.textContent = n.dataset[to]); all('img').forEach(n => n.alt = to === 'ar' ? n.dataset.altAr : n.dataset.altEn);
    const l = one('.lang'); l.lang = to === 'en' ? 'ar' : 'en'; l.textContent = to === 'en' ? 'ع' : 'EN'; l.ariaLabel = to === 'en' ? 'العربية' : 'English';
  };
  let kept; try { kept = localStorage.getItem('lang'); } catch {} speak(kept || (/^ar/i.test(navigator.language) ? 'ar' : 'en'));
  one('.lang').addEventListener('click', e => { speak(e.target.lang); try { localStorage.setItem('lang', root.lang); } catch {} });

  const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); seen.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  all('.fade').forEach(n => seen.observe(n));

  // Writes one lettering. A steady line that starts softly and settles; the ink fades up and the dots come last.
  const runs = new WeakMap();
  function write(svg, wait, pen) {
    const id = (runs.get(svg) || 0) + 1, face = svg.querySelector('.ink'), strokes = all('mask path', svg), total = strokes.reduce((t, s) => t + +s.dataset.l, 0); let sum = 0;
    runs.set(svg, id);
    const ease = p => p < .5 ? Math.sqrt(p / 2) * .5 + p * .5 : 1 - (Math.sqrt((1 - p) / 2) * .5 + (1 - p) * .5);
    face.setAttribute('mask', `url(#${svg.querySelector('mask').id})`);
    const jobs = strokes.flatMap(s => {
      const from = wait + ease(sum / total) * pen; sum += +s.dataset.l; const to = wait + ease(sum / total) * pen, dot = s.classList.contains('dot');
      s.getAnimations().forEach(a => a.cancel());
      const fade = s.animate([{ strokeOpacity: 0 }, { strokeOpacity: 1 }], { delay: dot ? wait + pen + 200 : from, duration: dot ? 600 : 90, easing: 'ease-out', fill: 'both' });
      if (dot) { s.setAttribute('stroke-linecap', 'round'); return [fade]; }
      s.setAttribute('stroke-dasharray', '1 1');
      return [fade, s.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { delay: from, duration: Math.max(to - from, 30), fill: 'both' })];
    });
    Promise.all(jobs.map(j => j.finished)).then(() => { if (id === runs.get(svg)) face.removeAttribute('mask'); }).catch(() => {});
  }
  if (ink) one('.name').addEventListener('click', () => { if (!calm) write(ink, 0, pen); });
  if (ink && !calm) {
    all('i').forEach(l => { const v = l.className === 'v', n = +l.style.getPropertyValue('--n');
      l.animate([{ transform: v ? 'scaleY(0)' : 'scaleX(0)' }, { transform: 'none' }], { duration: 800, delay: n * 20, easing: 'cubic-bezier(.6,0,.1,1)', fill: 'backwards' }); });
    all('.late').forEach((n, k) => n.animate([{ opacity: 0 }, { opacity: 1 }], { delay: scrollY > 100 ? 0 : 700 + pen + k * 250, duration: 1100, easing: 'ease', fill: 'backwards' }));
    write(ink, 700, pen);
  }

  // The wall never ends: the wording is written first, then three lanes of work drift at their own pace. The copy that closes each loop is hidden from readers.
  const reel = one('.reel');
  if (reel) {
    const hold = one('.hold'), narrow = matchMedia('(max-width:760px)'), items = all('.lane', reel).map(l => [...l.children]); let lanes = [], still = false, last = 0, pace = 0;
    const lay = () => {
      const set = narrow.matches ? [items[0].concat(items[2].filter((_, k) => k % 2)), items[1].concat(items[2].filter((_, k) => !(k % 2)))] : items;
      reel.replaceChildren(); reel.style.setProperty('--lanes', set.length);
      lanes = set.map((list, k) => {
        const ul = document.createElement('ul'); ul.className = 'lane'; ul.append(...list);
        if (!calm) list.forEach(li => { const c = li.cloneNode(true); c.ariaHidden = 'true'; c.querySelectorAll('a').forEach(a => a.tabIndex = -1); ul.append(c); });
        reel.append(ul); return { ul, y: lanes[k]?.y ?? .12 * k, v: [26, -19, 32][k] };
      });
    };
    lay(); narrow.addEventListener('change', lay);
    if (calm) reel.classList.add('on');
    else {
      const words = () => all('.say').find(s => s.getAttribute('lang') === root.lang); let shown = false;
      words().classList.add('on'); write(words(), 150, 2000);
      setTimeout(() => { shown = true; reel.classList.add('on'); all('.say').forEach(s => s.classList.remove('on')); }, 3300);
      const step = now => {
        const dt = Math.min(now - last, 60) / 1000; last = now; pace += ((shown && !still ? 1 : 0) - pace) * Math.min(1, dt * 2.2);
        for (const l of lanes) { const h = l.ul.offsetHeight / 2; if (h) { l.y = (((l.y * h + l.v * pace * dt) / h) % 1 + 1) % 1; l.ul.style.transform = `translate3d(0,${(-l.y * h).toFixed(2)}px,0)`; } }
        requestAnimationFrame(step);
      };
      const names = () => hold.textContent = root.lang === 'ar' ? (still ? 'تشغيل' : 'إيقاف') : (still ? 'Play' : 'Pause');
      hold.hidden = false; names(); hold.addEventListener('click', () => { still = !still; names(); }); new MutationObserver(names).observe(root, { attributes: true, attributeFilter: ['lang'] });
      requestAnimationFrame(now => { last = now; step(now); });
    }
  }

  all('form').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault(); const note = form.querySelector('.note'), say = k => note.textContent = note.dataset[k + (root.lang === 'ar' ? 'Ar' : 'En')], bad = [...form.elements].filter(f => f.willValidate && !f.checkValidity());
    for (const f of form.elements) f.removeAttribute('aria-invalid');
    if (bad.length) { bad.forEach(f => f.setAttribute('aria-invalid', 'true')); bad[0].focus(); return say('check'); }
    try {
      const reply = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang: root.lang }) });
      if (!reply.ok) throw 0; form.reset(); say('sent'); window.__tell?.('Message sent');
    } catch { say('failed'); }
  }));
}
// Only the clips on screen play.
(() => { const clips = document.querySelectorAll('.lane video'); if (!clips.length) return; const seen = new Set(), run = v => { v.muted = true; if (v.paused) v.play().catch(() => {}); };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.add(e.target); run(e.target); } else { seen.delete(e.target); e.target.pause(); } }), { rootMargin: '200px 0px' });
  clips.forEach(v => io.observe(v)); const go = () => seen.forEach(run); addEventListener('load', go); document.addEventListener('visibilitychange', go); setInterval(go, 3000); })();
// Full-page menu: two lines open it, the same two lines close it.
(() => { const d = document.querySelector('.menu'), open = document.querySelector('header .burger'), shut = d.querySelector('.shut'), root = document.documentElement;
  const close = () => { if (!d.open) return; d.classList.remove('on'); setTimeout(() => d.close(), matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 320); };
  open.addEventListener('click', () => { d.showModal(); d.focus(); requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on'))); });
  shut.addEventListener('click', close); d.addEventListener('cancel', e => { e.preventDefault(); close(); });
  d.querySelectorAll('a[aria-current]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); close(); }));
  const name = () => document.querySelectorAll('.burger').forEach(b => b.ariaLabel = b.dataset['label' + (root.lang === 'ar' ? 'Ar' : 'En')]); name(); new MutationObserver(name).observe(root, { attributes: true, attributeFilter: ['lang'] }); })();
// Counting: which page, what is pressed and where, how far down, how long. No cookies, nothing stored on the device, nothing typed is read. The owner's own visits are left out.
(() => { if (location.hostname !== 'imohanned.com') return; const root = document.documentElement, p = location.pathname, now = () => Math.round(performance.now() - open); let open = 0, id = '', list = [], far = 0, look = [], from = null;
  const send = () => { if (!list.length) return; const body = JSON.stringify({ p, g: root.lang, i: id, n: now(), w: innerWidth, h: innerHeight, e: list.splice(0, 25) }); try { navigator.sendBeacon('/api/hit', new Blob([body], { type: 'text/plain' })); } catch {} };
  const add = o => { list.push({ t: now(), ...o }); if (list.length > 20) send(); };
  const begin = first => { open = first ? 0 : performance.now(); id = Math.random().toString(36).slice(2, 10).padEnd(8, '0'); list = []; far = 0; look = Array(20).fill(0); from = document.hidden ? null : performance.now();
    let r = ''; try { r = first && document.referrer && new URL(document.referrer).hostname; } catch {} if (r === location.hostname) r = ''; const q = new URLSearchParams(location.search), via = first && q.get('utm_source');
    list.push({ t: 0, k: 'view', r: via || r || null, c: first && [q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ') || null }); send(); };
  const tell = (l, at) => l && add({ k: 'click', l, ...at }); window.__tell = l => { tell(l); send(); };
  const name = n => { if (n.matches('a')) { const u = new URL(n.href); return u.protocol === 'mailto:' ? 'Email address' : u.origin === location.origin ? 'Go to ' + (u.pathname === '/' ? 'home' : u.pathname.slice(1)) : (n.dataset.en || u.hostname.replace('www.', '')); }
    if (n.matches('.name')) return 'Play the name'; if (n.matches('.lane li')) { const m = n.querySelector('[src]'); return 'Work: ' + (/r-([a-z0-9]+)/.exec(m?.currentSrc || m?.src || '')?.[1] || 'piece'); }
    if (n.dataset.open) return 'Lab: open ' + n.dataset.open; if (n.dataset.do) return n.dataset.do === 'new' ? 'Lab: new design' : n.dataset.do === 'css' ? 'Lab: copy CSS' : 'Lab: download ' + (n.dataset.do === 'story' ? 'story' : n.dataset.do.toUpperCase());
    return n.matches('.burger:not(.shut)') ? 'Open menu' : n.matches('.shut') ? 'Close menu' : n.matches('.mode') ? 'Light or dark' : n.matches('.lang') ? 'Change language' : n.matches('.hold') ? 'Pause or play' : null; };
  document.addEventListener('click', e => { const n = e.target.closest?.('a,button,.lane li,.name'), l = n && name(n), at = e.clientX || e.clientY ? { x: Math.round(e.pageX / root.scrollWidth * 1000), y: Math.round(e.pageY / root.scrollHeight * 1000) } : {}; if (l) tell(l, at); else if ('x' in at && !e.target.closest?.('dialog')) add({ k: 'tap', ...at }); }, true);
  addEventListener('scroll', () => { const room = root.scrollHeight - innerHeight; if (room < 80) return; const d = scrollY / room * 100; for (const m of [10, 25, 50, 75, 98]) if (d >= m && far < m) { far = m; add({ k: 'scroll', s: m === 98 ? 100 : m }); } }, { passive: true });
  setInterval(() => { if (from === null) return; const H = root.scrollHeight, a = Math.floor(scrollY / H * 20), b = Math.min(19, Math.floor((scrollY + innerHeight - 1) / H * 20)); for (let i = Math.max(0, a); i <= b; i++) look[i] += .5; }, 500);
  setInterval(send, 8000);
  const leave = () => { if (from === null) return; const s = (performance.now() - from) / 1000; from = null; if (s >= 1) { add({ k: 'time', s }); if (look.some(Boolean)) add({ k: 'look', l: look.map(Math.round).join() }); look.fill(0); } send(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else from ??= performance.now(); }); addEventListener('pagehide', leave); addEventListener('pageshow', e => { if (e.persisted) begin(false); }); begin(true); })();
