{
const WA = '';
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hx = (c, w, p) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.substr(i, 2), 16) * (1 - p / 100) + parseInt(w.substr(i, 2), 16) * p / 100).toString(16).padStart(2, '0')).join('');
const lum = c => { const v = [1, 3, 5].map(i => { const x = parseInt(c.substr(i, 2), 16) / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4 }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2] };
const AC = getComputedStyle(root).getPropertyValue('--red').trim() || '#be0e1f';
const ACD = /^#[0-9a-f]{6}$/i.test(AC) ? hx(AC, '#000000', 45) : '#6d0710';
/* il sito prende il colore del campione scelto */
const chip = document.createElement('div'); chip.className = 'acc'; chip.hidden = true;
chip.innerHTML = '<i></i><span></span><button type="button">Ripristina</button>';
document.body.appendChild(chip);
const showChip = a => { chip.hidden = !a; if (a) { chip.querySelector('i').style.background = a.c; chip.querySelector('span').textContent = 'Il sito è ' + a.n.toLowerCase() } };
window.wSetAccent = (c, n) => {
  if (!/^#[0-9a-f]{6}$/i.test(c)) return;
  let b = c; const L = lum(b);
  if (L < .03) b = hx(b, '#ffffff', 38); else if (L < .07) b = hx(b, '#ffffff', 22);
  const acc = { c: b, c2: hx(b, '#ffffff', 14), t: lum(b) > .45 ? '#111111' : '#ffffff', n };
  try { localStorage.setItem('wacc', JSON.stringify(acc)) } catch (_) {}
  root.style.setProperty('--red', acc.c); root.style.setProperty('--red2', acc.c2); root.style.setProperty('--onr', acc.t);
  showChip(acc);
};
chip.querySelector('button').addEventListener('click', () => {
  try { localStorage.removeItem('wacc') } catch (_) {}
  ['--red', '--red2', '--onr'].forEach(v => root.style.removeProperty(v)); showChip(null);
});
try { const s = JSON.parse(localStorage.getItem('wacc') || 'null'); if (s) showChip(s) } catch (_) {}
const ss = {
  get(k) { try { return sessionStorage.getItem(k) } catch (_) { return null } },
  set(k, v) { try { sessionStorage.setItem(k, v) } catch (_) {} }
};

/* ---------- link senza destinazione: non fanno nulla ---------- */
document.addEventListener('click', e => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault() }, true);

/* ---------- header ---------- */
const top = $('.top');
let lastY = scrollY;
const onScroll = () => {
  if (!top) return;
  const y = scrollY;
  top.classList.toggle('solid', y > 40);
  if (!root.classList.contains('menu-open')) top.classList.toggle('hide', y > 160 && y > lastY + 2);
  if (y < lastY - 2 || y < 160) top.classList.remove('hide');
  lastY = y;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = $('.burger');
if (burger) burger.addEventListener('click', () => {
  const open = root.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open);
  $('.menu').setAttribute('aria-hidden', !open);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) burger.click() });

/* ---------- foto che compaiono morbide ---------- */
document.querySelectorAll('img:not(.mk):not(.svl-float)').forEach(im => {
  if (im.closest('.top,.menu,#peel,.brand,footer')) return;
  if (im.complete && im.naturalWidth) return;
  im.classList.add('fade');
  im.addEventListener('load', () => im.classList.add('ld'), { once: true });
  im.addEventListener('error', () => im.classList.add('ld'), { once: true });
});

/* ---------- titoli riga per riga ---------- */
document.querySelectorAll('h1.rv,h2.rv,.pn h2').forEach(h => {
  const parts = h.innerHTML.split(/<br\s*\/?>/i);
  h.innerHTML = parts.map(p => `<span class="ln"><span>${p}</span></span>`).join('');
  h.classList.add('lns', 'rv');
});

