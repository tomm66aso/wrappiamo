{
/* ===== Campionario: dati =====
   [nome, stile, famiglia colore, colore1, colore2 opzionale] */
const AUTO = [
  ['Nero profondo','lucido','nero','#0c0d0f'],['Bianco ghiaccio','lucido','bianco','#f1f1ee'],['Rosso corsa','lucido','rosso','#b3111b'],
  ['Bordeaux','lucido','rosso','#5e0f1a'],['Blu reale','lucido','blu','#1f4fbf'],['Blu notte','lucido','blu','#13213f'],
  ['Azzurro','lucido','blu','#3a8fd6'],['Verde inglese','lucido','verde','#1f3d2b'],['Verde lime','lucido','verde','#9ad22e'],
  ['Giallo','lucido','giallo','#efbe2c'],['Arancio','lucido','giallo','#e0611f'],['Viola','lucido','viola','#5a2bb3'],
  ['Rosa','lucido','viola','#e05a95'],['Grigio pista','lucido','grigio','#8e9192'],['Grigio chiaro','lucido','grigio','#c4c6c7'],
  ['Nero satinato','satinato','nero','#18191b'],['Antracite','satinato','grigio','#3a3d41'],['Grigio cemento','satinato','grigio','#8b8e90'],
  ['Grigio perla','satinato','grigio','#b9b8b2'],['Bianco satinato','satinato','bianco','#e4e3de'],['Blu acciaio','satinato','blu','#2d4a6b'],
  ['Verde militare','satinato','verde','#4a5a3c'],['Bronzo','satinato','marrone','#8a6a45'],['Champagne','satinato','marrone','#c7ab73'],
  ['Rosso vino','satinato','rosso','#6e1420'],['Viola profondo','satinato','viola','#3d1f6b'],
  ['Nero opaco','opaco','nero','#151516'],['Grigio opaco','opaco','grigio','#5d6064'],['Grigio gesso','opaco','grigio','#a7a9a8'],
  ['Bianco opaco','opaco','bianco','#dcdbd6'],['Verde acido','opaco','verde','#62cf3d'],['Verde bosco','opaco','verde','#2f4a37'],
  ['Sabbia','opaco','marrone','#c2ad8a'],['Blu opaco','opaco','blu','#24406e'],['Rosso opaco','opaco','rosso','#9d1a1f'],
  ['Giallo opaco','opaco','giallo','#d8ad2a'],['Kaki','opaco','verde','#7d7656'],
  ['Argento','metallizzato','argento','#b8bcc0'],['Grafite','metallizzato','grigio','#45484c'],['Blu metal','metallizzato','blu','#2a5aa8'],
  ['Rosso metal','metallizzato','rosso','#9e1521'],['Verde metal','metallizzato','verde','#2d6b4f'],['Oro','metallizzato','argento','#b99642'],
  ['Rame','metallizzato','marrone','#a8623b'],['Nero metal','metallizzato','nero','#222327'],
  ['Viola-verde','cangiante','viola','#4b2a8f','#1f8a6a'],['Blu-viola','cangiante','blu','#2a4cc0','#7a2ab0'],['Rame-oro','cangiante','marrone','#8a3d22','#c79a3a'],
  ['Verde-oro','cangiante','verde','#2f6e3f','#c2a13c'],['Perla azzurra','cangiante','bianco','#ecebe6','#a9c7e6'],
  ['Cromo argento','cromato','argento','#d0d4d8'],['Cromo oro','cromato','argento','#d4b25a'],['Cromo nero','cromato','nero','#2a2c30'],
  ['Cromo rosso','cromato','rosso','#a3121c'],['Cromo blu','cromato','blu','#2c5bd0'],
  ['Carbonio','texture','nero','#1b1c1f'],['Carbonio forgiato','forgiato','nero','#1b1c1f'],['Alluminio spazzolato','spazzolato','argento','#9ea3a8']
];
const PPF = [
  ['PPF lucido','ppf-lucido','trasparente','#3a3d41'],['PPF opaco','ppf-opaco','trasparente','#3a3d41'],
  ['PPF nero lucido','lucido','nero','#0c0d0f'],['PPF nero opaco','opaco','nero','#141416'],['PPF bianco lucido','lucido','bianco','#efeeea']
];
const CASA = [
  ['Bianco','tinta','bianco','#efede8'],['Grigio chiaro','tinta','grigio','#c9cac8'],['Antracite','tinta','grigio','#3a3d41'],['Nero','tinta','nero','#161718'],
  ['Rosso','tinta','rosso','#b3111b'],['Verde salvia','tinta','verde','#9caf88'],['Blu petrolio','tinta','blu','#1f4f5a'],['Beige','tinta','marrone','#d9c9ab'],
  ['Terracotta','tinta','rosso','#b45f3c'],['Senape','tinta','giallo','#c9a23a'],
  ['Rovere naturale','legno','marrone','#b88b5a'],['Rovere sbiancato','legno','bianco','#d8c3a0'],['Noce','legno','marrone','#6b4a33'],['Wengé','legno','nero','#3b2a20'],['Teak','legno','marrone','#9a6a3b'],
  ['Marmo bianco','marmo','bianco','#ecebe7'],['Marmo nero','marmo','nero','#141517'],['Travertino','pietra','marrone','#d8c8a8'],['Cemento','pietra','grigio','#8f908d'],['Ardesia','pietra','grigio','#3a3e42'],
  ['Acciaio spazzolato','spazzolato','argento','#a5aaae'],['Ottone spazzolato','spazzolato','argento','#b89a5a']
];
const MAT = {
  auto: { t: 'Auto', list: AUTO, styles: ['lucido','satinato','opaco','metallizzato','cangiante','cromato','texture'] },
  ppf: { t: 'PPF', list: PPF, styles: [] },
  casa: { t: 'Arredo', list: CASA, styles: ['tinta','legno','pietra','metallo'] }
};
const SLAB = { lucido:'Lucido', satinato:'Satinato', opaco:'Opaco', metallizzato:'Metallizzato', cangiante:'Cangiante', cromato:'Cromato',
  texture:'Carbonio', forgiato:'Carbonio forgiato', spazzolato:'Spazzolato', 'ppf-lucido':'Trasparente lucido', 'ppf-opaco':'Trasparente opaco',
  tinta:'Tinta unita', legno:'Legno', marmo:'Marmo', pietra:'Pietra', metallo:'Metallo' };
const GROUP = (s, m) => m === 'auto' && ['texture','forgiato','spazzolato'].includes(s) ? 'texture' : (({ marmo:'pietra', spazzolato:'metallo' })[s] || s);
const FAM = { nero:'#111', grigio:'#7d8083', bianco:'#ecebe6', rosso:'#b3111b', blu:'#1f4fbf', verde:'#3f8f45', giallo:'#e7a92a', viola:'#6b33c4', marrone:'#94704a', argento:'linear-gradient(135deg,#eee,#9aa0a6 50%,#d6b15a)', trasparente:'repeating-conic-gradient(#888 0 25%,#ccc 0 50%) 0 0/10px 10px' };
const FLAB = { nero:'Neri', grigio:'Grigi', bianco:'Bianchi', rosso:'Rossi', blu:'Blu', verde:'Verdi', giallo:'Gialli e arancio', viola:'Viola e rosa', marrone:'Marroni e beige', argento:'Metallo, argento e oro', trasparente:'Trasparenti' };

/* ===== resa delle superfici ===== */
const mix = (c, w, p) => { w = _w(w); const h = s => s.replace('#', ''), a = h(c), b = h(w); const v = i => parseInt(a.substr(i, 2), 16) * (1 - p / 100) + parseInt(b.substr(i, 2), 16) * (p / 100); return '#' + [0, 2, 4].map(i => Math.round(v(i)).toString(16).padStart(2, '0')).join('') };
const _w = w => w === '#fff' ? '#ffffff' : w === '#000' ? '#000000' : w === '#888' ? '#888888' : w;
const fill = ([n, s, f, c, c2]) => {
  switch (s) {
    case 'lucido': return `linear-gradient(165deg,${mix(c,'#fff',38)} 0,${c} 34%,${mix(c,'#000',45)} 100%)`;
    case 'satinato': return `linear-gradient(170deg,${mix(c,'#fff',16)} 0,${c} 45%,${mix(c,'#000',30)} 100%)`;
    case 'opaco': return `linear-gradient(180deg,${mix(c,'#fff',5)},${mix(c,'#000',14)})`;
    case 'metallizzato': return `radial-gradient(${mix(c,'#fff',55)} .6px,transparent 1px) 0 0/4px 4px,radial-gradient(${mix(c,'#000',40)} .6px,transparent 1px) 2px 2px/5px 5px,linear-gradient(165deg,${mix(c,'#fff',40)} 0,${c} 38%,${mix(c,'#000',50)} 100%)`;
    case 'cangiante': return `linear-gradient(125deg,${c} 0,${c2} 45%,${c} 75%,${c2} 100%)`;
    case 'cromato': return `linear-gradient(180deg,${mix(c,'#fff',70)} 0,${c} 22%,${mix(c,'#000',55)} 40%,${mix(c,'#fff',50)} 52%,${c} 70%,${mix(c,'#000',35)} 100%)`;
    case 'texture': return `linear-gradient(165deg,#ffffff22,#0000 40%,#00000066),repeating-linear-gradient(45deg,#2b2c30 0 3px,#151618 3px 6px),repeating-linear-gradient(-45deg,#2b2c30 0 3px,#151618 3px 6px)`;
    case 'forgiato': return `linear-gradient(165deg,#ffffff22,#0000 40%,#00000066),radial-gradient(ellipse 18px 8px at 20% 30%,#3a3b40 60%,transparent 62%) 0 0/46px 38px,radial-gradient(ellipse 12px 20px at 70% 60%,#2c2d31 60%,transparent 62%) 0 0/52px 44px,radial-gradient(ellipse 22px 9px at 50% 80%,#45464b 60%,transparent 62%) 10px 6px/60px 50px,#161719`;
    case 'spazzolato': return `linear-gradient(170deg,#ffffff40,#0000 45%,#00000040),repeating-linear-gradient(90deg,${mix(c,'#fff',18)} 0 1px,${c} 1px 3px,${mix(c,'#000',12)} 3px 4px)`;
    case 'ppf-lucido': return `linear-gradient(160deg,#ffffff88 0,#ffffff10 30%,#0000 60%),linear-gradient(165deg,#5a5e63,#2c2e31)`;
    case 'ppf-opaco': return `linear-gradient(180deg,#ffffff14,#00000030),linear-gradient(165deg,#4a4d51,#2f3134)`;
    case 'tinta': return `linear-gradient(180deg,${mix(c,'#fff',6)},${mix(c,'#000',8)})`;
    case 'legno': return `repeating-linear-gradient(92deg,${mix(c,'#000',14)} 0 2px,${c} 2px 9px,${mix(c,'#fff',10)} 9px 12px,${c} 12px 21px),${c}`;
    case 'marmo': { const v = f === 'nero' ? '#e9e9e9aa' : '#7c7f86aa'; return `linear-gradient(118deg,transparent 46%,${v} 47%,transparent 48.5%),linear-gradient(64deg,transparent 30%,${v} 30.6%,transparent 31.4%),linear-gradient(140deg,transparent 70%,${v} 70.8%,transparent 71.6%),radial-gradient(circle at 30% 40%,${mix(c,'#888',12)},${c} 70%)` }
    case 'pietra': return `radial-gradient(${mix(c,'#000',25)} .7px,transparent 1.2px) 0 0/6px 6px,radial-gradient(${mix(c,'#fff',25)} .7px,transparent 1.2px) 3px 2px/7px 7px,${c}`;
  }
  return c;
};
const sheen = s => ({ lucido:'gl', metallizzato:'gl', cromato:'gl', cangiante:'gl', 'ppf-lucido':'gl', texture:'gl', forgiato:'gl', satinato:'sa', spazzolato:'sa', opaco:'ma', 'ppf-opaco':'ma' })[s] || 'ma';

/* ===== pagina ===== */
const $ = s => document.querySelector(s);
const grid = $('#cgrid'), styles = $('#cstyles'), fams = $('#cfams'), count = $('#ccount');
const scene = $('#scene'), paint = $('#paint'), shade = $('#shade');
const st = { m: 'auto', s: 'tutti', f: 'tutti', sel: null };
const WA = '393475941511';
const escape = t => String(t).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);

