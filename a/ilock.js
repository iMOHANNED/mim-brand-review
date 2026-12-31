// Only the clips on screen play, and a clip is fetched just before it is needed. With reduced motion they wait for a tap.
(() => { const clips = [...document.querySelectorAll('.case video')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, seen = new Set(), run = v => { v.muted = true; if (v.paused) v.play().catch(() => {}); };
  if (calm) { clips.forEach(v => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }); return; }
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; near.unobserve(e.target); } }), { rootMargin: '900px 0px' });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.add(e.target); run(e.target); } else { seen.delete(e.target); e.target.pause(); } }), { rootMargin: '120px 0px' });
  clips.forEach(v => { near.observe(v); io.observe(v); }); const go = () => { if (!document.hidden) seen.forEach(run); }; document.addEventListener('visibilitychange', go); setInterval(go, 3000); })();