/* ---------- barra di avanzamento ---------- */
{
  const pr = document.querySelector('.prog');
  let rq = 0;
  const up = () => { rq = 0; const m = document.documentElement.scrollHeight - innerHeight; pr && pr.style.setProperty('--sp', m > 0 ? (scrollY / m).toFixed(4) : 0) };
  addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(up) }, { passive: true }); up();
}

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.rv,.mask').forEach(el => io.observe(el));

/* ---------- compare sliders ---------- */
$$('.cmp').forEach(c => {
  const r = $('input', c);
  r.addEventListener('input', () => c.style.setProperty('--p', r.value + '%'));
});

/* ---------- peel (pellicola) ---------- */
const peel = $('#peel');
const film = peel && $('.film', peel), flap = peel && $('.flap', peel), mk = peel && $('.mk', peel), shd = peel && $('.shd', peel), curl = peel && $('.curl', peel);
const half = (poly, f) => {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]) }
  }
  return out;
};
const css = p => p.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + p.map(q => q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px').join(',') + ')';
const draw = d => {
  const W = innerWidth, H = innerHeight, S = W + H;
  const R = [[0, 0], [W, 0], [W, H], [0, H]];
  const keep = half(R, p => p[0] + p[1] - d);
  let fl = half(R, p => d - p[0] - p[1]).map(p => { const m = .78 * (d - p[0] - p[1]); return [p[0] + m, p[1] + m] });
  fl = half(half(half(half(fl, p => p[0]), p => W - p[0]), p => p[1]), p => H - p[1]);
  const pf = d / S * 100;
  film.style.clipPath = css(keep);
  film.style.background = `linear-gradient(135deg,${ACD} ${pf}%,${AC} ${pf + 6}%)`;
  flap.style.clipPath = css(fl);
  shd.style.clipPath = css(fl.map(p => [p[0] + 14, p[1] + 14]));
  const band = 26, cu = half(half(R, p => p[0] + p[1] - d), p => d + band - p[0] - p[1]);
  curl.style.clipPath = css(cu);
  curl.style.background = `linear-gradient(135deg,#00000000 ${pf}%,#00000066 ${pf + 1.2}%,#00000000 ${pf + 3}%)`;
  flap.style.background = `linear-gradient(135deg,#ffffff ${pf}%,#dcd7d1 ${pf + (pf * .5)}%,#8f8983 ${Math.min(100, pf * 1.6)}%)`;
};
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const run = (from, to, ms, done) => {
  const t0 = performance.now();
  const step = now => {
    const t = Math.min(1, (now - t0) / ms), S = innerWidth + innerHeight;
    draw(S * (from + (to - from) * ease(t)));
    t < 1 ? requestAnimationFrame(step) : done && done();
  };
  requestAnimationFrame(step);
};
if (peel && root.classList.contains('peeling')) {
  const nav = ss.get('wp') === '1';
  ss.set('wp', ''); ss.set('wv', '1');
  draw(0);
  if (nav) {
    setTimeout(() => run(0, 1.02, 1050, () => root.classList.remove('peeling')), 80);
  } else {
    requestAnimationFrame(() => requestAnimationFrame(() => mk.classList.add('on')));
    setTimeout(() => mk.classList.add('off'), 950);
    setTimeout(() => run(0, 1.02, 1500, () => root.classList.remove('peeling')), 1100);
  }
}
addEventListener('pageshow', e => { if (e.persisted) root.classList.remove('covering', 'peeling') });
if (peel && !reduce) document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || u.protocol.indexOf('http') !== 0) return;
  if (u.pathname === location.pathname) return;
  if (!/(\.html|\/)$/.test(u.pathname)) return;
  e.preventDefault();
  root.classList.remove('menu-open');
  ss.set('wp', '1');
  mk.classList.remove('on', 'off');
  root.classList.add('covering');
  run(1.02, 0, 520, () => { location.href = a.href });
});