const pick = sw => {
  st.sel = sw;
  const [n, s] = sw;
  paint.style.background = fill(sw);
  scene.dataset.sheen = sheen(s);
  scene.dataset.m = st.m;
  $('#sname').textContent = n;
  $('#sstyle').textContent = SLAB[s] + ' · ' + MAT[st.m].t;
  $('#sdesc').textContent = ({ auto: 'Pellicola per cambio colore, totale o sui dettagli.', ppf: 'Protezione trasparente o colorata contro graffi e sassolini.', casa: 'Pellicola per ante, mobili, tavoli e superfici.' })[st.m];
  const msg = `Ciao Wrappiamo, mi interessa il campione "${n}" (${SLAB[s]}, ${MAT[st.m].t}). Potete darmi un preventivo?`;
  $('#swa').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  [...grid.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.n === n));
};

const render = () => {
  const M = MAT[st.m];
  const list = M.list.filter(sw => (st.s === 'tutti' || GROUP(sw[1], st.m) === st.s) && (st.f === 'tutti' || sw[2] === st.f));
  grid.innerHTML = list.map(sw => `<button type="button" class="cs" data-n="${escape(sw[0])}" aria-pressed="false"><span class="ct" style="background:${fill(sw)}"><i></i></span><b>${escape(sw[0])}</b><small>${SLAB[sw[1]]}</small></button>`).join('');
  count.textContent = list.length + (list.length === 1 ? ' campione' : ' campioni');
  grid._list = list;
  if (list.length && (!st.sel || !list.some(x => x[0] === st.sel[0]))) pick(list[0]); else if (st.sel) pick(st.sel);
};
const chips = () => {
  const M = MAT[st.m];
  styles.innerHTML = M.styles.length ? ['tutti', ...M.styles].map(s => `<button type="button" data-s="${s}" aria-pressed="${s === st.s}">${s === 'tutti' ? 'Tutti gli stili' : (SLAB[s] || s)}</button>`).join('') : '';
  styles.hidden = !M.styles.length;
  const fs = [...new Set(M.list.map(x => x[2]))];
  fams.innerHTML = `<button type="button" data-f="tutti" aria-pressed="${st.f === 'tutti'}" class="all">Tutti</button>` + fs.map(f => `<button type="button" data-f="${f}" aria-pressed="${f === st.f}" aria-label="${FLAB[f]}" title="${FLAB[f]}" style="--fc:${FAM[f]}"></button>`).join('');
};
$('#cmat').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  st.m = b.dataset.m; st.s = 'tutti'; st.f = 'tutti'; st.sel = null;
  [...$('#cmat').children].forEach(x => x.setAttribute('aria-pressed', x === b));
  chips(); render();
});
styles.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.s = b.dataset.s; chips(); render() });
fams.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.f = b.dataset.f; chips(); render() });
grid.addEventListener('click', e => {
  const b = e.target.closest('.cs'); if (!b) return;
  pick(grid._list.find(x => x[0] === b.dataset.n));
  const sw = st.sel; if (window.wSetAccent && st.m !== 'ppf') window.wSetAccent(sw[3], sw[0]);
  if (matchMedia('(max-width: 900px)').matches) {
    const p = $('#preview').getBoundingClientRect();
    if (p.top < 60 || p.bottom > innerHeight) $('#preview').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
const start = location.hash.slice(1);
if (MAT[start]) { st.m = start; [...$('#cmat').children].forEach(x => x.setAttribute('aria-pressed', x.dataset.m === start)) }
chips(); render();
}
