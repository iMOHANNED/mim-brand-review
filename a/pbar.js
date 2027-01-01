(() => {
  // Like, share and the language of the project header. data-k names the project; data-go is the page's own language button.
  const b = document.querySelector('.pb'); if (!b) return; const r = document.documentElement, $ = s => b.querySelector(s), L = $('.lk'), S = $('.sh'), W = $('.wk'), G = $('.lg'), key = 'like-' + b.dataset.k;
  const T = { en: ['Like', 'Liked', 'Share', 'Link copied', 'Work', 'عربي'], ar: ['أعجبني', 'تم الإعجاب', 'مشاركة', 'تم نسخ الرابط', 'أعمال', 'EN'] }; let on = false; try { on = localStorage.getItem(key) === '1'; } catch {}
  const t = () => T[r.lang === 'ar' ? 'ar' : 'en'], set = (e, v) => { if (e.textContent !== v) e.textContent = v; };
  const draw = () => { const w = t(); L.ariaPressed = String(on); set(L.lastElementChild, w[+on]); set(S.lastElementChild, w[S.classList.contains('done') ? 3 : 2]); set(W, w[4]); set(G, w[5]); G.lang = r.lang === 'ar' ? 'en' : 'ar'; };
  draw(); new MutationObserver(draw).observe(r, { attributes: true, attributeFilter: ['lang'] });
  L.onclick = () => { on = !on; try { localStorage.setItem(key, on ? '1' : '0'); } catch {} draw(); if (on) { L.firstElementChild.animate([{ scale: 1 }, { scale: 1.45 }, { scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,0,.1,1)' }); window.__tell?.('Like: ' + b.dataset.n); } };
  S.onclick = async () => { const d = { title: document.title, url: location.origin + location.pathname }; window.__tell?.('Share: ' + b.dataset.n); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share(d); } catch {} return; } try { await navigator.clipboard.writeText(d.url); } catch { return; } S.classList.add('done'); draw(); setTimeout(() => { S.classList.remove('done'); draw(); }, 2200); };
  // The light switch of a page joins the capsule. The header steps aside on the way down and returns on the way up.
  const sun = document.querySelector('.sun'); if (sun && b.dataset.k === 'ilock') G.before(sun);
  let y = scrollY; addEventListener('scroll', () => { const n = scrollY, d = n - y; if (Math.abs(d) < 8) return; b.classList.toggle('up', d > 0 && n > 160); y = n; }, { passive: true });
  if (b.dataset.go) G.onclick = () => document.querySelector(b.dataset.go).click();
})();