/* ---------- home: anteprima servizi che segue il cursore ---------- */
const svl = $('.svl'), fl = $('.svl-float');
if (svl && fl && matchMedia('(hover: hover) and (min-width: 1021px)').matches) {
  let x = 0, y = 0, cx = 0, cy = 0, on = false;
  svl.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY });
  $$('a', svl).forEach(a => a.addEventListener('mouseenter', () => { fl.src = a.dataset.img; fl.classList.add('on'); on = true }));
  svl.addEventListener('mouseleave', () => { fl.classList.remove('on'); on = false });
  const loop = () => { cx += (x - cx) * .14; cy += (y - cy) * .14; fl.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop) };
  loop();
}

/* ---------- configuratore (car wrapping) ---------- */
const cfg = $('#cfg');
if (cfg) {
  const colors = [['Nero', '#121315'], ['Grigio cemento', '#8b8e90'], ['Grigio antracite', '#3a3d41'], ['Bianco', '#e8e6e1'], ['Rosso', '#b3111b'], ['Verde acido', '#62cf3d'], ['Viola', '#5a2bb3'], ['Blu', '#1f4fbf'], ['Giallo', '#efbe2c'], ['Sabbia', '#c2ad8a']];
  const fins = ['Lucido', 'Satinato', 'Opaco'];
  const car = $('#car'), body = $('#bodyfill'), cn = $('#cname'), fn = $('#fname');
  let ci = 6, fi = 0;
  $('#sw').innerHTML = colors.map(([n, h], i) => `<button type="button" role="radio" aria-label="${n}" title="${n}" style="--c:${h}" data-i="${i}"></button>`).join('');
  $('#fin').innerHTML = fins.map((n, i) => `<button type="button" role="radio" data-i="${i}">${n}</button>`).join('');
  const paint = () => {
    body.setAttribute('fill', colors[ci][1]);
    car.dataset.f = fins[fi].toLowerCase();
    cn.textContent = colors[ci][0]; fn.textContent = fins[fi];
    $$('#sw button').forEach((b, i) => b.setAttribute('aria-checked', i === ci));
    $$('#fin button').forEach((b, i) => b.setAttribute('aria-checked', i === fi));
  };
  $('#sw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { ci = +b.dataset.i; paint() } });
  $('#fin').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { fi = +b.dataset.i; paint() } });
  paint();
}

/* ---------- galleria + lightbox ---------- */
const grid = $('#grid');
if (grid) {
  const items = [
    ['m2-viola.jpg', 'BMW M2', 'Viola lucido', 'auto', 'tall'],
    ['ferrari-ppf.jpg', 'Ferrari', 'Posa PPF a umido', 'ppf', 'tall'],
    ['yacht.jpg', 'Yacht', 'Fiancata in PPF lucido', 'nautica ppf', ''],
    ['rs3.jpg', 'Audi RS3', 'Verde opaco, in posa', 'auto', 'tall'],
    ['cucina-dopo.jpg', 'Cucina', 'Ante rivestite rosso e grigio', 'interni', 'tall'],
    ['i8.jpg', 'BMW i8', 'Nero satinato', 'auto', 'tall'],
    ['marmo.jpg', 'Tavolo in marmo', 'Metà protetta con PPF lucido', 'interni ppf', ''],
    ['range.jpg', 'Range Rover', 'Grigio opaco', 'auto', 'tall'],
    ['m2-door.jpg', 'BMW M2', 'PPF lucido', 'ppf', 'tall'],
    ['cucina-prima.jpg', 'Cucina', 'Prima del rivestimento', 'interni', 'tall']
  ];
  grid.innerHTML = items.map(([i, t, d, c], k) => `<button type="button" class="it rv" data-c="${c}" data-k="${k}"><img src="img/${i}" alt="${t}, ${d}" loading="lazy"><span><b>${t}</b>${d}</span></button>`).join('');
  $$('.rv', grid).forEach(el => io.observe(el));
  const fbar = $('#filters');
  const setF = f => {
    $$('button', fbar).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    $$('.it', grid).forEach(it => { it.hidden = f !== 'tutti' && !it.dataset.c.split(' ').includes(f) });
  };
  fbar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setF(b.dataset.f) });
  const start = location.hash.slice(1);
  setF($$('button', fbar).some(b => b.dataset.f === start) ? start : 'tutti');

  const lb = $('#lb'), li = $('#lbimg'), lc = $('#lbcap');
  let cur = 0;
  const vis = () => $$('.it', grid).filter(it => !it.hidden).map(it => +it.dataset.k);
  const show = k => { cur = k; const [i, t, d] = items[k]; li.src = 'img/' + i; li.alt = t + ', ' + d; lc.textContent = t + ' — ' + d };
  const move = s => { const v = vis(); const p = v.indexOf(cur); show(v[(p + s + v.length) % v.length]) };
  grid.addEventListener('click', e => { const b = e.target.closest('.it'); if (!b) return; show(+b.dataset.k); lb.showModal() });
  $('#lbprev').addEventListener('click', () => move(-1));
  $('#lbnext').addEventListener('click', () => move(1));
  $('#lbx').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close() });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) });
}

