{
/* Gocce d'acqua sulla foto del PPF: passando il dito o il mouse
   l'acqua si posa a gocce e scivola via, come su una pellicola idrofobica. */
const hero = document.querySelector('.phero.wet') || document.querySelector('.phero');
const cv = document.getElementById('rain');
if (hero && cv && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, drops = [], last = 0, touched = false;
  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size(); addEventListener('resize', size);

  const add = (x, y, r) => { if (drops.length < 260) drops.push({ x, y, r, vy: 0, a: 0, life: 1, t: 0 }) };
  const spray = (x, y, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = Math.random() * 26; add(x + Math.cos(a) * d * 1.4, y + Math.sin(a) * d * 1.4, 2.6 + Math.random() ** 2 * 10) } };

  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] };
  hero.addEventListener('pointermove', e => {
    const now = performance.now(); if (now - last < 28) return; last = now; touched = true;
    const [x, y] = pos(e); spray(x, y, e.pointerType === 'touch' ? 3 : 2);
  }, { passive: true });
  hero.addEventListener('pointerdown', e => { touched = true; const [x, y] = pos(e); spray(x, y, 10) }, { passive: true });

  const drawDrop = d => {
    const { x, y, r } = d, al = Math.min(1, d.a) * d.life;
    if (al <= 0) return;
    ctx.globalAlpha = al;
    // ombra
    ctx.beginPath(); ctx.ellipse(x + r * .25, y + r * .35, r, r * 1.05, 0, 0, 6.283); ctx.fillStyle = 'rgba(0,0,0,.34)'; ctx.fill();
    // corpo della goccia (lente)
    const g = ctx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.55, 'rgba(255,255,255,.06)'); g.addColorStop(.85, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(255,255,255,.55)');
    ctx.beginPath(); ctx.ellipse(x, y, r, r * (d.vy > .3 ? 1.18 : 1), 0, 0, 6.283); ctx.fillStyle = g; ctx.fill();
    // riflesso
    ctx.beginPath(); ctx.ellipse(x - r * .35, y - r * .4, r * .28, r * .18, -.6, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * .38, y + r * .45, r * .12, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
    ctx.globalAlpha = 1;
  };

  let prev = performance.now(), ambient = 0;
  const tick = now => {
    const dt = Math.min(40, now - prev) / 16.7; prev = now;
    ctx.clearRect(0, 0, W, H);
    // pioggerella leggera finché nessuno tocca, poi molto più rada
    ambient += dt;
    if (ambient > (touched ? 26 : 7)) { ambient = 0; add(Math.random() * W, Math.random() * H * .8, 2.2 + Math.random() ** 2 * 8) }
    // fusione delle gocce vicine
    for (let i = 0; i < drops.length; i++) {
      const a = drops[i]; if (a.dead) continue;
      for (let j = i + 1; j < drops.length; j++) {
        const b = drops[j]; if (b.dead) continue;
        const dx = a.x - b.x, dy = a.y - b.y, rr = a.r + b.r;
        if (dx * dx + dy * dy < rr * rr * .5) {
          const big = a.r >= b.r ? a : b, sm = big === a ? b : a;
          big.r = Math.min(22, Math.sqrt(big.r * big.r + sm.r * sm.r)); sm.dead = true;
        }
      }
    }
    drops = drops.filter(d => !d.dead && d.life > 0 && d.y - d.r < H + 10);
    for (const d of drops) {
      d.t += dt; d.a += .12 * dt;
      if (d.r > 7.5) {
        d.vy = Math.min(9, d.vy + .018 * d.r * dt);
        d.y += d.vy * dt; d.x += Math.sin(d.t * .12 + d.r) * .25 * dt;
        if (Math.random() < .05 * d.vy * dt && d.r > 3) { add(d.x + (Math.random() - .5) * 2, d.y - d.r * 1.2, 1 + Math.random() * 1.4); d.r -= .12 }
      } else if (d.t > 160) d.life -= .006 * dt;
      drawDrop(d);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // qualche goccia subito, per far capire l'effetto
  setTimeout(() => { for (let i = 0; i < 24; i++) add(Math.random() * W, Math.random() * H * .75, 2.4 + Math.random() ** 2 * 9) }, 900);
}
}

/* ---------- PPF al microscopio ---------- */
{
const sec = document.getElementById('micro');
if (sec) {
  const lys = [...sec.querySelectorAll('.ly')], lis = [...sec.querySelectorAll('.layers li')];
  const order = { 3: 0, 2: 1, 1: 2, 0: 3 }; // posizione dal basso
  let rq = 0;
  const run = () => {
    rq = 0;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / span));
    const ex = Math.min(1, p / .55);              // apertura degli strati
    const e = ex < .5 ? 2 * ex * ex : 1 - (-2 * ex + 2) ** 2 / 2;
    const gap = 6 + e * (innerWidth < 900 ? 46 : 78);
    lys.forEach(l => { const i = +l.dataset.i; l.style.setProperty('--z', (order[i] * gap).toFixed(1)) });
    const act = p < .12 ? -1 : Math.min(3, Math.floor((p - .12) / .2));
    lis.forEach((li, k) => { li.classList.toggle('on', k <= act); li.classList.toggle('cur', k === Math.max(0, act)) });
    lys.forEach(l => l.classList.toggle('on', +l.dataset.i === act));
  };
  addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(run) }, { passive: true });
  addEventListener('resize', run); run();
}
}