/* ---------- preventivo a passaggi ---------- */
const wiz = $('#wiz');
if (wiz) {
  const svc = {
    car: ['Car wrapping', ['Cambio colore totale', 'Tetto, specchi o dettagli', 'Dechroming', 'Non so ancora'], ['Lucido', 'Satinato', 'Opaco', 'Da decidere']],
    ppf: ['PPF', ['Frontale', 'Zone esposte', 'Vettura completa', 'Da valutare'], ['Lucido', 'Opaco', 'Da decidere']],
    nautica: ['Nautica', ['Protezione fiancate', 'Cambio colore', 'Dettagli e interni', 'Da valutare'], ['Lucido', 'Opaco', 'Da decidere']],
    interni: ['Interni e arredo', ['Cucina', 'Mobili e armadi', 'Tavoli e superfici', 'Negozio o ufficio'], ['Tinta unita', 'Effetto legno', 'Effetto pietra', 'Da decidere']],
    altro: ['Altro', ['Ne parliamo'], ['Da decidere']]
  };
  const st = { s: null, w: null, f: null };
  const steps = $$('.step', wiz);
  let n = 0;
  const opts = (el, arr, key) => {
    el.innerHTML = arr.map(v => `<button type="button" class="opt" aria-pressed="false" data-v="${v}">${v}</button>`).join('');
    el.onclick = e => { const b = e.target.closest('.opt'); if (!b) return; st[key] = b.dataset.v; $$('.opt', el).forEach(o => o.setAttribute('aria-pressed', o === b)); };
  };
  const go = (k, f) => {
    n = k;
    steps.forEach((s, i) => s.hidden = i !== n);
    $('#wbar').style.width = ((n + 1) / steps.length * 100) + '%';
    $('#wnum').textContent = `Passo ${n + 1} di ${steps.length}`;
    $('#wback').hidden = n === 0;
    $('#wnext').hidden = n === steps.length - 1;
    const h = $('h3', steps[n]); if (h && f) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) }
  };
  $('#svcs').innerHTML = Object.entries(svc).map(([k, [t]]) => `<button type="button" class="opt big" aria-pressed="false" data-k="${k}">${t}</button>`).join('');
  const pick = k => {
    st.s = k; st.w = st.f = null;
    $$('#svcs .opt').forEach(o => o.setAttribute('aria-pressed', o.dataset.k === k));
    opts($('#what'), svc[k][1], 'w'); opts($('#fins'), svc[k][2], 'f');
  };
  $('#svcs').addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) pick(b.dataset.k) });
  if (svc[location.hash.slice(1)]) pick(location.hash.slice(1));
  const err = $('#werr');
  const ok = () => {
    err.textContent = '';
    if (n === 0 && !st.s) return err.textContent = 'Scegli un servizio per continuare.', false;
    if (n === 1 && !$('#veh').value.trim()) return err.textContent = 'Scrivi il veicolo o la superficie.', false;
    if (n === 3 && !$('#nm').value.trim()) return err.textContent = 'Inserisci il tuo nome.', false;
    return true;
  };
  const summary = () => {
    const t = `Ciao Wrappiamo, sono ${$('#nm').value.trim()}.\n` +
      `Servizio: ${svc[st.s][0]}\n` +
      `Veicolo/superficie: ${$('#veh').value.trim()}\n` +
      `Intervento: ${st.w || '-'}\nFinitura: ${st.f || '-'}\n` +
      `Telefono: ${$('#tel').value.trim() || '-'}\n` +
      `Quando: ${$('#when').value}\n` +
      ($('#note').value.trim() ? `\n${$('#note').value.trim()}` : '');
    $('#sum').textContent = t;
    $('#wa').href = '#';
  };
  $('#wnext').addEventListener('click', () => { if (!ok()) return; if (n === steps.length - 2) summary(); go(n + 1, 1) });
  $('#wback').addEventListener('click', () => { err.textContent = ''; go(n - 1, 1) });
  $('#cp').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#sum').textContent); $('#cp').textContent = 'Copiato' }
    catch (_) { $('#cp').textContent = 'Copia non riuscita' }
  });
  go(0);
}
}

/* ---------- servizi (telefono): pallini ---------- */
{
const l = document.querySelector('.svl'), dots = document.querySelectorAll('.svl-dots i');
if (l && dots.length) l.addEventListener('scroll', () => {
  const a = l.querySelectorAll('a'); let best = 0, bd = 1e9;
  a.forEach((x, i) => { const d = Math.abs(x.getBoundingClientRect().left - l.getBoundingClientRect().left); if (d < bd) { bd = d; best = i } });
  dots.forEach((d, i) => d.classList.toggle('on', i === best));
}, { passive: true });
}

/* ---------- campionario 3D ---------- */
{
const tr = document.getElementById('swr');
if (tr) {
  const cards = [...tr.querySelectorAll('.sw')];
  let raf = 0;
  const flow = () => {
    raf = 0;
    const r = tr.getBoundingClientRect(), c = r.left + r.width / 2;
    cards.forEach(k => {
      const b = k.getBoundingClientRect(), d = (b.left + b.width / 2 - c) / b.width;
      const a = Math.max(-1, Math.min(1, d / 2.2));
      k.style.transform = `rotateY(${(-a * 58).toFixed(1)}deg) translateZ(${(-Math.abs(a) * 160).toFixed(0)}px) scale(${(1 - Math.abs(a) * .12).toFixed(3)})`;
      k.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
      k.style.setProperty('--sx', (d * -40).toFixed(1) + '%');
      k.style.filter = `brightness(${(1 - Math.min(.55, Math.abs(d) * .18)).toFixed(2)})`;
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(flow) };
  tr.addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  const center = i => { const k = cards[Math.max(0, Math.min(cards.length - 1, i))]; tr.scrollTo({ left: k.offsetLeft - (tr.clientWidth - k.offsetWidth) / 2, behavior: 'smooth' }) };
  const cur = () => { const r = tr.getBoundingClientRect(), c = r.left + r.width / 2; let bi = 0, bd = 1e9; cards.forEach((k, i) => { const b = k.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - c); if (d < bd) { bd = d; bi = i } }); return bi };
  document.getElementById('swn').addEventListener('click', () => center(cur() + 1));
  document.getElementById('swp').addEventListener('click', () => center(cur() - 1));
  tr.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const k = e.target.closest('.sw'); if (!k) return;
    const i = cards.indexOf(k);
    if (i !== cur()) { center(i); return }
    k.classList.toggle('flip');
    if (window.wSetAccent) { const c = k.style.getPropertyValue('--c').trim(), n = (k.querySelector('.lab b') || {}).textContent || ''; window.wSetAccent(c, n) }
  });
  tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); center(cur() + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); center(cur() - 1) } });
  // trascinamento col mouse (computer)
  let down = false, sx = 0, sl = 0, moved = false;
  tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; tr.style.scrollSnapType = 'none'; tr.style.cursor = 'grabbing' });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; tr.scrollLeft = sl - dx });
  addEventListener('pointerup', () => { if (!down) return; down = false; tr.style.cursor = ''; tr.style.scrollSnapType = ''; center(cur()) });
  tr.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false } }, true);
  requestAnimationFrame(() => { center(5); tr.scrollLeft = cards[5].offsetLeft - (tr.clientWidth - cards[5].offsetWidth) / 2; flow() });
}
}

/* ---------- servizi: pannelli che si sovrappongono ---------- */
{
const pns = [...document.querySelectorAll('.pn')];
if (pns.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let raf = 0;
  const upd = () => {
    raf = 0;
    const vh = innerHeight;
    pns.forEach((p, i) => {
      const t = p.getBoundingClientRect().top;
      p.style.setProperty('--p', Math.max(0, Math.min(1, 1 - t / vh)).toFixed(3));
      const n = pns[i + 1];
      const d = n ? Math.max(0, Math.min(1, 1 - n.getBoundingClientRect().top / vh)) * .65 : 0;
      p.style.setProperty('--d', d.toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd) }, { passive: true });
  addEventListener('resize', upd); upd();
}
}

/* ---------- "Cambia colore." che viene pellicolato ---------- */
{
const tgt = document.querySelector('.hero h1 .ln:first-child > span');
if (tgt) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cols = [['Viola lucido','#7a45e6'],['Verde acido opaco','#6ad63f'],['Grigio pista satinato','#a3a6a8'],['Rosso corsa lucido','#e0253a'],['Blu reale lucido','#3b78ee'],['Giallo lucido','#f2c534'],['Bianco ghiaccio','#f2ede6']];
  const mixHex = (c, w, p) => { const h = s => s.replace('#', ''), a = h(c), b = h(w); const v = i => parseInt(a.substr(i, 2), 16) * (1 - p / 100) + parseInt(b.substr(i, 2), 16) * (p / 100); return '#' + [0, 2, 4].map(i => Math.round(v(i)).toString(16).padStart(2, '0')).join('') };
  const grad = (c, n) => /opaco/.test(n) ? `linear-gradient(180deg,${c},${mixHex(c,'#000000',18)})`
    : /satinato/.test(n) ? `linear-gradient(180deg,${mixHex(c,'#ffffff',22)},${c} 55%,${mixHex(c,'#000000',25)})`
    : `linear-gradient(180deg,${mixHex(c,'#ffffff',45)} 0,${c} 42%,${mixHex(c,'#000000',38)} 100%)`;
  const txt = tgt.textContent;
  tgt.innerHTML = `<span class="wr"><span class="base">${txt}</span><span class="film" aria-hidden="true">${txt}</span><span class="edge" aria-hidden="true"></span></span>`;
  const wr = tgt.firstChild;
  const CF = { 'Verde acido opaco': [2.8, '#6ad63f', 1], 'Grigio pista satinato': [2.5, 'transparent', 1.05],
    'Rosso corsa lucido': [1.75, '#d3122a', 1.05], 'Blu reale lucido': [1.85, '#2c62e6', 1.05],
    'Giallo lucido': [4, '#ffcc00', .95], 'Bianco ghiaccio': [4.4, 'transparent', .76] };
  const car0 = document.getElementById('car0'), car1 = document.getElementById('car1');
  const paintCar = (el, n) => { if (!el) return; const f = CF[n]; if (!f) { el.style.opacity = 0; return }
    el.querySelector('img').style.filter = `brightness(.74) grayscale(1) brightness(${f[0]}) contrast(${f[2]})`;
    el.querySelector('i').style.background = f[1]; el.style.opacity = 1 };
  const carX = v => { if (car1) car1.style.clipPath = car1.style.webkitClipPath = `inset(0 ${(100 - v).toFixed(2)}% 0 0)` };
  const baseEl = wr.querySelector('.base'), filmEl = wr.querySelector('.film'), edgeEl = wr.querySelector('.edge');
  const setX = v => { filmEl.style.clipPath = filmEl.style.webkitClipPath = `inset(-12% ${(100 - v).toFixed(2)}% -12% 0)`; edgeEl.style.left = v.toFixed(2) + '%' };
  const fitW = () => {
    wr.style.width = '';
    const r = document.createRange(); r.selectNodeContents(wr.querySelector('.base'));
    const L = wr.getBoundingClientRect().left;
    const R = Math.max(...[...r.getClientRects()].map(x => x.right));
    if (R > L) wr.style.width = Math.ceil(R - L + 2) + 'px';
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitW);
  addEventListener('resize', fitW); fitW(); setX(0);
  const tag = document.createElement('p'); tag.className = 'swt'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<i></i><span>Pellicola: bianco ghiaccio</span>';
  tgt.closest('h1').after(tag);
  let k = 0;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  const sweep = () => {
    const [n, c] = cols[k % cols.length]; k++;
    filmEl.style.backgroundImage = grad(c, n);
    carX(0); if (CF[n]) paintCar(car1, n); else if (car1) { car1.style.opacity = 1; car1.querySelector('img').style.filter = 'brightness(.74) saturate(1.08)'; car1.querySelector('i').style.background = 'transparent' }
    const t0 = performance.now(), D = calm ? 1 : 1500;
    const step = now => {
      const t = Math.min(1, (now - t0) / D), e = ease(t);
      setX(e * 100); carX(e * 100);
      edgeEl.style.opacity = (t < .08 ? t / .08 : t > .9 ? (1 - t) / .1 : 1).toFixed(2);
      if (t < 1) return requestAnimationFrame(step);
      baseEl.style.backgroundImage = grad(c, n);
      paintCar(car0, n); carX(0); if (car1) car1.style.opacity = 0;
      setX(0); edgeEl.style.opacity = 0;
      baseEl.style.transform = 'translateZ(0)'; void baseEl.offsetWidth; baseEl.style.transform = '';
      setTimeout(sweep, 2600);
    };
    tag.querySelector('i').style.setProperty('--c', c);
    tag.querySelector('span').textContent = 'Pellicola: ' + n.toLowerCase();
    requestAnimationFrame(step);
  };
  const first = document.documentElement.classList.contains('peeling') ? 3200 : 1400;
  setTimeout(sweep, first);
}
}

/* ---------- firma verticale nel footer ---------- */
{
const g = document.querySelector('.giant'), f = document.querySelector('footer'), grid = document.querySelector('.fgrid');
if (g && f && grid) {
  const fit = () => {
    const first = grid.children[1] || grid;
    const top = first.getBoundingClientRect().top - f.getBoundingClientRect().top;
    const h = f.clientHeight - top - 20;
    g.style.fontSize = '100px';
    const len = g.getBoundingClientRect().height;
    g.style.fontSize = Math.max(40, Math.min(260, 100 * h / len)).toFixed(1) + 'px';
    g.style.bottom = '20px';
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
  addEventListener('resize', fit);
}
}

/* ---------- metodo: si accende un passo alla volta ---------- */
{
const lis = [...document.querySelectorAll('.steps li')];
if (lis.length) {
  let rq = 0;
  const run = () => {
    rq = 0;
    const line = innerHeight * .62, vert = matchMedia('(max-width: 900px)').matches;
    let prevF = 1;
    lis.forEach((li, i) => {
      const r = li.getBoundingClientRect();
      li.classList.toggle('on', vert ? r.top < line : (r.top < line && prevF >= .98));
      prevF = 0;
      const n = lis[i + 1];
      if (!n) return;
      let f = 0;
      if (vert) { const a = r.top + 23, b = n.getBoundingClientRect().top + 23; f = (line - a) / (b - a) }
      else { f = (line - r.top) / (innerHeight * .12) - i * .55 }
      f = Math.max(0, Math.min(1, f)); prevF = f;
      li.style.setProperty('--f', f.toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(run) }, { passive: true });
  addEventListener('resize', run); run();
}
}
