(() => {
'use strict';

/* =========================================================
   Ícones (traço 2px, viewBox 24)
   ========================================================= */
const ICONS = {
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.4 3.6 5.2"/>',
  server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  database:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  queue:'<rect x="2.5" y="8" width="5" height="8" rx="1.2"/><rect x="9.5" y="8" width="5" height="8" rx="1.2"/><rect x="16.5" y="8" width="5" height="8" rx="1.2"/>',
  cache:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  file:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"/>',
  shield:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
  split:'<path d="M4 12h6M10 12l4-6h6M10 12l4 6h6"/><path d="m18 4 2 2-2 2M18 16l2 2-2 2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert:'<path d="M12 3 2 20.5h20Z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  chat:'<path d="M4 5h16v11H9l-5 4Z"/>',
  cog:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  box:'<path d="m12 2.5 8.5 4.5v10L12 21.5 3.5 17V7Z"/><path d="m3.5 7 8.5 4.5L20.5 7M12 11.5v10"/>',
  activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4.5L21 15"/><path d="M21 20v-5h-5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M11 18h2"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v4.5h16V15"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  git:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-4 4.5-9.5 6"/>',
  rocket:'<path d="M5 15c-1.5 1.5-2 4.5-2 6 1.5 0 4.5-.5 6-2"/><path d="M9 15 6 12c1.5-5 6-9 14-9 0 8-4 12.5-9 14Z"/><circle cx="14.5" cy="9.5" r="1.8"/>',
  branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M6 7.5c0 5 6 4 6 9M18 7.5c0 5-6 4-6 9"/>',
  gauge:'<path d="M3.5 17a9 9 0 1 1 17 0"/><path d="m12 13 4.5-5"/><circle cx="12" cy="13.5" r="1.3"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L11.8 6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/>',
  inbox:'<path d="M3 13.5 5.5 5h13l2.5 8.5V19H3Z"/><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/>',
  trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  heart:'<path d="M12 20s-7.5-4.6-9-9.5C2 6.9 4.3 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 2.9 0 5.2 2.4 4.2 6C19.5 15.4 12 20 12 20Z"/>',
  arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevR:'<path d="m9 6 6 6-6 6"/>',
  play:'<path d="M7 4.5v15l12-7.5Z"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  restart:'<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
  bulb:'<path d="M9 18h6M10 21h4"/><path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.8.7-1.5 1.6-1.5 2.5h-4c0-.9-.7-1.8-1.5-2.5Z"/>',
  home:'<path d="m3 11 9-7.5 9 7.5"/><path d="M5.5 9.5V20h13V9.5"/>',
  cards:'<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  book:'<path d="M4 4.5h6a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4Z"/><path d="M20 4.5h-6a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20Z"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'
};
const icon = (name, size = 16, extra = '') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[name] || ICONS.box}</svg>`;

/* =========================================================
   Utilitários
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('efs:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('efs:' + k, JSON.stringify(v)); } catch (e) {} }
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); if (btn) { const o = btn.textContent; btn.textContent = 'Copiado'; setTimeout(() => btn.textContent = o, 1400); } }
  catch (e) { if (btn) { btn.textContent = 'Selecione e copie'; } }
}

/* =========================================================
   Curso
   ========================================================= */
const C = window.COURSE || { modules: [] };
const X = window.EXTRAS || {};
C.modules.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const LESSONS = [];
C.modules.forEach(m => (m.lessons || []).forEach((l, i) => { l.module = m; l.index = i; LESSONS.push(l); }));
const BY_ID = Object.fromEntries(LESSONS.map(l => [l.id, l]));
let DONE = new Set(store.get('done', []).filter(id => BY_ID[id]));
const saveDone = () => { store.set('done', [...DONE]); updateProgress(); };

/* Trilhas e nível */
const TR = (window.TRACKS || []).map(t => ({ ...t, stages: t.stages.map(st => ({ ...st, ids: st.ids.filter(id => BY_ID[id]) })).filter(st => st.ids.length) }));
const TR_BY = Object.fromEntries(TR.map(t => [t.id, t]));
const LEVEL_LABEL = { jp: 'Júnior/Pleno', senior: 'Sênior' };
let LEVEL = store.get('level', 'jp'); if (!LEVEL_LABEL[LEVEL]) LEVEL = 'jp';
let ACTIVE = store.get('track', null); if (ACTIVE && !TR_BY[ACTIVE]) ACTIVE = null;
const visibleStages = t => t.stages.filter(st => LEVEL === 'senior' || st.level === 'jp');
const trackIds = (t, stages = visibleStages(t)) => [...new Set(stages.flatMap(st => st.ids))];
const minutesOf = ids => ids.reduce((a, id) => a + (BY_ID[id].minutes || 5), 0);
const fmtTime = min => min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? ' ' + String(min % 60).padStart(2, '0') : ''}` : `${min} min`;
const MOD_COLOR = { cenarios: '#d93a2b', backend: '#12925a', node: '#0f8f9a', banco: '#9a6330', react: '#1e6fd9', seguranca: '#56627a', arquitetura: '#d23a86', avancado: '#2b3f9e', 'rn-base': '#7b3fe4', 'rn-dados': '#a63cbd' };
const TRACK_COLOR = { frontend: '#1e6fd9', backend: '#12925a', mobile: '#7b3fe4', fullstack: '#f07c1b' };
const TRACK_BADGE = { frontend: 'F', backend: 'B', mobile: 'M', fullstack: 'FS' };
const mColor = m => MOD_COLOR[m.id] || '#56627a';
const tColor = t => TRACK_COLOR[t.key] || '#14161b';
function setLevel(l) { LEVEL = l; store.set('level', l); }
function setTrack(id) { ACTIVE = id || null; store.set('track', ACTIVE); }
function stageOf(t, id) { const i = t.stages.findIndex(st => st.ids.includes(id)); return i < 0 ? null : { i, st: t.stages[i] }; }
function levelSeg(extra = '') {
  return `<div class="seg lvl" role="group" aria-label="Nível da vaga" ${extra}>${Object.entries(LEVEL_LABEL).map(([k, v]) => `<button type="button" data-lv="${k}" class="${LEVEL === k ? 'on' : ''}" aria-pressed="${LEVEL === k}">${v}</button>`).join('')}</div>`;
}

const TAGS = {
  problema: 'PROBLEMA', conceito: 'CONCEITO', tecnica: 'TÉCNICA', solucao: 'SOLUÇÃO',
  pegadinha: 'PEGADINHA', comparar: 'COMPARAÇÃO', trade: 'TRADE-OFF', entrevista: 'NA ENTREVISTA'
};
const LEVEL_TONE = { 'Base': 'green', 'Pleno': 'blue', 'Sênior': 'violet' };

/* =========================================================
   Realce de código
   ========================================================= */
const KW = {
  js: new Set('const let var function async await return if else for of in new class extends import from export default try catch finally throw while true false null undefined this typeof instanceof interface implements private public protected readonly constructor type enum as await yield break continue switch case'.split(' ')),
  sql: new Set('SELECT FROM WHERE UPDATE SET INSERT INTO VALUES RETURNING BEGIN COMMIT ROLLBACK CREATE TABLE INDEX ON AND OR NOT NULL PRIMARY KEY JOIN LEFT INNER FOR CONFLICT DO NOTHING EXPLAIN ANALYZE UNIQUE AS DELETE LIMIT ORDER BY GROUP REFERENCES DEFAULT IN IS VARCHAR TEXT UUID JSONB INT INTEGER BIGINT TIMESTAMP SERIAL'.split(' ')),
  http: new Set('GET POST PUT PATCH DELETE HTTP'.split(' '))
};
function hlLine(line, lang) {
  if (lang === 'txt') return esc(line);
  const kw = lang === 'sql' ? KW.sql : lang === 'http' ? KW.http : lang === 'json' ? new Set(['true','false','null']) : KW.js;
  const comment = lang === 'sql' ? '--.*$' : lang === 'http' || lang === 'json' ? '(?!x)x' : '\\/\\/.*$';
  const re = new RegExp(`(${comment})|('(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*"|\`(?:[^\`\\\\]|\\\\.)*\`)|(\\b\\d[\\d_.]*\\b)|([A-Za-z_$][\\w$]*)(?=\\s*\\()|([A-Za-z_$][\\w$]*)`, 'g');
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    out += esc(line.slice(last, m.index));
    const t = esc(m[0]);
    if (m[1]) out += `<span class="tk-com">${t}</span>`;
    else if (m[2]) out += `<span class="tk-str">${t}</span>`;
    else if (m[3]) out += `<span class="tk-num">${t}</span>`;
    else if (m[4]) out += kw.has(m[4]) || kw.has(m[4].toUpperCase()) && lang === 'sql' ? `<span class="tk-kw">${t}</span>` : `<span class="tk-fn">${t}</span>`;
    else if (m[5]) out += (lang === 'sql' ? kw.has(m[5].toUpperCase()) && m[5] === m[5].toUpperCase() : kw.has(m[5])) ? `<span class="tk-kw">${t}</span>` : t;
    last = re.lastIndex;
    if (m[0] === '') re.lastIndex++;
  }
  return out + esc(line.slice(last));
}
const LANG_LABEL = { js: 'JavaScript', ts: 'TypeScript', sql: 'SQL', http: 'HTTP', json: 'JSON', txt: 'Texto', jsx: 'React' };
function codeBox(s) {
  const lang = s.lang || 'js';
  const code = String(s.code || '').replace(/^\n+|\s+$/g, '');
  const hl = new Set(s.hl || []);
  const lines = code.split('\n').map((ln, i) => `<span class="ln${hl.has(i + 1) ? ' hl' : ''}" data-n="${i + 1}">${hlLine(ln, lang === 'ts' || lang === 'jsx' ? 'js' : lang) || ' '}</span>`).join('');
  const id = 'c' + Math.random().toString(36).slice(2, 8);
  setTimeout(() => { const b = document.getElementById(id); if (b) b.onclick = () => copyText(code, b); });
  return `<div class="codebox"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>${esc(s.file || LANG_LABEL[lang] || lang)}</span><button class="copybtn" id="${id}" type="button">Copiar</button></div><pre><code>${lines}</code></pre></div>`;
}
function tableBox(s) {
  const hl = new Set(s.hl || []);
  const head = (s.head || []).map(h => `<th>${esc(h)}</th>`).join('');
  const rows = (s.rows || []).map((r, i) => `<tr class="${hl.has(i) ? 'hl' : ''}">${r.map(c => `<td>${c == null ? '' : String(c)}</td>`).join('')}</tr>`).join('');
  return `<div class="tbl-wrap"><table class="tbl">${head ? `<thead><tr>${head}</tr></thead>` : ''}<tbody>${rows}</tbody></table></div>`;
}
function compareBox(s) {
  const side = o => `<div class="cmp tone-${esc(o.tone || 'paper')}"><h4>${o.icon ? icon(o.icon, 15) : ''}${esc(o.title)}</h4><ul>${(o.items || []).map(i => `<li>${i}</li>`).join('')}</ul></div>`;
  return `<div class="compare">${side(s.left || {})}${side(s.right || {})}</div>`;
}
function flowBox(s) {
  const dir = s.dir === 'col' ? 'col' : 'row';
  const items = (s.items || []).map((it, i) => {
    const cls = s.active == null ? '' : i === s.active ? ' act' : (s.dimOthers ? ' dim' : '');
    return `${i ? `<span class="arr">${icon('arrowR', 15)}</span>` : ''}<div class="fi tone-${esc(it.tone || 'paper')}${cls}"><b>${esc(it.t)}</b>${it.s ? `<small>${esc(it.s)}</small>` : ''}</div>`;
  }).join('');
  return `<div class="flow ${dir} ${dir === 'row' ? 'wrap' : ''}">${items}</div>`;
}
function statsBox(s) {
  return `<div class="stats">${(s.items || []).map(it => `<div class="stat tone-${esc(it.tone || 'paper')}"><div class="k">${esc(it.k)}</div><div class="v">${esc(it.v)}</div></div>`).join('')}</div>`;
}

/* =========================================================
   Diagrama
   ========================================================= */
const NH = 54;
const nodeW = n => n.w || Math.max(100, Math.round(Math.max(String(n.label || '').length * 7.4, String(n.sub || '').length * 6.2) + (n.icon ? 58 : 30)));
function edgePoint(n, tx, ty) {
  const dx = tx - n.x, dy = ty - n.y;
  if (!dx && !dy) return { x: n.x, y: n.y };
  const hw = nodeW(n) / 2 + 5, hh = NH / 2 + 7;
  const s = Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9));
  return { x: n.x + dx * s, y: n.y + dy * s };
}
let diagUid = 0;
/* Foco do passo: nós explícitos (on) ou derivados das arestas ativas e etiquetas */
function focusOf(d, sc) {
  if (sc.on && sc.on.length) return new Set(sc.on);
  const s = new Set(Object.keys(sc.badges || {}));
  const act = new Set([...(sc.flow || []), ...(sc.fail || [])]);
  (d.edges || []).forEach(e => { if (act.has(e.id)) { s.add(e.from); s.add(e.to); } });
  (sc.bad || []).forEach(x => s.add(x)); (sc.good || []).forEach(x => s.add(x));
  return s.size ? s : null;
}
/* Montagem progressiva: em diagramas grandes, cada passo acrescenta as peças que explica */
function visibleNodes(lesson, sc) {
  const d = lesson.diagram;
  const prog = d.progressive != null ? d.progressive : (d.nodes || []).length >= 8;
  if (!prog) return { vis: null, fresh: new Set() };
  const idx = (lesson.steps || []).findIndex(s => s.scene === sc);
  const vis = new Set(); let prev = new Set();
  for (let k = 0; k <= idx; k++) {
    const s = lesson.steps[k].scene;
    if (!s || s.type !== 'diagram') continue;
    prev = new Set(vis);
    const f = focusOf(d, s);
    if (!f) (d.nodes || []).forEach(n => vis.add(n.id)); else f.forEach(id => vis.add(id));
  }
  const fresh = new Set([...vis].filter(id => !prev.has(id)));
  return { vis, fresh: idx > 0 ? fresh : new Set() };
}
function focusCaption(lesson, sc) {
  if (sc.note) return sc.note;
  const d = lesson.diagram, nodes = Object.fromEntries((d.nodes || []).map(n => [n.id, n]));
  const lbl = id => nodes[id] ? nodes[id].label : id;
  const fl = (d.edges || []).filter(e => (sc.flow || []).includes(e.id));
  const fa = (d.edges || []).filter(e => (sc.fail || []).includes(e.id));
  const parts = [];
  if (fl.length) {
    const chain = [lbl(fl[0].from)]; let ok = true;
    fl.forEach((e, i) => { if (i && fl[i - 1].to !== e.from) ok = false; chain.push(lbl(e.to)); });
    parts.push(ok && fl.length <= 4 ? chain.join(' → ') : fl.slice(0, 3).map(e => `${lbl(e.from)} → ${lbl(e.to)}`).join(' · '));
  }
  if (fa.length) parts.push('falha em ' + fa.map(e => `${lbl(e.from)} → ${lbl(e.to)}`).join(', '));
  if (!parts.length && sc.on && sc.on.length) parts.push(sc.on.slice(0, 4).map(lbl).join(' · '));
  return parts.join(' · ');
}
function diagramSvg(lesson, sc) {
  const d = lesson.diagram;
  if (!d) return '<p class="muted">Diagrama não definido.</p>';
  const uid = 'd' + (++diagUid);
  const W = d.w || 720, H = d.h || 380;
  const nodes = Object.fromEntries((d.nodes || []).map(n => [n.id, n]));
  const on = focusOf(d, sc);
  const { vis, fresh } = visibleNodes(lesson, sc);
  const shown = id => !vis || vis.has(id);
  const flow = new Set(sc.flow || []), fail = new Set(sc.fail || []);
  const anyEdgeState = flow.size || fail.size;
  const bad = new Set(sc.bad || []), good = new Set(sc.good || []);
  const big = W >= 760 || (d.nodes || []).length >= 8;
  let out = `<svg class="diagram${big ? ' big' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama: ${esc(lesson.title)}" style="min-width:${Math.min(W, 560)}px">
  <defs>
    <marker id="${uid}-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path class="arrow" d="M0 0 10 5 0 10z" style="fill:var(--muted-2)"/></marker>
    <marker id="${uid}-af" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" style="fill:var(--accent)"/></marker>
    <marker id="${uid}-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" style="fill:var(--rust)"/></marker>
  </defs>`;
  (d.groups || []).forEach(g => {
    const has = !vis || (d.nodes || []).some(n => vis.has(n.id) && n.x >= g.x && n.x <= g.x + g.w && n.y >= g.y && n.y <= g.y + g.h);
    if (!has) return;
    out += `<g class="grp"><rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="14"/><text x="${g.x + 12}" y="${g.y + 17}">${esc(g.label || '')}</text></g>`;
  });
  let labels = '', packets = '';
  (d.edges || []).forEach(e => {
    const a = nodes[e.from], b = nodes[e.to];
    if (!a || !b || !shown(e.from) || !shown(e.to)) return;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const cv = e.curve || 0;
    const cx = mx + (-(b.y - a.y) / len) * cv, cy = my + ((b.x - a.x) / len) * cv;
    const p0 = edgePoint(a, cv ? cx : b.x, cv ? cy : b.y), p1 = edgePoint(b, cv ? cx : a.x, cv ? cy : a.y);
    const path = cv ? `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}` : `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} L${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    const isFlow = flow.has(e.id), isFail = fail.has(e.id);
    const isNew = fresh.has(e.from) || fresh.has(e.to);
    const cls = ['edge', e.dash ? 'dash' : '', isFlow ? 'flow' : '', isFail ? 'fail' : '', anyEdgeState && !isFlow && !isFail ? 'dim' : '', isNew ? 'fresh' : ''].join(' ');
    const mk = isFail ? `${uid}-ax` : isFlow ? `${uid}-af` : `${uid}-a`;
    const pid = `${uid}-${e.id}`;
    out += `<g class="${cls}"><path id="${pid}" class="ln" d="${path}" marker-end="url(#${mk})" ${e.both ? `marker-start="url(#${mk})"` : ''}/></g>`;
    const lx = cv ? 0.25 * p0.x + 0.5 * cx + 0.25 * p1.x : (p0.x + p1.x) / 2;
    const ly = cv ? 0.25 * p0.y + 0.5 * cy + 0.25 * p1.y : (p0.y + p1.y) / 2;
    if (e.label) {
      const tw = String(e.label).length * 6.1 + 14;
      labels += `<g class="${cls}"><g class="elbl"><rect x="${(lx - tw / 2).toFixed(1)}" y="${(ly - 9).toFixed(1)}" width="${tw.toFixed(1)}" height="18" rx="9"/><text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle">${esc(e.label)}</text></g></g>`;
    }
    if (isFail) {
      const fx = lx, fy = e.label ? ly - 20 : ly;
      labels += `<g class="xmark"><circle cx="${fx}" cy="${fy}" r="8"/><path d="M${fx - 3.5} ${fy - 3.5}l7 7M${fx + 3.5} ${fy - 3.5}l-7 7"/></g>`;
    }
    if (isFlow && !reduceMotion) packets += `<circle class="packet" r="5"><animateMotion dur="${e.dur || 1.6}s" repeatCount="indefinite"><mpath href="#${pid}"/></animateMotion></circle>`;
  });
  let nodesSvg = '', badges = '';
  (d.nodes || []).forEach(n => {
    if (!shown(n.id)) return;
    const w = nodeW(n), hw = w / 2;
    const st = on ? (on.has(n.id) ? 'on' : 'dim') : '';
    const cls = ['node', `t-${n.tone || 'paper'}`, st, bad.has(n.id) ? 'bad' : '', good.has(n.id) ? 'good' : '', fresh.has(n.id) ? 'fresh' : ''].join(' ');
    const hasIcon = !!n.icon;
    const tx = hasIcon ? -hw + 44 : 0, anchor = hasIcon ? 'start' : 'middle';
    nodesSvg += `<g class="${cls}" transform="translate(${n.x} ${n.y})"><g class="nin">
      <rect class="ring" x="${-hw - 6}" y="${-NH / 2 - 6}" width="${w + 12}" height="${NH + 17}" rx="14"/>
      <rect class="depth" x="${-hw}" y="${-NH / 2 + 5}" width="${w}" height="${NH}" rx="11"/>
      <rect class="face" x="${-hw}" y="${-NH / 2}" width="${w}" height="${NH}" rx="11"/>
      ${hasIcon ? `<rect x="${-hw + 9}" y="-14" width="28" height="28" rx="8" style="fill:var(--sheet);stroke:var(--ink);stroke-width:1.3"/><g class="ico" transform="translate(${-hw + 14} -9)">${icon(n.icon, 18)}</g>` : ''}
      <text class="lbl" x="${tx}" y="${n.sub ? -1 : 4}" text-anchor="${anchor}">${esc(n.label)}</text>
      ${n.sub ? `<text class="sub" x="${tx}" y="14" text-anchor="${anchor}">${esc(n.sub)}</text>` : ''}
    </g></g>`;
    const bt = sc.badges && sc.badges[n.id];
    if (bt) {
      const bw = String(bt).length * 6.5 + 18;
      const by = n.y - NH / 2 - 3;
      badges += `<g class="badge scene-in"><rect x="${n.x - bw / 2}" y="${by - 10}" width="${bw}" height="21" rx="10.5"/><text x="${n.x}" y="${by + 4}" text-anchor="middle">${esc(bt)}</text></g>`;
    }
  });
  out += nodesSvg + labels + packets + badges + '</svg>';
  const cap = focusCaption(lesson, sc);
  const total = (d.nodes || []).length, count = vis ? vis.size : total;
  return `<div style="width:100%;display:grid;gap:10px;justify-items:center">
    ${cap || (vis && count < total) ? `<div class="focus-cap">${cap ? `<span class="fc-dot"></span><span><b>Agora:</b> ${esc(cap)}</span>` : ''}${vis && count < total ? `<span class="fc-build">${count} de ${total} peças</span>` : ''}</div>` : ''}
    <div style="width:100%;overflow-x:auto;display:grid;place-items:center">${out}</div></div>`;
}

/* Diagrama de sequência: uma faixa por participante, tempo correndo para a direita */
const SEQ_TONE = { ok: 'var(--green-3)', err: 'var(--rust)', info: 'var(--accent)', warn: 'var(--orange-ink)', muted: 'var(--muted-2)', violet: 'var(--violet-ink)' };
function seqSvg(sc) {
  const lanes = sc.lanes || [], items = sc.items || [];
  const tmax = sc.tmax || Math.max(1, ...items.map(i => Math.max(i.to || 0, i.at2 || 0, i.at || 0)));
  const W = 760, L = 150, R = 36, T = 26, LH = 62, H = T + lanes.length * LH + 44;
  const x = t => L + (t / tmax) * (W - L - R);
  const li = Object.fromEntries(lanes.map((l, i) => [l.id, i]));
  const y = id => T + li[id] * LH + LH / 2;
  const uid = 's' + (++diagUid);
  const col = k => SEQ_TONE[k] || SEQ_TONE.info;
  const placed = [];
  const place = (cx, cy, w, anchor) => {
    const x0 = anchor === 'start' ? cx : cx - w / 2;
    const hit = yy => placed.some(r => x0 < r.x + r.w + 4 && x0 + w + 4 > r.x && yy - 12 < r.y + 4 && yy + 4 > r.y - 12);
    const tries = [0, -16, 16, -32, 32, -48];
    let yy = cy;
    for (const d of tries) { if (!hit(cy + d)) { yy = cy + d; break; } }
    placed.push({ x: x0, y: yy, w });
    return yy;
  };
  const tw = t => String(t || '').length * 6.7 + 12;
  let s = `<svg class="seq" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de sequência" style="min-width:560px"><defs>`;
  Object.entries(SEQ_TONE).forEach(([k, c]) => { s += `<marker id="${uid}-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M0 0 10 5 0 10z" style="fill:${c}"/></marker>`; });
  s += `</defs>`;
  lanes.forEach((l, i) => {
    const yy = T + i * LH;
    s += `<rect class="lane-bg" x="0" y="${yy + 4}" width="${W}" height="${LH - 8}" rx="12" ${i % 2 ? '' : 'style="opacity:.0"'}/>`;
    s += `<line class="lane-ln" x1="${L}" x2="${W - R}" y1="${yy + LH / 2}" y2="${yy + LH / 2}"/>`;
    s += `<text class="lane-lbl" x="14" y="${yy + LH / 2 - (l.sub ? 3 : -4)}">${esc(l.label)}</text>${l.sub ? `<text class="lane-sub" x="14" y="${yy + LH / 2 + 13}">${esc(l.sub)}</text>` : ''}`;
  });
  const ticks = sc.ticks || Array.from({ length: 5 }, (_, i) => Math.round(tmax * i / 4 * 100) / 100);
  const axY = T + lanes.length * LH + 14;
  s += `<line class="axis" x1="${L}" x2="${W - R}" y1="${axY}" y2="${axY}"/>`;
  ticks.forEach(t => { s += `<line class="axis" x1="${x(t)}" x2="${x(t)}" y1="${axY - 4}" y2="${axY + 4}"/><text class="tick" x="${x(t)}" y="${axY + 18}" text-anchor="middle">${String(t).replace('.', ',')}${sc.unit ? ' ' + esc(sc.unit) : ''}</text>`; });
  items.forEach((it, k) => {
    const delay = reduceMotion ? 0 : k * 0.28;
    const c = col(it.tone);
    let g = '';
    if (it.type === 'span' && li[it.lane] != null) {
      const x1 = x(it.from), x2 = x(it.to), yy = y(it.lane);
      const wd = Math.max(6, x2 - x1);
      const fits = String(it.label || '').length * 6.4 + 12 < wd;
      const ly = it.label ? (fits ? (placed.push({ x: x1 + wd / 2 - tw(it.label) / 2, y: yy + 4, w: tw(it.label) }), yy + 4) : place(x1, yy - 18, tw(it.label), 'start')) : 0;
      g = `<rect x="${x1}" y="${yy - 12}" width="${wd}" height="24" rx="7" style="fill:color-mix(in srgb, ${c} 18%, var(--paper));stroke:${c};stroke-width:1.5"/>${it.label ? `<text class="it-lbl" x="${fits ? x1 + wd / 2 : x1}" y="${ly}" text-anchor="${fits ? 'middle' : 'start'}">${esc(it.label)}</text>` : ''}`;
    } else if (it.type === 'dot' && li[it.lane] != null) {
      const xx = x(it.at), yy = y(it.lane);
      const ly = it.label ? place(xx, yy - 14, tw(it.label), 'middle') : 0;
      g = `<circle cx="${xx}" cy="${yy}" r="7" style="fill:${c};stroke:var(--paper);stroke-width:2"/>${it.label ? `${ly !== yy - 14 ? `<line x1="${xx}" y1="${yy - 8}" x2="${xx}" y2="${ly + 3}" style="stroke:${c};stroke-width:1;stroke-dasharray:2 2"/>` : ''}<text class="it-lbl" x="${xx}" y="${ly}" text-anchor="middle">${esc(it.label)}</text>` : ''}`;
    } else if (it.type === 'msg' && li[it.from] != null && li[it.to] != null) {
      const x1 = x(it.at), x2 = x(it.at2 != null ? it.at2 : it.at), y1 = y(it.from), y2 = y(it.to);
      const mxx = (x1 + x2) / 2, myy = (y1 + y2) / 2;
      const mw = String(it.label || '').length * 6.1 + 14;
      const ly = it.label ? place(mxx, myy + 4, mw, 'middle') : 0;
      g = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2 + (y2 > y1 ? -8 : 8)}" style="stroke:${c};stroke-width:2" marker-end="url(#${uid}-${it.tone && SEQ_TONE[it.tone] ? it.tone : 'info'})"/>${it.label ? `<rect x="${mxx - mw / 2}" y="${ly - 13}" width="${mw}" height="18" rx="9" class="msg-bg"/><text class="it-lbl" x="${mxx}" y="${ly}" text-anchor="middle">${esc(it.label)}</text>` : ''}`;
    }
    if (g) s += `<g class="seq-it" style="animation-delay:${delay}s">${g}</g>`;
  });
  s += '</svg>';
  return `<div style="width:100%;display:grid;gap:10px;justify-items:center">${sc.note ? `<div class="focus-cap"><span class="fc-dot"></span><span><b>Agora:</b> ${esc(sc.note)}</span></div>` : ''}<div style="width:100%;overflow-x:auto;display:grid;place-items:center">${s}</div></div>`;
}

/* =========================================================
   Widgets (simulações)
   ========================================================= */
const W = {};
const panel = (inner, cls = '') => `<div class="wg-panel ${cls}">${inner}</div>`;
function logTo(el, msg, kind = '') { const d = document.createElement('div'); d.className = kind; d.innerHTML = msg; el.prepend(d); }

W.raceSim = (root) => {
  let mode = 'naive', running = false;
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg" role="group" aria-label="Estratégia"><button data-m="naive" class="on">Ler e depois atualizar</button><button data-m="atomic">UPDATE atômico</button></div><button class="btn primary sm" id="go">${icon('play', 13)} Disparar 2 compras juntas</button></div>`)}
    <div class="wg-row" style="align-items:stretch">
      ${panel(`<div class="wg-title">Estoque</div><div class="wg-big" id="stk">1</div>`, '')}
      ${panel(`<div class="wg-title">Pedidos criados</div><div class="wg-big" id="ord">0</div>`, '')}
      ${panel(`<div class="wg-title">Resultado</div><div id="res" style="font-weight:700;margin-top:6px">Clique para simular</div>`, '').replace('wg-panel', 'wg-panel" style="flex:1')}
    </div>
    ${panel(`<div class="wg-title">Linha do tempo</div><div class="wg-log" id="log" style="margin-top:8px"></div>`)}
  </div>`;
  const seg = $$('.seg button', root);
  seg.forEach(b => b.onclick = () => { mode = b.dataset.m; seg.forEach(x => x.classList.toggle('on', x === b)); });
  $('#go', root).onclick = async () => {
    if (running) return; running = true;
    const log = $('#log', root); log.innerHTML = '';
    let stock = 1, orders = 0;
    const set = () => { $('#stk', root).textContent = stock; $('#ord', root).textContent = orders; };
    set(); $('#res', root).textContent = 'Executando…';
    if (mode === 'naive') {
      logTo(log, '<b>A</b> SELECT stock → <b>1</b>'); await sleep(450);
      logTo(log, '<b>B</b> SELECT stock → <b>1</b> (A ainda não gravou)'); await sleep(450);
      stock = 0; orders++; set(); logTo(log, '<b>A</b> UPDATE stock = 0 · pedido criado', 'ok'); await sleep(450);
      stock = 0; orders++; set(); logTo(log, '<b>B</b> UPDATE stock = 0 · pedido criado', 'err'); await sleep(300);
      $('#res', root).innerHTML = '<span style="color:var(--rust)">2 pedidos para 1 produto</span>';
    } else {
      logTo(log, '<b>A</b> UPDATE … WHERE stock &gt; 0 → 1 linha', 'ok'); stock = 0; orders++; set(); await sleep(500);
      logTo(log, '<b>B</b> UPDATE … WHERE stock &gt; 0 → 0 linhas · sem estoque', 'err'); await sleep(300);
      $('#res', root).innerHTML = '<span style="color:var(--green-ink)">1 pedido, estoque consistente</span>';
    }
    running = false;
  };
};

W.idempotencySim = (root) => {
  let mode = 'sem', total = 0, keyUsed = false;
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg"><button data-m="sem" class="on">Sem chave</button><button data-m="com">Com Idempotency-Key</button></div><div class="wg-row"><button class="btn primary sm" id="pay">${icon('card', 13)} Pagar R$ 100</button><button class="btn sm" id="retry">${icon('refresh', 13)} Retry (timeout)</button></div></div>`)}
    <div class="wg-row" style="align-items:stretch">
      ${panel(`<div class="wg-title">Total cobrado</div><div class="wg-big" id="tot">R$ 0</div>`)}
      ${panel(`<div class="wg-title">Requisição</div><div style="font-size:11.5px;margin-top:6px"><code class="inline-code">POST /payments</code><br><span id="hdr" class="muted">sem cabeçalho de idempotência</span></div>`).replace('wg-panel', 'wg-panel" style="flex:1')}
    </div>
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-title">Registro</div><button class="btn ghost sm" id="rst">Reiniciar</button></div><div class="wg-log" id="log" style="margin-top:8px"></div>`)}
  </div>`;
  const log = $('#log', root);
  const upd = () => { $('#tot', root).textContent = 'R$ ' + total; $('#tot', root).style.color = total > 100 ? 'var(--rust)' : ''; $('#hdr', root).innerHTML = mode === 'com' ? 'Idempotency-Key: <b>550e8400-e29b…</b>' : 'sem cabeçalho de idempotência'; };
  const reset = () => { total = 0; keyUsed = false; log.innerHTML = ''; upd(); };
  $$('.seg button', root).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b)); reset(); });
  const charge = (isRetry) => {
    if (mode === 'com' && keyUsed) { logTo(log, `${isRetry ? 'Retry' : 'Clique duplo'}: chave já existe → <b>retorna a cobrança existente</b>`, 'ok'); return; }
    total += 100; keyUsed = true; upd();
    logTo(log, `${isRetry ? 'Retry' : 'Pagamento'}: gateway cobrou R$ 100`, total > 100 ? 'err' : 'ok');
  };
  $('#pay', root).onclick = () => charge(false);
  $('#retry', root).onclick = () => charge(true);
  $('#rst', root).onclick = reset;
  upd();
};

W.retryTimeline = (root) => {
  let mode = 'exp';
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg"><button data-m="fixed">Intervalo fixo</button><button data-m="exp" class="on">Exponencial</button><button data-m="jitter">Exponencial + jitter</button></div><button class="btn sm" id="again">${icon('refresh', 13)} Sortear de novo</button></div>`)}
    ${panel(`<div class="wg-title">5 clientes tentando de novo após uma falha em t = 0 (escala: 0 a 32 s)</div><div id="lanes" style="display:grid;gap:6px;margin-top:10px"></div><div class="wg-row" style="justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:6px"><span>0 s</span><span>8 s</span><span>16 s</span><span>24 s</span><span>32 s</span></div><p id="msg" style="margin-top:10px;font-size:12px"></p>`)}
  </div>`;
  const draw = () => {
    const lanes = $('#lanes', root); lanes.innerHTML = '';
    for (let c = 0; c < 5; c++) {
      let t = 0, html = '';
      for (let a = 0; a < 5; a++) {
        const base = mode === 'fixed' ? 1 : Math.pow(2, a);
        const wait = mode === 'jitter' ? base * (0.5 + Math.random()) : base;
        t += wait; if (t > 32) break;
        html += `<span class="tick fire" style="left:${(t / 32 * 100).toFixed(2)}%" title="tentativa ${a + 2} em ${t.toFixed(1)} s"></span>`;
      }
      lanes.insertAdjacentHTML('beforeend', `<div class="lane" aria-label="cliente ${c + 1}">${html}</div>`);
    }
    $('#msg', root).innerHTML = mode === 'fixed' ? 'Todos tentam de novo a cada 1 s, juntos: a API que está caindo recebe ondas de carga.' :
      mode === 'exp' ? 'Esperas de 1, 2, 4, 8, 16 s dão fôlego à dependência, mas os clientes continuam sincronizados.' :
      'O jitter espalha as tentativas no tempo, então as instâncias deixam de bater ao mesmo tempo.';
  };
  $$('.seg button', root).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#again', root).onclick = draw;
  draw();
};

W.circuitBreaker = (root) => {
  let state = 'closed', fails = 0, timer = null, left = 0;
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-title">Estado do circuito</div><div class="state-dots" style="margin-top:8px"><span data-s="closed" class="closed">Closed · chamadas passam</span><span data-s="open" class="open">Open · bloqueia</span><span data-s="half" class="half">Half-open · testa</span></div><p id="info" style="margin-top:10px;font-size:12px"></p>`)}
    ${panel(`<div class="wg-row"><button class="btn primary sm" id="ok">${icon('check', 13)} Chamada com sucesso</button><button class="btn sm" id="ko" style="background:var(--rust-bg)">${icon('x', 13)} Chamada falha (timeout)</button></div><div class="wg-log" id="log" style="margin-top:10px"></div>`)}
  </div>`;
  const log = $('#log', root);
  const paint = () => {
    $$('.state-dots span', root).forEach(s => s.classList.toggle('on', s.dataset.s === state));
    $('#info', root).innerHTML = state === 'closed' ? `Falhas seguidas: <b>${fails}/3</b>. Com 3 falhas o circuito abre.` :
      state === 'open' ? `Chamadas falham na hora, sem esperar 30 s pelo gateway. Testa de novo em <b>${left}s</b>.` :
      'Deixa passar uma chamada de teste: sucesso fecha o circuito, falha abre de novo.';
  };
  const open = () => { state = 'open'; left = 5; clearInterval(timer); timer = setInterval(() => { left--; if (left <= 0) { clearInterval(timer); state = 'half'; logTo(log, 'Tempo de espera acabou → Half-open'); } paint(); }, 1000); };
  const call = ok => {
    if (state === 'open') { logTo(log, 'Bloqueada pelo circuito: resposta rápida com fallback', 'err'); return; }
    if (ok) { logTo(log, 'Gateway respondeu', 'ok'); if (state === 'half') logTo(log, 'Teste passou → Closed', 'ok'); state = 'closed'; fails = 0; }
    else { logTo(log, 'Timeout do gateway', 'err'); if (state === 'half') { open(); logTo(log, 'Teste falhou → Open', 'err'); } else if (++fails >= 3) { open(); logTo(log, '3 falhas → circuito Open', 'err'); } }
    paint();
  };
  $('#ok', root).onclick = () => call(true);
  $('#ko', root).onclick = () => call(false);
  paint();
  return () => clearInterval(timer);
};

W.tokenBucket = (root) => {
  const CAP = 5; let tokens = CAP;
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div><div class="wg-title">Token Bucket · capacidade 5 · repõe 1 por segundo</div><div class="tokens" id="tk" style="margin-top:8px"></div></div><div class="wg-row"><button class="btn primary sm" id="one">Enviar 1 requisição</button><button class="btn sm" id="burst">Rajada de 8</button></div></div>`)}
    ${panel(`<div class="wg-title">Respostas</div><div class="wg-log" id="log" style="margin-top:8px"></div>`)}
  </div>`;
  const log = $('#log', root);
  const paint = () => { $('#tk', root).innerHTML = Array.from({ length: CAP }, (_, i) => `<i class="${i < tokens ? '' : 'used'}"></i>`).join(''); };
  const req = () => { if (tokens > 0) { tokens--; logTo(log, '200 OK · consumiu 1 token', 'ok'); } else logTo(log, '429 Too Many Requests · Retry-After: 1', 'err'); paint(); };
  $('#one', root).onclick = req;
  $('#burst', root).onclick = async () => { for (let i = 0; i < 8; i++) { req(); await sleep(90); } };
  const t = setInterval(() => { if (tokens < CAP) { tokens++; paint(); } }, 1000);
  paint();
  return () => clearInterval(t);
};

W.cacheAside = (root) => {
  let cached = false, ttl = 0, hits = 0, miss = 0, version = 1;
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-row"><button class="btn primary sm" id="get">GET /products/1</button><button class="btn sm" id="upd">Atualizar produto</button></div><span class="muted" style="font-size:11.5px">TTL: <b id="ttl">—</b></span></div>`)}
    <div class="wg-row" style="align-items:stretch">
      ${panel(`<div class="wg-title">Redis</div><div id="redis" style="margin-top:6px;font-weight:700">vazio</div>`).replace('wg-panel', 'wg-panel" style="flex:1')}
      ${panel(`<div class="wg-title">Hits</div><div class="wg-big" id="h">0</div>`)}
      ${panel(`<div class="wg-title">Consultas ao banco</div><div class="wg-big" id="m">0</div>`)}
    </div>
    ${panel(`<div class="wg-title">Registro</div><div class="wg-log" id="log" style="margin-top:8px"></div>`)}
  </div>`;
  const log = $('#log', root);
  const paint = () => {
    $('#redis', root).innerHTML = cached ? `<code class="inline-code">product:1</code> → v${version}` : 'vazio';
    $('#ttl', root).textContent = cached ? ttl + ' s' : '—'; $('#h', root).textContent = hits; $('#m', root).textContent = miss;
  };
  $('#get', root).onclick = () => {
    if (cached) { hits++; logTo(log, `HIT · resposta do Redis em <b>2 ms</b> (v${version})`, 'ok'); }
    else { miss++; cached = true; ttl = 12; logTo(log, `MISS · banco em <b>120 ms</b> → grava no Redis com TTL 12 s`); }
    paint();
  };
  $('#upd', root).onclick = () => { version++; cached = false; logTo(log, `UPDATE no banco (v${version}) → <code class="inline-code">redis.del('product:1')</code>`, 'err'); paint(); };
  const t = setInterval(() => { if (cached && --ttl <= 0) { cached = false; logTo(log, 'Chave expirou (TTL)'); } paint(); }, 1000);
  paint();
  return () => clearInterval(t);
};

W.eventLoop = (root) => {
  const code = [`console.log('A');`, `setTimeout(() => console.log('B'), 0);`, `Promise.resolve().then(() => console.log('C'));`, `console.log('D');`];
  const frames = [
    { line: -1, stack: [], micro: [], macro: [], out: [], note: 'O script começa. Avance tique a tique.' },
    { line: 0, stack: ["log('A')"], micro: [], macro: [], out: ['A'], note: 'Código síncrono roda direto na call stack.' },
    { line: 1, stack: ['setTimeout'], micro: [], macro: ['B'], out: ['A'], note: 'O timer agenda o callback B na fila de macrotasks (timers).' },
    { line: 2, stack: ['then'], micro: ['C'], macro: ['B'], out: ['A'], note: 'O callback da Promise vai para a fila de microtasks.' },
    { line: 3, stack: ["log('D')"], micro: ['C'], macro: ['B'], out: ['A', 'D'], note: 'Ainda é código síncrono: D sai antes de qualquer callback.' },
    { line: -1, stack: ['C'], micro: [], macro: ['B'], out: ['A', 'D', 'C'], note: 'Stack vazia: o Event Loop esvazia TODAS as microtasks primeiro.' },
    { line: -1, stack: ['B'], micro: [], macro: [], out: ['A', 'D', 'C', 'B'], note: 'Só depois roda o callback do timer. Ordem final: A → D → C → B.' }
  ];
  let i = 0, auto = null;
  root.innerHTML = `<div class="wg">
    <div class="codebox" style="width:100%"><div class="bar"><span class="dots"><i></i><i></i><i></i></span><span>JavaScript</span><span></span></div><pre id="el-code"></pre></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">
      ${panel(`<div class="wg-title">Call stack</div><div class="qbox" id="q-stack" style="margin-top:6px"></div>`)}
      ${panel(`<div class="wg-title">Microtasks</div><div class="qbox" id="q-micro" style="margin-top:6px"></div>`)}
      ${panel(`<div class="wg-title">Timers</div><div class="qbox" id="q-macro" style="margin-top:6px"></div>`)}
      ${panel(`<div class="wg-title">Console</div><div class="qbox" id="q-out" style="margin-top:6px"></div>`)}
    </div>
    ${panel(`<div class="wg-row" style="justify-content:space-between"><p id="el-note" style="font-size:12px;flex:1;min-width:200px"></p><div class="wg-row"><button class="btn sm" id="el-rst">${icon('restart', 13)} Reiniciar</button><button class="btn primary sm" id="el-next">Avançar tique ${icon('arrowR', 13)}</button></div></div>`)}
  </div>`;
  const paint = () => {
    const f = frames[i];
    $('#el-code', root).innerHTML = code.map((c, n) => `<span class="ln${n === f.line ? ' hl' : ''}" data-n="${n + 1}">${hlLine(c, 'js')}</span>`).join('');
    const chips = a => a.map(x => `<span class="chip">${esc(x)}</span>`).join('') || '<span class="muted" style="font-size:11px;padding:3px">vazio</span>';
    $('#q-stack', root).innerHTML = chips(f.stack); $('#q-micro', root).innerHTML = chips(f.micro); $('#q-macro', root).innerHTML = chips(f.macro); $('#q-out', root).innerHTML = chips(f.out);
    $('#el-note', root).textContent = f.note;
    $('#el-next', root).disabled = i >= frames.length - 1;
  };
  $('#el-next', root).onclick = () => { if (i < frames.length - 1) { i++; paint(); } };
  $('#el-rst', root).onclick = () => { i = 0; paint(); };
  paint();
  return () => clearInterval(auto);
};

W.promiseTiming = (root) => {
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-title">3 chamadas independentes de 2 s cada</div><button class="btn primary sm" id="run">${icon('play', 13)} Executar</button></div>
    <div class="bars" style="margin-top:12px">
      <div class="b"><span>Sequencial</span><div><div class="t rust" id="b1" style="width:0"></div></div><span class="v" id="v1">0,0 s</span></div>
      <div class="b"><span>Promise.all</span><div><div class="t" id="b2" style="width:0"></div></div><span class="v" id="v2">0,0 s</span></div>
    </div><p class="muted" style="font-size:11.5px;margin-top:10px">Animação em velocidade 2×. Exemplo hipotético da conversa: 6 s contra 2 s.</p>`)}</div>`;
  let raf;
  $('#run', root).onclick = () => {
    cancelAnimationFrame(raf);
    const t0 = performance.now();
    const tick = now => {
      const el = (now - t0) / 1000 * 2;
      const s1 = Math.min(el, 6), s2 = Math.min(el, 2);
      $('#b1', root).style.transition = 'none'; $('#b2', root).style.transition = 'none';
      $('#b1', root).style.width = (s1 / 6 * 100) + '%'; $('#b2', root).style.width = (s2 / 6 * 100) + '%';
      $('#v1', root).textContent = s1.toFixed(1).replace('.', ',') + ' s'; $('#v2', root).textContent = s2.toFixed(1).replace('.', ',') + ' s';
      if (el < 6) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  return () => cancelAnimationFrame(raf);
};

W.nPlusOne = (root) => {
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-title">Consultas para listar pedidos com seus clientes</div>
    <label for="np-n" style="display:block;font-size:12px;margin-top:10px">Pedidos na lista: <b id="np-l">100</b></label>
    <input id="np-n" type="range" min="10" max="500" step="10" value="100">
    <div class="bars" style="margin-top:12px">
      <div class="b"><span>N+1</span><div><div class="t rust" id="np-b1"></div></div><span class="v" id="np-v1"></span></div>
      <div class="b"><span>JOIN</span><div><div class="t" id="np-b2"></div></div><span class="v">1</span></div>
    </div>`)}</div>`;
  const upd = () => { const n = +$('#np-n', root).value; $('#np-l', root).textContent = n; $('#np-v1', root).textContent = n + 1; $('#np-b1', root).style.width = '100%'; $('#np-b2', root).style.width = Math.max(1, 100 / (n + 1)) + '%'; };
  $('#np-n', root).oninput = upd; upd();
};

W.poolSim = (root) => {
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-title">Simulador de conexões ao banco</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin-top:10px">
      <div><label for="ps-i" style="font-size:12px">Instâncias da API: <b id="ps-il">5</b></label><input id="ps-i" type="range" min="1" max="20" value="5"></div>
      <div><label for="ps-c" style="font-size:12px">Conexões por instância: <b id="ps-cl">20</b></label><input id="ps-c" type="range" min="5" max="50" step="5" value="20"></div>
    </div>
    <div class="wg-row" style="margin-top:12px;align-items:end;justify-content:space-between"><div><div class="wg-title">Total máximo potencial</div><div class="wg-big" id="ps-t">100</div><div class="muted" style="font-size:11.5px" id="ps-f"></div></div><div id="ps-w" style="font-size:12px;max-width:300px"></div></div>
    <div class="lane" style="margin-top:10px;height:18px"><div id="ps-bar" style="height:100%;background:var(--green-2);transition:width .3s"></div><div style="position:absolute;top:-2px;bottom:-2px;width:2px;background:var(--rust)" id="ps-lim"></div></div>
    <div class="muted" style="font-size:10.5px;margin-top:4px">Linha vermelha: max_connections = 100 (padrão do PostgreSQL)</div>`)}</div>`;
  const upd = () => {
    const i = +$('#ps-i', root).value, c = +$('#ps-c', root).value, t = i * c, max = 400;
    $('#ps-il', root).textContent = i; $('#ps-cl', root).textContent = c; $('#ps-t', root).textContent = t;
    $('#ps-f', root).textContent = `${i} instâncias × ${c} conexões por instância`;
    $('#ps-bar', root).style.width = Math.min(100, t / max * 100) + '%'; $('#ps-bar', root).style.background = t > 100 ? 'var(--rust)' : 'var(--green-2)';
    $('#ps-lim', root).style.left = (100 / max * 100) + '%';
    $('#ps-w', root).innerHTML = t > 100 ? '<b style="color:var(--rust)">Passa do limite do banco.</b> Reduza o pool por instância ou use PgBouncer.' : 'Dentro da capacidade do banco.';
  };
  $('#ps-i', root).oninput = upd; $('#ps-c', root).oninput = upd; upd();
};

W.debounceThrottle = (root) => {
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-title">Mova o mouse ou o dedo sobre a área, ou simule digitação</div><div class="wg-row"><button class="btn primary sm" id="dt-sim">Simular digitação</button><button class="btn ghost sm" id="dt-clr">Limpar</button></div></div>
    <div id="dt-pad" style="margin-top:10px;height:70px;border-radius:10px;border:1.5px dashed var(--line-strong);display:grid;place-items:center;color:var(--muted);font-size:12px;touch-action:none;user-select:none">área de eventos</div>
    <div style="display:grid;grid-template-columns:88px 1fr;gap:6px 10px;align-items:center;margin-top:12px;font-size:11.5px">
      <span>Eventos</span><div class="lane" id="l0"></div>
      <span>Debounce 500 ms</span><div class="lane" id="l1"></div>
      <span>Throttle 200 ms</span><div class="lane" id="l2"></div>
    </div><p class="muted" style="font-size:11px;margin-top:8px">Janela de 6 segundos. Debounce só dispara depois de uma pausa; throttle dispara no máximo 1 vez a cada 200 ms.</p>`)}</div>`;
  let t0 = performance.now(), deb = null, lastT = -1e9, timers = [];
  const put = (lane, cls = '') => {
    let el = (performance.now() - t0) / 6000 * 100;
    if (el > 100) { clear(); el = 0; }
    $('#' + lane, root).insertAdjacentHTML('beforeend', `<span class="tick ${cls}" style="left:${el.toFixed(2)}%"></span>`);
  };
  const clear = () => { t0 = performance.now(); ['l0', 'l1', 'l2'].forEach(l => $('#' + l, root).innerHTML = ''); };
  const ev = () => {
    put('l0');
    clearTimeout(deb); deb = setTimeout(() => put('l1', 'fire'), 500);
    const now = performance.now(); if (now - lastT >= 200) { lastT = now; put('l2', 'fire'); }
  };
  let lastMove = 0;
  $('#dt-pad', root).addEventListener('pointermove', () => { const n = performance.now(); if (n - lastMove > 40) { lastMove = n; ev(); } });
  $('#dt-clr', root).onclick = clear;
  $('#dt-sim', root).onclick = () => { clear(); let t = 0; for (let k = 0; k < 14; k++) { t += k === 7 ? 900 : 70 + Math.random() * 120; timers.push(setTimeout(ev, t)); } };
  return () => { clearTimeout(deb); timers.forEach(clearTimeout); };
};

W.optimisticLike = (root) => {
  let liked = false, count = 100, fail = false, busy = false;
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between;align-items:center"><div class="wg-row" style="gap:14px"><button class="heart" id="ol-h" aria-label="Curtir">${icon('heart', 24)}</button><div><div style="font-weight:800">React e Optimistic Update</div><div class="muted" style="font-size:12px"><b id="ol-c">100</b> curtidas</div></div></div>
    <label class="wg-row" style="font-size:12px;gap:6px;cursor:pointer"><input type="checkbox" id="ol-f" style="accent-color:var(--rust)"> API vai falhar</label></div>`)}
    ${panel(`<div class="wg-title">O que acontece</div><div class="wg-log" id="log" style="margin-top:8px"><div>Clique no coração para testar.</div></div>`)}</div>`;
  const log = $('#log', root);
  const paint = () => { $('#ol-h', root).classList.toggle('on', liked); $('#ol-c', root).textContent = count; };
  $('#ol-f', root).onchange = e => fail = e.target.checked;
  $('#ol-h', root).onclick = async () => {
    if (busy) return; busy = true;
    const snapshot = { liked, count };
    liked = !liked; count += liked ? 1 : -1; paint();
    logTo(log, 'onMutate: UI atualizada na hora (snapshot salvo)');
    await sleep(900);
    if (fail) { liked = snapshot.liked; count = snapshot.count; paint(); logTo(log, 'onError: API falhou → rollback para o snapshot', 'err'); }
    else logTo(log, 'onSettled: servidor confirmou', 'ok');
    busy = false;
  };
  paint();
};

W.canary = (root) => {
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-title">Canary Deployment</div><div class="wg-row"><button class="btn primary sm" id="cn-up">Aumentar tráfego</button><button class="btn sm" id="cn-rb">Rollback</button></div></div>
    <label for="cn-r" style="display:block;font-size:12px;margin-top:10px">Tráfego na nova versão: <b id="cn-l">10%</b></label>
    <input id="cn-r" type="range" min="0" max="100" step="5" value="10">
    <div id="cn-dots" style="display:grid;grid-template-columns:repeat(20,1fr);gap:4px;margin-top:12px"></div>
    <div class="legend" style="margin-top:10px"><span><i style="background:var(--card)"></i>Versão atual</span><span><i style="background:var(--green-2)"></i>Nova versão</span></div>
    <p class="muted" style="font-size:11.5px;margin-top:8px">Aumente gradualmente o tráfego conforme as métricas da nova versão permaneçam saudáveis.</p>`)}</div>`;
  const steps = [0, 10, 25, 50, 100];
  const upd = () => {
    const v = +$('#cn-r', root).value; $('#cn-l', root).textContent = v + '%';
    const n = Math.round(v / 5);
    $('#cn-dots', root).innerHTML = Array.from({ length: 20 }, (_, i) => `<span style="aspect-ratio:1;border-radius:50%;border:1.5px solid var(--ink);background:${i < n ? 'var(--green-2)' : 'var(--card)'}"></span>`).join('');
  };
  $('#cn-r', root).oninput = upd;
  $('#cn-up', root).onclick = () => { const v = +$('#cn-r', root).value; const nx = steps.find(s => s > v) ?? 100; $('#cn-r', root).value = nx; upd(); };
  $('#cn-rb', root).onclick = () => { $('#cn-r', root).value = 0; upd(); };
  upd();
};

W.latencyChart = (root) => {
  const times = ['09:00', '09:15', '09:30', '09:45', '10:00', '10:15'];
  const series = [
    { k: 'P50', c: 'var(--green-ink)', v: [110, 118, 115, 122, 119, 120] },
    { k: 'P95', c: 'var(--orange-ink)', v: [380, 410, 395, 470, 430, 450] },
    { k: 'P99', c: 'var(--rust)', v: [900, 1100, 1250, 1900, 1650, 1800] }
  ];
  const w = 600, h = 260, L = 56, R = 52, T = 16, B = 30, max = 2400;
  const x = i => L + i * (w - L - R) / (times.length - 1), y = v => T + (1 - v / max) * (h - T - B);
  let svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Latência P50, P95 e P99 ao longo do tempo">`;
  [0, 600, 1200, 1800, 2400].forEach(t => { svg += `<line class="gl" x1="${L}" x2="${w - R}" y1="${y(t)}" y2="${y(t)}"/><text x="${L - 8}" y="${y(t) + 3.5}" text-anchor="end">${t === 0 ? '0 ms' : t >= 1200 ? (t / 1000).toString().replace('.', ',') + ' s' : t + ' ms'}</text>`; });
  times.forEach((t, i) => { svg += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${t}</text>`; });
  series.forEach(s => {
    const pts = s.v.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    svg += `<polyline points="${pts}" fill="none" stroke="${s.c}" stroke-width="2.4" stroke-linejoin="round"/>`;
    const li = s.v.length - 1;
    svg += `<circle cx="${x(li)}" cy="${y(s.v[li])}" r="4.5" fill="${s.c}" stroke="var(--card)" stroke-width="2"/><text x="${x(li) + 9}" y="${y(s.v[li]) + 3.5}" style="fill:${s.c};font-weight:700">${s.k}</text>`;
  });
  svg += '</svg>';
  root.innerHTML = `<div class="wg">
    <div class="stats"><div class="stat"><div class="k">P50</div><div class="v" style="color:var(--green-ink)">120 ms</div></div><div class="stat"><div class="k">P95</div><div class="v" style="color:var(--orange-ink)">450 ms</div></div><div class="stat"><div class="k">P99</div><div class="v" style="color:var(--rust)">1,8 s</div></div></div>
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="wg-title">Latência ao longo do tempo</div><span class="muted" style="font-size:10.5px">Dados ilustrativos</span></div><div class="chart" style="margin-top:6px">${svg}</div><p style="font-size:12px;margin-top:6px">A mediana pode continuar baixa enquanto uma parcela dos usuários sofre com lentidão.</p>`)}
  </div>`;
};

W.loadBalancer = (root) => {
  let algo = 'rr', inst = [0, 0, 0], active = [0, 0, 0], rr = 0, down = new Set();
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg"><button data-a="rr" class="on">Round Robin</button><button data-a="lc">Least Connections</button></div><div class="wg-row"><button class="btn primary sm" id="lb-go">Enviar 10 requisições</button><button class="btn sm" id="lb-add">+ instância</button></div></div>
    <div class="inst" id="lb-i" style="margin-top:12px"></div>
    <p class="muted" style="font-size:11.5px;margin-top:8px">Clique numa instância para simular falha no health check: o balanceador para de enviar tráfego para ela.</p>`)}</div>`;
  const paint = (hit = -1) => {
    $('#lb-i', root).innerHTML = inst.map((n, i) => `<div class="${i === hit ? 'hit' : ''}" data-i="${i}" style="cursor:pointer;${down.has(i) ? 'opacity:.45;background:var(--rust-bg)' : ''}">API ${i + 1}<b>${n}</b><span class="muted">${down.has(i) ? 'fora do ar' : active[i] + ' ativas'}</span></div>`).join('');
    $$('#lb-i > div', root).forEach(d => d.onclick = () => { const i = +d.dataset.i; down.has(i) ? down.delete(i) : down.add(i); paint(); });
  };
  $$('.seg button', root).forEach(b => b.onclick = () => { algo = b.dataset.a; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b)); });
  $('#lb-add', root).onclick = () => { if (inst.length < 8) { inst.push(0); active.push(0); paint(); } };
  let busy = false;
  $('#lb-go', root).onclick = async () => {
    if (busy) return; busy = true;
    for (let k = 0; k < 10; k++) {
      const up = inst.map((_, i) => i).filter(i => !down.has(i));
      if (!up.length) break;
      let t;
      if (algo === 'rr') { t = up[rr % up.length]; rr++; }
      else t = up.reduce((a, b) => active[b] < active[a] ? b : a);
      inst[t]++; active[t]++;
      const dur = 300 + Math.random() * 1500 * (t === 0 ? 2 : 1);
      setTimeout(() => { active[t] = Math.max(0, active[t] - 1); paint(); }, dur);
      paint(t); await sleep(140);
    }
    busy = false;
  };
  paint();
};

W.virtualList = (root, props) => {
  const mobile = props.platform === 'mobile';
  const N = 10000, RH = 38, H = 260, OVER = 4;
  let mode = 'virtual';
  root.innerHTML = `<div class="wg">${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg"><button data-m="virtual" class="on">${mobile ? 'FlatList / FlashList' : 'Lista virtualizada'}</button><button data-m="all">${mobile ? 'ScrollView com tudo' : 'Renderizar tudo'}</button></div><span class="muted" style="font-size:11px">${N.toLocaleString('pt-BR')} pedidos</span></div>
    <div class="wg-row" style="margin-top:10px;align-items:stretch">
      <div class="stat" style="box-shadow:none"><div class="k">Itens no DOM</div><div class="v" id="vl-n">0</div></div>
      <div class="stat" style="box-shadow:none"><div class="k">Tempo para montar</div><div class="v" id="vl-t">0 ms</div></div>
    </div>
    <div id="vl-box" style="margin-top:10px;height:${H}px;overflow:auto;border:1.5px solid var(--ink);border-radius:10px;background:var(--sheet);position:relative"></div>
    <p class="muted" id="vl-msg" style="font-size:11.5px;margin-top:8px"></p>`)}</div>`;
  const box = $('#vl-box', root);
  const row = i => `<div style="position:absolute;left:0;right:0;top:${i * RH}px;height:${RH}px;display:flex;align-items:center;gap:10px;padding:0 12px;border-bottom:1px solid var(--line-soft);font-size:12px"><b style="font-variant-numeric:tabular-nums;width:64px">#${i + 1}</b><span>Pedido do cliente ${(i * 7919) % 997}</span><span class="muted" style="margin-left:auto">R$ ${((i * 37) % 500 + 20).toFixed(2).replace('.', ',')}</span></div>`;
  const drawVirtual = () => {
    const first = Math.max(0, Math.floor(box.scrollTop / RH) - OVER), last = Math.min(N, Math.ceil((box.scrollTop + H) / RH) + OVER);
    let h = `<div style="height:${N * RH}px"></div>`;
    for (let i = first; i < last; i++) h += row(i);
    box.innerHTML = h;
    $('#vl-n', root).textContent = last - first;
  };
  const render = () => {
    const t0 = performance.now();
    if (mode === 'virtual') { box.onscroll = drawVirtual; drawVirtual(); }
    else { box.onscroll = null; let h = `<div style="height:${N * RH}px"></div>`; for (let i = 0; i < N; i++) h += row(i); box.innerHTML = h; $('#vl-n', root).textContent = N.toLocaleString('pt-BR'); }
    void box.offsetHeight;
    $('#vl-t', root).textContent = Math.max(1, Math.round(performance.now() - t0)) + ' ms';
    $('#vl-msg', root).textContent = mode === 'virtual' ? 'Só as linhas visíveis (mais uma pequena margem) existem. Role a lista: os itens são reciclados.' : `Todos os ${N.toLocaleString('pt-BR')} itens foram criados de uma vez. ${mobile ? 'No celular isso trava a JS thread e estoura memória.' : 'No navegador isso pesa no carregamento e na memória.'}`;
  };
  $$('.seg button', root).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b)); box.scrollTop = 0; render(); });
  render();
};

W.offlineSync = (root) => {
  let online = true, lose = false, seq = 0, busy = false;
  const queue = [], server = new Map();
  root.innerHTML = `<div class="wg">
    ${panel(`<div class="wg-row" style="justify-content:space-between"><div class="seg"><button data-n="1" class="on">Online</button><button data-n="0">Sem internet</button></div><div class="wg-row"><button class="btn primary sm" id="os-new">${icon('box', 13)} Criar pedido</button><label class="wg-row" style="font-size:11.5px;gap:6px;cursor:pointer"><input type="checkbox" id="os-lose" style="accent-color:var(--rust)"> perder a 1ª resposta</label></div></div>`)}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
      ${panel(`<div class="wg-title">Fila local no app</div><div class="qbox" id="os-q" style="margin-top:8px"></div>`)}
      ${panel(`<div class="wg-title">Pedidos no servidor</div><div class="qbox" id="os-s" style="margin-top:8px"></div>`)}
    </div>
    ${panel(`<div class="wg-title">Registro</div><div class="wg-log" id="os-log" style="margin-top:8px"><div>Crie pedidos, desligue a internet e crie mais alguns. Depois volte a ficar online.</div></div>`)}
  </div>`;
  const log = $('#os-log', root);
  const paint = () => {
    $('#os-q', root).innerHTML = queue.map(p => `<span class="chip" title="Idempotency-Key ${p.key}">${p.name}</span>`).join('') || '<span class="muted" style="font-size:11px;padding:3px">vazia</span>';
    $('#os-s', root).innerHTML = [...server.values()].map(n => `<span class="chip" style="background:var(--green)">${n}</span>`).join('') || '<span class="muted" style="font-size:11px;padding:3px">nenhum</span>';
  };
  const send = async p => {
    await sleep(350);
    const dup = server.has(p.key);
    if (!dup) server.set(p.key, p.name);
    paint();
    if (lose && !p.retried) { p.retried = true; logTo(log, `${p.name}: servidor gravou, mas a resposta se perdeu (timeout)`, 'err'); await sleep(350); logTo(log, `${p.name}: retry com a mesma Idempotency-Key`); return send(p); }
    logTo(log, dup ? `${p.name}: chave já existe → 200 com o pedido original, sem duplicar` : `${p.name}: 201 Created`, 'ok');
  };
  const flush = async () => {
    if (busy) return; busy = true;
    while (online && queue.length) { const p = queue[0]; await send(p); queue.shift(); paint(); }
    busy = false;
  };
  $$('.seg button', root).forEach(b => b.onclick = () => {
    online = b.dataset.n === '1'; $$('.seg button', root).forEach(x => x.classList.toggle('on', x === b));
    logTo(log, online ? `Conexão voltou (NetInfo) → sincronizando ${queue.length} pedido(s)` : 'Sem internet: novos pedidos ficam na fila local (MMKV/SQLite)');
    if (online) flush();
  });
  $('#os-lose', root).onchange = e => lose = e.target.checked;
  $('#os-new', root).onclick = () => {
    const p = { name: 'P' + (++seq), key: Math.random().toString(16).slice(2, 10) };
    queue.push(p); paint();
    logTo(log, `${p.name} criado no app com Idempotency-Key ${p.key}${online ? '' : ' (aguardando conexão)'}`);
    if (online) flush();
  };
  paint();
};

/* =========================================================
   Cena
   ========================================================= */
let cleanupFn = null;
function renderScene(el, lesson, sc) {
  if (cleanupFn) { try { cleanupFn(); } catch (e) {} cleanupFn = null; }
  sc = sc || {};
  let html = '';
  try {
    switch (sc.type) {
      case 'diagram': html = diagramSvg(lesson, sc); break;
      case 'seq': html = seqSvg(sc); break;
      case 'code': html = codeBox(sc); break;
      case 'table': html = tableBox(sc); break;
      case 'compare': html = compareBox(sc); break;
      case 'flow': html = flowBox(sc); break;
      case 'stats': html = statsBox(sc); break;
      case 'html': html = sc.html || ''; break;
      case 'widget': html = `<div class="wgroot" style="width:100%;display:grid;place-items:center"></div>`; break;
      default: html = '<p class="muted">Sem visual para este passo.</p>';
    }
  } catch (e) { console.error(e); html = '<p class="muted">Não foi possível desenhar este passo.</p>'; }
  el.innerHTML = `<div class="scene-in" style="width:100%;display:grid;place-items:center;min-width:0">${html}${sc.caption ? `<p class="scene-caption">${sc.caption}</p>` : ''}</div>`;
  if (sc.type === 'widget') {
    const fn = W[sc.name];
    const r = $('.wgroot', el);
    if (fn) { try { cleanupFn = fn(r, sc.props || {}) || null; } catch (e) { console.error(e); r.innerHTML = '<p class="muted">Simulação indisponível.</p>'; } }
    else r.innerHTML = `<p class="muted">Simulação "${esc(sc.name)}" não encontrada.</p>`;
  }
}

function deepBlock(b) {
  const title = b.title ? `<h3>${esc(b.title)}</h3>` : '';
  let body = '';
  switch (b.type) {
    case 'code': body = codeBox(b).replace('class="codebox"', 'class="codebox" style="width:100%"'); break;
    case 'table': body = tableBox(b).replace('class="tbl-wrap"', 'class="tbl-wrap" style="width:100%"'); break;
    case 'compare': body = compareBox(b).replace('class="compare"', 'class="compare" style="width:100%"'); break;
    case 'flow': body = flowBox(b); break;
    case 'stats': body = statsBox(b); break;
    case 'list': body = `<ul class="list">${(b.items || []).map(i => `<li>${i}</li>`).join('')}</ul>`; break;
    case 'note': return `<div class="note ${esc(b.tone || 'yellow')}">${b.title ? `<div class="t">${esc(b.title)}</div>` : ''}<div>${b.html || ''}</div></div>`;
    default: body = `<div class="p md">${b.html || ''}</div>`;
  }
  return `<div class="deep-block">${title}${body}${b.caption ? `<p class="muted" style="font-size:11.5px">${b.caption}</p>` : ''}</div>`;
}

/* =========================================================
   Lição
   ========================================================= */
const cur = { lesson: null, step: 0, paused: false };
function lessonOrder(l) {
  const t = ACTIVE && TR_BY[ACTIVE];
  if (t) { const ids = trackIds(t); if (ids.includes(l.id)) return { list: ids.map(id => BY_ID[id]), track: t }; }
  return { list: LESSONS, track: null };
}
function lessonNeighbors(l) {
  const { list, track } = lessonOrder(l);
  const i = list.indexOf(l);
  return { prev: list[i - 1] || null, next: list[i + 1] || null, track, pos: i, total: list.length };
}
const endHash = l => { const { track } = lessonOrder(l); return track ? track.id : 'simulado'; };
function renderLesson(l) {
  const m = l.module, steps = l.steps || [];
  const { prev, next, track, pos, total } = lessonNeighbors(l);
  const tStage = track ? stageOf(track, l.id) : null;
  const app = $('#app');
  const legendHas = l.diagram ? `<span><i style="background:var(--accent);border-color:var(--accent);width:20px;height:4px;border-radius:2px"></i>caminho ativo</span><span><i style="background:var(--accent);border-color:var(--accent)"></i>requisição</span><span><i style="border-color:var(--rust);border-style:dashed"></i>falha</span>` : '';
  app.innerHTML = `<div class="lesson" style="--lc:${track ? tColor(track) : mColor(m)}">
    <section class="sheet l-main" aria-labelledby="lt">
      <div class="crumbs">${track ? `<a href="#${track.id}">Trilha ${esc(track.title)} · ${LEVEL_LABEL[LEVEL]}</a><span>/</span><span>${tStage ? esc(tStage.st.title) : ''}</span><span>/</span><span>Lição ${pos + 1} de ${total}</span>` : `<a href="#inicio">Início</a><span>/</span><span>${esc(m.num)}. ${esc(m.title)}</span><span>/</span><span>Lição ${l.index + 1} de ${m.lessons.length}</span>`}</div>
      <div class="l-title"><span class="lbadge" title="${track ? 'Trilha ' + esc(track.title) : esc(m.title)}">${track ? TRACK_BADGE[track.key] : esc(m.num)}</span><h1 id="lt">${esc(l.title)}</h1>${l.en && l.en.toLowerCase() !== l.title.toLowerCase() ? `<span class="en">${esc(l.en)}</span>` : ''}
        <div class="pills"><span class="pill orange">${icon('clock', 13)} ${l.minutes || 5} min</span><span class="pill ${LEVEL_TONE[l.level] || 'green'}">${icon('gauge', 13)} ${esc(l.level || 'Pleno')}</span><span class="pill violet">${icon('list', 13)} ${steps.length} passos</span></div></div>
      ${l.subtitle ? `<p class="l-sub">${esc(l.subtitle)}</p>` : ''}
      ${LEVEL === 'jp' && l.level === 'Sênior' ? `<div class="note violet" style="box-shadow:none;border-width:1px"><div class="t">Tema de nível sênior</div><div>Para Júnior/Pleno, foque no problema e na solução principal. Os trade-offs e detalhes de produção são diferencial.</div></div>` : ''}
      <div class="stage" id="stage"><div class="scene" id="scene"></div>
        <div class="stage-foot"><div class="legend">${legendHas}</div><div class="stage-ctrl"><button class="icon-btn" id="replay" aria-label="Repetir animação (R)">${icon('restart', 15)}</button><button class="icon-btn" id="pause" aria-label="Pausar animação">${icon('pause', 15)}</button></div></div>
      </div>
      <div class="card stepper"><div class="stepper-head"><span class="eyebrow">Nesta lição</span><span class="muted" id="stepCount"></span></div>
        <div class="steps-row" id="stepsRow">${steps.map((s, i) => `<button class="st" data-i="${i}" aria-label="Passo ${i + 1}: ${esc(s.label || s.title)}"><b>${i + 1}</b><span>${esc(s.label || '')}</span></button>`).join('')}</div>
      </div>
      ${l.quiz ? `<div class="card quiz" id="quiz"><span class="eyebrow">Teste rápido</span><h3>${esc(l.quiz.q)}</h3><div class="qopts">${qz(l).options.map((o, i) => `<button class="qopt" type="button" data-i="${i}"><span class="k">${'ABCD'[i] || i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div><div class="qwhy" id="qwhy" hidden></div></div>` : ''}
      ${(l.deep && l.deep.length) ? `<div class="deep"><div class="sec-head"><h2 style="font-size:15px;display:flex;gap:8px;align-items:center">${icon('book', 16)} Aprofundar</h2><p>Código e tabelas da conversa para revisar com calma.</p></div>${l.deep.map(deepBlock).join('')}</div>` : ''}
      <div class="lesson-next">
        ${prev ? `<a class="btn ghost" href="#${prev.id}">${icon('arrowL', 14)} ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="btn" href="#${next.id}">${esc(next.title)} ${icon('arrowR', 14)}</a>` : track ? `<a class="btn primary" href="#${track.id}">Concluir trilha ${esc(track.title)} ${icon('arrowR', 14)}</a>` : `<a class="btn primary" href="#simulado">Fazer o simulado ${icon('arrowR', 14)}</a>`}
      </div>
    </section>
    <aside class="side">
      <div class="card step-card" aria-live="polite">
        <div class="head"><span class="eyebrow" id="stepNo"></span><span class="tag" id="stepTag"></span></div>
        <h2 id="stepTitle"></h2>
        <div class="md" id="stepText"></div>
        <div id="stepTip"></div>
        <div class="step-nav"><button class="btn ghost" id="prevBtn">${icon('arrowL', 14)} Voltar</button><button class="btn primary" id="nextBtn"></button></div>
        <div class="keys"><span class="kbd">←</span><span class="kbd">→</span> passo · <span class="kbd">R</span> repetir</div>
      </div>
      <div class="card learn"><span class="eyebrow">Você vai aprender</span><ul id="learnList">${(l.learn || []).map(t => `<li><i>${icon('check', 11)}</i><span>${esc(t)}</span></li>`).join('')}</ul></div>
      ${l.answer ? `<div class="card answer ${DONE.has(l.id) ? '' : 'locked'}" id="answerCard"><div class="row"><span class="eyebrow">${icon('mic', 13)} O que responder na entrevista</span><button class="copy" id="copyAns" type="button">Copiar</button></div><p>${esc(l.answer)}</p>${DONE.has(l.id) ? '' : `<button class="btn sm reveal" id="revealAns" type="button">Tentei responder, mostrar</button>`}</div>` : ''}
    </aside>
  </div>`;
  cur.lesson = l; cur.paused = false;
  $$('#stepsRow .st').forEach(b => b.onclick = () => goStep(+b.dataset.i));
  $('#prevBtn').onclick = () => goStep(cur.step - 1);
  $('#nextBtn').onclick = () => {
    if (cur.step < steps.length - 1) goStep(cur.step + 1);
    else location.hash = next ? next.id : endHash(l);
  };
  $('#replay').onclick = () => goStep(cur.step, true);
  $('#pause').onclick = togglePause;
  const ca = $('#copyAns'); if (ca) ca.onclick = () => copyText(l.answer, ca);
  const ra = $('#revealAns'); if (ra) ra.onclick = unlockAnswer;
  setupQuiz(l);
  placeStepCard();
  goStep(0, true);
}
/* Embaralha as opções de forma estável por aula, para a resposta certa não cair sempre na mesma letra */
const QZ = new Map();
function qz(l) {
  if (QZ.has(l.id)) return QZ.get(l.id);
  let h = 2166136261; for (const ch of l.id) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
  const idx = (l.quiz.options || []).map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const r = { options: idx.map(i => l.quiz.options[i]), answer: idx.indexOf(l.quiz.answer) };
  QZ.set(l.id, r); return r;
}
function setupQuiz(l) {
  const box = $('#quiz'); if (!box || !l.quiz) return;
  $$('.qopt', box).forEach(b => b.onclick = () => {
    const ans = qz(l).answer, i = +b.dataset.i, ok = i === ans;
    $$('.qopt', box).forEach(x => { x.disabled = true; if (+x.dataset.i === ans) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    const w = $('#qwhy'); w.hidden = false;
    w.innerHTML = `<b>${ok ? 'Isso mesmo.' : 'Quase.'}</b> ${l.quiz.why || ''} <button class="btn ghost sm" type="button" id="qagain">Tentar de novo</button>`;
    $('#qagain').onclick = () => { $$('.qopt', box).forEach(x => { x.disabled = false; x.classList.remove('right', 'wrong'); }); w.hidden = true; };
  });
}
const narrowMQ = matchMedia('(min-width: 0px)');
function placeStepCard() {
  const card = $('.step-card'), stage = $('#stage'), side = $('.side');
  if (!card || !stage || !side) return;
  if (card.parentElement !== stage.parentElement) stage.after(card);
  const stepper = $('.l-main .stepper');
  if (stepper && side.parentElement !== stepper.parentElement) stepper.after(side);
}
try { narrowMQ.addEventListener('change', placeStepCard); } catch (e) { narrowMQ.addListener(placeStepCard); }
function unlockAnswer() { const a = $('#answerCard'); if (a) { a.classList.remove('locked'); const r = $('#revealAns'); if (r) r.remove(); } }
function togglePause() {
  cur.paused = !cur.paused;
  const st = $('#stage'); st.classList.toggle('paused', cur.paused);
  $$('svg', st).forEach(s => { try { cur.paused ? s.pauseAnimations() : s.unpauseAnimations(); } catch (e) {} });
  $('#pause').innerHTML = icon(cur.paused ? 'play' : 'pause', 15);
  $('#pause').setAttribute('aria-label', cur.paused ? 'Continuar animação' : 'Pausar animação');
}
function goStep(i, force) {
  const l = cur.lesson; if (!l) return;
  const steps = l.steps || []; if (!steps.length) return;
  i = Math.max(0, Math.min(steps.length - 1, i));
  if (i === cur.step && !force) return;
  cur.step = i;
  const s = steps[i];
  renderScene($('#scene'), l, s.scene);
  if (cur.paused) { cur.paused = false; $('#stage').classList.remove('paused'); $('#pause').innerHTML = icon('pause', 15); }
  $('#stepNo').textContent = `Passo ${i + 1} / ${steps.length}`;
  const tag = $('#stepTag'); tag.className = 'tag ' + (s.tag || 'conceito'); tag.textContent = TAGS[s.tag] || 'CONCEITO';
  $('#stepTitle').textContent = s.title || '';
  $('#stepText').innerHTML = s.text || '';
  $('#stepTip').innerHTML = s.tip ? `<div class="tip"><span class="ic">${icon('bulb', 15)}</span><div><div class="t">${esc(s.tip.title || 'Bom saber')}</div><div class="d">${s.tip.text || ''}</div></div></div>` : '';
  $('#stepCount').textContent = `Passo ${i + 1} de ${steps.length}`;
  $$('#stepsRow .st').forEach((b, k) => { b.classList.toggle('done', k < i); b.classList.toggle('cur', k === i); });
  const curBtn = $(`#stepsRow .st[data-i="${i}"]`); if (curBtn) curBtn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
  $('#prevBtn').disabled = i === 0;
  const { next } = lessonNeighbors(l);
  const nb = $('#nextBtn');
  if (i < steps.length - 1) nb.innerHTML = `<span>Próximo: ${esc(steps[i + 1].label || steps[i + 1].title)}</span>${icon('arrowR', 14)}`;
  else nb.innerHTML = `<span>${next ? 'Próxima lição: ' + esc(next.title) : endHash(l) === 'simulado' ? 'Ir para o simulado' : 'Voltar à trilha'}</span>${icon('arrowR', 14)}`;
  const lis = $$('#learnList li'); const k = Math.ceil((i + 1) / steps.length * lis.length);
  lis.forEach((li, j) => li.classList.toggle('on', j < k));
  if (i === steps.length - 1) {
    unlockAnswer();
    if (!DONE.has(l.id)) { DONE.add(l.id); saveDone(); renderNav(); }
  }
}

/* =========================================================
   Páginas
   ========================================================= */
const lessonLink = (id, text) => BY_ID[id] ? `<a href="#${id}">${text}</a>` : text;
function modCard(m) {
  const n = m.lessons.length, d = m.lessons.filter(l => DONE.has(l.id)).length;
  const first = m.lessons.find(l => !DONE.has(l.id)) || m.lessons[0];
  const mins = minutesOf(m.lessons.map(l => l.id));
  return `<a class="mod" style="--lc:${mColor(m)}" href="#${first ? first.id : 'inicio'}"><div class="thumb">${icon(m.icon || 'box', 40, 'stroke-width="1.5"')}</div><h3>${esc(m.title)}</h3><p>${esc(m.blurb || '')}</p><div class="meta"><span>${n} aulas · ${fmtTime(mins)}</span><span>${d ? Math.round(d / n * 100) + '%' : ''}</span></div>${d ? `<div class="meter"><i style="width:${d / n * 100}%"></i></div>` : ''}</a>`;
}
function renderHome() {
  const intro = X.intro || {};
  const feats = [
    ['layers', 'Diagramas que se movem', 'Cada aula percorre uma arquitetura passo a passo: a requisição andando, a falha acontecendo, a solução entrando.'],
    ['activity', 'Simulações para testar', 'Dispare duas compras ao mesmo tempo, derrube o gateway, fique offline. Veja o problema antes de decorar a resposta.'],
    ['mic', 'A resposta de entrevista', 'Toda aula termina com o que dizer ao Tech Lead, escondida até você tentar responder sozinho.']
  ];
  $('#app').innerHTML = `<div class="page">
    <section class="hero">
      <span class="eyebrow">Node.js · React · React Native</span>
      <h1>Entrevista técnica.<br><span>Sem decoreba.</span></h1>
      <p class="lead">${esc(intro.lead || '')}</p>
      <div class="ctas"><a class="btn primary" href="#${ACTIVE || 'trilhas'}">${ACTIVE ? 'Continuar ' + esc(TR_BY[ACTIVE].title) : 'Escolher trilha'}</a><a class="btn ghost" href="#simulado">Fazer o simulado ›</a></div>
    </section>

    <section class="block">
      <div class="sec-head sec-center"><div><h2>Escolha sua trilha.</h2><p>O nível da vaga define o que aparece em cada uma.</p></div></div>
      <div class="lvl-center">${levelSeg()}</div>
      <div class="tiles">${TR.map(trackCard).join('')}</div>
    </section>

    <section class="features">${feats.map(f => `<div class="feat"><span class="fi-ic">${icon(f[0], 20)}</span><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</section>

    <section class="block">
      <div class="sec-head"><div><h2>Toda resposta em quatro tempos.</h2><p>Não fique só na definição. Estruture assim:</p></div></div>
      <div class="formula">${(X.formula || []).map((f, i) => `<div class="f"><b>${i + 1}</b><span>${esc(f.t)}</span><small>${esc(f.s)}</small></div>`).join('')}</div>
    </section>

    ${X.focus ? `<section class="block"><div class="sec-head"><div><h2>Pouco tempo?</h2><p>${esc(X.focus.text)}</p></div></div><div class="wg-row">${X.focus.ids.map(id => BY_ID[id] ? `<a class="btn" href="#${id}">${esc(BY_ID[id].title)}</a>` : '').join('')}</div></section>` : ''}

    <section class="block">
      <div class="sec-head"><div><h2>Todos os cursos.</h2><p>${LESSONS.length} aulas organizadas por assunto. O progresso fica salvo neste navegador.</p></div></div>
      <div class="mods">${C.modules.map(modCard).join('')}</div>
    </section>

    <section class="block">
      <div class="sec-head"><div><h2>Perguntas que caem.</h2><p>Um Tech Lead costuma apresentar um cenário em vez de pedir uma definição.</p></div></div>
      <div class="qgrid">${(X.questions || []).map(q => `<div class="qcard"><div class="q">${esc(q.q)}</div><div class="a">${esc(q.a)}</div>${q.id && BY_ID[q.id] ? `<a href="#${q.id}">Ver a aula ›</a>` : ''}</div>`).join('')}</div>
    </section>

    ${X.closing ? `<section class="hero" style="padding:24px 0 0"><p class="lead" style="max-width:46ch;color:var(--ink);font-size:clamp(20px,2.4vw,28px);font-weight:600;letter-spacing:-.02em">${esc(X.closing)}</p></section>` : ''}
  </div>`;
}
function trackCard(t) {
  const ids = trackIds(t), d = ids.filter(id => DONE.has(id)).length;
  return `<a class="tile" style="--lc:${tColor(t)}" href="#${t.id}" data-track-set="${t.id}">
    <span class="kick">${ACTIVE === t.id ? 'Sua trilha' : esc(t.stack.join(' · '))}</span>
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.blurb)}</p>
    <div class="links"><span class="btn primary sm">${d ? 'Continuar' : 'Começar'}</span><span class="link">Ver conteúdo ›</span></div>
    <span class="figure">${icon(t.icon, 38, 'stroke-width="1.5"')}</span>
    <span class="meta">${ids.length} aulas · ${fmtTime(minutesOf(ids))} · ${LEVEL_LABEL[LEVEL]}</span>
    ${d ? `<span class="meter"><i style="width:${d / ids.length * 100}%"></i></span>` : ''}
  </a>`;
}
function tracksSection() {
  return `<div class="lvl-center">${levelSeg()}</div><div class="tiles">${TR.map(trackCard).join('')}</div>`;
}
function renderTracks() {
  $('#app').innerHTML = `<div class="page"><section class="block">
    <section class="hero" style="padding-bottom:0"><span class="eyebrow">Por stack e por nível</span><h1 style="font-size:clamp(36px,5vw,64px)">Trilhas.</h1><p class="lead">Frontend com React, Backend com Node.js, Mobile com React Native ou Full Stack. Escolha o nível da vaga para ver só o que importa.</p></section>
    ${tracksSection()}
  </section></div>`;
}
function renderTrack(t) {
  setTrack(t.id);
  const stages = visibleStages(t), ids = trackIds(t), d = ids.filter(id => DONE.has(id)).length;
  const hidden = t.stages.filter(st => st.level === 'senior');
  const hiddenIds = trackIds(t, hidden).filter(id => !ids.includes(id));
  const nextL = ids.find(id => !DONE.has(id)) || ids[0];
  const nextStage = stages.findIndex(st => st.ids.includes(nextL));
  const pct = ids.length ? Math.round(d / ids.length * 100) : 0;
  const R = 52, CIRC = 2 * Math.PI * R;
  const other = LEVEL === 'jp' ? 'senior' : 'jp';
  const levelMix = ids.reduce((a, id) => (a[BY_ID[id].level] = (a[BY_ID[id].level] || 0) + 1, a), {});
  const row = id => { const l = BY_ID[id]; const dn = DONE.has(id);
    return `<a href="#${id}" class="${dn ? 'done' : ''}"><span class="ic">${icon(dn ? 'check' : 'play', 15)}</span><span class="t">${esc(l.title)}</span><span class="lv lv-${l.level === 'Sênior' ? 's' : l.level === 'Base' ? 'b' : 'p'}">${esc(l.level)}</span><span class="m">${l.minutes || 5} min</span></a>`; };
  $('#app').innerHTML = `<div class="page" style="--lc:${tColor(t)}">
    <section class="course-head">
      <div class="crumbs"><a href="#trilhas">Trilhas</a><span>›</span><span>${esc(t.title)}</span></div>
      <h1>Trilha ${esc(t.title)}</h1>
      <p class="lead">${esc(t.blurb)}</p>
      <div class="metaline"><span><b>${ids.length}</b> aulas</span><span><b>${fmtTime(minutesOf(ids))}</b> de conteúdo</span><span><b>${stages.length}</b> seções</span>${Object.entries(levelMix).map(([k, v]) => `<span class="lv lv-${k === 'Sênior' ? 's' : k === 'Base' ? 'b' : 'p'}">${v} ${esc(k)}</span>`).join('')}</div>
      <div class="wg-row" style="margin-top:6px"><span class="eyebrow">Nível da vaga</span>${levelSeg()}</div>
    </section>
    <div class="course-grid">
      <div class="course-main">
        <div class="learn-box">
          <h2>O que esperam de ${LEVEL_LABEL[LEVEL]}</h2>
          <ul>${t.expect[LEVEL].map(x => `<li>${icon('check', 17)}<span>${esc(x)}</span></li>`).join('')}</ul>
          <p class="other">${LEVEL === 'jp' ? 'Para Sênior, também esperam: ' : 'Base que você já precisa dominar: '}${t.expect[other].map(esc).join('; ')}.</p>
        </div>
        <div><span class="eyebrow">Tecnologias</span><div class="chips" style="margin-top:8px">${t.stack.map(x => `<span>${esc(x)}</span>`).join('')}</div></div>
        <div style="display:grid;gap:14px">
          <div class="curr-head"><div><h2>Conteúdo da trilha</h2><p>${stages.length} seções · ${ids.length} aulas · ${fmtTime(minutesOf(ids))} no total</p></div><button class="btn ghost sm" id="toggleAll" type="button">Expandir todas as seções</button></div>
          <div class="curr">
            ${stages.map((st, i) => `<details ${i === Math.max(0, nextStage) ? 'open' : ''}><summary><span class="chev">${icon('chevR', 16)}</span><span>${esc(st.title)}</span>${st.level === 'senior' ? '<span class="tag conceito">Sênior</span>' : ''}<span class="s-meta">${st.ids.filter(id => DONE.has(id)).length}/${st.ids.length} · ${fmtTime(minutesOf(st.ids))}</span></summary><div class="rows">${st.ids.map(row).join('')}</div></details>`).join('')}
            ${LEVEL === 'jp' && hidden.length ? `<details class="locked"><summary><span class="chev">${icon('lock', 15)}</span><span>Mais ${hidden.length} seções no nível Sênior</span><span class="s-meta">${hiddenIds.length} aulas</span></summary><div class="rows" style="padding:8px 20px 16px;gap:8px"><p class="muted" style="font-size:14px">${hidden.map(h => esc(h.title)).join(' · ')}</p><button class="btn sm" data-lv="senior" type="button" style="justify-self:start">Ver como Sênior</button></div></details>` : ''}
          </div>
        </div>
      </div>
      <aside class="buy">
        <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="60" cy="60" r="${R}" fill="none" stroke="var(--lc)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${CIRC.toFixed(1)}" stroke-dashoffset="${(CIRC * (1 - pct / 100)).toFixed(1)}"/></svg><b>${pct}%</b><small>${d} de ${ids.length}</small></div>
        <a class="btn primary" href="#${nextL}">${d ? 'Continuar' : 'Começar'}</a>
        <p class="muted" style="font-size:13px;text-align:center;margin-top:-6px">Próxima: ${esc(BY_ID[nextL].title)}</p>
        <a class="btn" href="#simulado">Fazer o simulado</a>
        <div style="display:grid;gap:10px"><h3>Esta trilha inclui</h3><ul>
          <li>${icon('play', 16)} ${ids.length} aulas com diagramas passo a passo</li>
          <li>${icon('activity', 16)} ${ids.filter(id => (BY_ID[id].steps || []).some(s => s.scene && s.scene.type === 'widget')).length} simulações interativas</li>
          <li>${icon('code', 16)} Código e tabelas para revisar</li>
          <li>${icon('mic', 16)} Resposta de entrevista em cada aula</li>
          <li>${icon('cards', 16)} Simulado com flashcards</li>
        </ul></div>
      </aside>
    </div>
  </div>`;
  const tg = $('#toggleAll');
  if (tg) tg.onclick = () => { const ds = $$('.curr details:not(.locked)'); const open = ds.some(x => !x.open); ds.forEach(x => x.open = open); tg.textContent = open ? 'Recolher todas as seções' : 'Expandir todas as seções'; };
}

function renderResumo() {
  $('#app').innerHTML = `<div class="page"><section class="sheet block">
    <div class="sec-head"><div><span class="eyebrow">Revisão em uma página</span><h2 style="font-size:22px;margin-top:6px">Resumo rápido</h2><p>Os tópicos da primeira resposta da conversa: o assunto e o que você poderia falar. Clique no assunto para abrir a lição detalhada.</p></div></div>
    ${(X.summary || []).map(g => `<div class="res-sec"><h3>${icon(g.icon || 'box', 16)} ${esc(g.title)}</h3>${tableBox({ head: ['Assunto', 'O que você poderia falar'], rows: g.rows.map(r => [lessonLink(r[2], esc(r[0])), esc(r[1])]) }).replace('class="tbl-wrap"', 'class="tbl-wrap" style="width:100%"')}</div>`).join('')}
  </section></div>`;
}
function renderQuiz() {
  const all = X.flashcards || [];
  const t = ACTIVE && TR_BY[ACTIVE];
  const tIds = t ? new Set(trackIds(t)) : null;
  let mode = t ? 'trilha' : 'todas';
  const draw = () => {
    const cards = mode === 'trilha' && tIds ? all.filter(c => tIds.has(c.id)) : all;
    let seen = new Set();
    $('#app').innerHTML = `<div class="page"><section class="block">
      <div class="sec-head"><div><span class="eyebrow">Simulado</span><h2 style="margin-top:6px">Flashcards de entrevista</h2><p>Tente responder em voz alta antes de virar o cartão.</p></div><div class="wg-row">${t ? `<div class="seg" role="group" aria-label="Filtro"><button type="button" data-f="trilha" class="${mode === 'trilha' ? 'on' : ''}">Trilha ${esc(t.title)}</button><button type="button" data-f="todas" class="${mode === 'todas' ? 'on' : ''}">Todas</button></div>` : ''}<span class="pill" id="fcCount">0/${cards.length}</span><button class="btn sm" id="fcReset">Reiniciar</button></div></div>
      <div class="flash">${cards.map((c, i) => `<button class="fc" data-i="${i}" aria-label="Pergunta ${i + 1}: ${esc(c.q)}"><div class="in"><div class="face front"><span class="num">PERGUNTA ${String(i + 1).padStart(2, '0')}</span><div class="qq">${esc(c.q)}</div><span class="hint">Toque para ver a resposta</span></div><div class="face back"><span class="num">RESPOSTA</span><div class="aa">${esc(c.a)}</div>${c.id && BY_ID[c.id] ? `<span class="hint">Aula: ${esc(BY_ID[c.id].title)}</span>` : ''}</div></div></button>`).join('')}</div>
    </section></div>`;
    const upd = () => $('#fcCount').textContent = `${seen.size}/${cards.length}`;
    $$('.fc').forEach(b => b.onclick = () => { b.classList.toggle('flip'); seen.add(+b.dataset.i); upd(); });
    $('#fcReset').onclick = () => { seen = new Set(); $$('.fc').forEach(b => b.classList.remove('flip')); upd(); };
    $$('[data-f]').forEach(b => b.onclick = () => { mode = b.dataset.f; draw(); });
  };
  draw();
}
function renderPlan() {
  const groups = X.plan || [];
  const all = groups.flatMap(g => g.items);
  let checked = new Set(store.get('plan', []));
  $('#app').innerHTML = `<div class="page"><section class="sheet block">
    <div class="sec-head"><div><span class="eyebrow">Ordem de prioridade</span><h2 style="font-size:22px;margin-top:6px">Plano de estudo para hoje</h2><p>${esc(X.planIntro || '')}</p></div><span class="pill green" id="plPct">0%</span></div>
    <div class="bigbar"><i id="plBar" style="width:0"></i></div>
    <div class="plan-cols">${groups.map(g => `<div class="card plan-col"><h3><span class="tag ${g.tag}">${esc(g.badge)}</span></h3><p class="muted" style="font-size:11.5px">${esc(g.title)}</p>${g.items.map(it => `<label class="chk" for="pl-${it.k}"><input type="checkbox" id="pl-${it.k}" data-k="${it.k}"><span>${esc(it.t)}</span>${it.id && BY_ID[it.id] ? `<a href="#${it.id}" onclick="event.stopPropagation()">abrir</a>` : ''}</label>`).join('')}</div>`).join('')}</div>
    <p class="muted" id="plTxt" style="font-size:12px"></p>
  </section></div>`;
  const upd = () => {
    $$('.chk input').forEach(i => { i.checked = checked.has(i.dataset.k); i.closest('.chk').classList.toggle('on', i.checked); });
    const p = all.length ? Math.round(checked.size / all.length * 100) : 0;
    $('#plPct').textContent = p + '%'; $('#plBar').style.width = p + '%';
    $('#plTxt').textContent = `${checked.size} de ${all.length} grupos de assuntos revisados.`;
  };
  $$('.chk input').forEach(i => i.onchange = () => { i.checked ? checked.add(i.dataset.k) : checked.delete(i.dataset.k); store.set('plan', [...checked]); upd(); });
  upd();
}
function renderSenior() {
  const s = X.senior || {};
  $('#app').innerHTML = `<div class="page"><section class="sheet block">
    <div class="sec-head"><div><span class="eyebrow">Como estruturar suas respostas</span><h2 style="font-size:22px;margin-top:6px">Responder como Sênior</h2><p>${esc(s.lead || '')}</p></div></div>
    <p style="font-weight:700">${esc(s.question || '')}</p>
    <div class="say"><div class="cmp tone-rust"><h4>${icon('x', 15)} Resposta superficial</h4><p>${esc(s.bad || '')}</p></div><div class="cmp tone-green"><h4>${icon('check', 15)} Resposta mais madura</h4><p>${esc(s.good || '')}</p></div></div>
    <p class="md" style="max-width:75ch">${s.after || ''}</p>
    <div><span class="eyebrow">Guarde esta sequência para amanhã</span><div style="margin-top:12px">${flowBox({ items: (X.sequence || []).map((t, i) => ({ t, tone: ['rust', 'orange', 'green', 'blue', 'violet'][i] || 'paper' })) })}</div></div>
    ${s.experience ? `<div class="note green"><div class="t">Use sua experiência</div><div>${s.experience}</div></div>` : ''}
    ${s.disclaimer ? `<p class="muted" style="font-size:11.5px">${esc(s.disclaimer)}</p>` : ''}
  </section></div>`;
}
const PAGES = {
  inicio: { title: 'Início', icon: 'home', render: renderHome },
  trilhas: { title: 'Trilhas', icon: 'branch', render: renderTracks },
  resumo: { title: 'Resumo rápido', icon: 'list', render: renderResumo },
  simulado: { title: 'Simulado', icon: 'cards', render: renderQuiz },
  plano: { title: 'Plano de estudo', icon: 'check', render: renderPlan },
  senior: { title: 'Responder como Sênior', icon: 'mic', render: renderSenior }
};

/* =========================================================
   Navegação, busca, progresso
   ========================================================= */
let openMods = new Set(store.get('openMods', []));
function renderNav() {
  const h = location.hash.slice(1) || 'inicio';
  const active = BY_ID[h];
  if (active && !ACTIVE) openMods.add(active.module.id);
  $('#nav').innerHTML = `<div class="nav-links">${Object.entries(PAGES).map(([k, p]) => `<a class="nav-link ${h === k ? 'active' : ''}" href="#${k}">${icon(p.icon, 15)} ${p.title}</a>`).join('')}</div>
  <div class="trk-box">
    <label class="eyebrow" for="trackSel">Trilha</label>
    <select id="trackSel"><option value="">Todas as lições, por assunto</option>${TR.map(t => `<option value="${t.id}" ${ACTIVE === t.id ? 'selected' : ''}>${esc(t.title)} · ${esc(t.stack[0])}</option>`).join('')}</select>
    ${levelSeg()}
  </div>
  ${ACTIVE ? (() => { const t = TR_BY[ACTIVE]; return `<a class="nav-link ${h === t.id ? 'active' : ''}" href="#${t.id}">${icon(t.icon, 15)} Visão da trilha</a>` + visibleStages(t).map((st, i) => {
    const dn = st.ids.filter(id => DONE.has(id)).length;
    const key = t.id + ':' + i;
    return `<div class="nav-mod ${openMods.has(key) || st.ids.includes(h) ? 'open' : ''}" data-m="${key}" style="--lc:${tColor(t)}"><button aria-expanded="${openMods.has(key) || st.ids.includes(h)}"><span class="chev">${icon('chevR', 13)}</span><span class="n">${i + 1}</span><span>${esc(st.title)}${st.level === 'senior' ? ' <span class="tag conceito" style="height:17px;font-size:8.5px;padding:0 5px">SÊNIOR</span>' : ''}</span><span class="c">${dn}/${st.ids.length}</span></button>
    <ul>${st.ids.map(id => `<li><a href="#${id}" class="${id === h ? 'active' : ''} ${DONE.has(id) ? 'done' : ''}"><span class="dot"></span>${esc(BY_ID[id].title)}</a></li>`).join('')}</ul></div>`; }).join(''); })() : `<div class="eyebrow" style="padding:4px 8px 2px;color:var(--muted)">${LESSONS.length} lições</div>
  ${C.modules.map(m => {
    const d = m.lessons.filter(l => DONE.has(l.id)).length;
    return `<div class="nav-mod ${openMods.has(m.id) ? 'open' : ''}" data-m="${m.id}" style="--lc:${mColor(m)}"><button aria-expanded="${openMods.has(m.id)}"><span class="chev">${icon('chevR', 13)}</span><span class="n">${esc(m.num)}</span><span>${esc(m.title)}</span><span class="c">${d}/${m.lessons.length}</span></button>
    <ul>${m.lessons.map(l => `<li><a href="#${l.id}" class="${l.id === h ? 'active' : ''} ${DONE.has(l.id) ? 'done' : ''}"><span class="dot"></span>${esc(l.title)}</a></li>`).join('')}</ul></div>`;
  }).join('')}`}`;
  $('#trackSel').onchange = e => { setTrack(e.target.value); if (e.target.value) location.hash = e.target.value; else route(); };
  $$('.nav-mod > button').forEach(b => b.onclick = () => {
    const id = b.parentElement.dataset.m;
    openMods.has(id) ? openMods.delete(id) : openMods.add(id);
    store.set('openMods', [...openMods]);
    b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', openMods.has(id));
  });
  $$('#nav a').forEach(a => a.addEventListener('click', closeNav));
}
function updateProgress() {
  const n = LESSONS.length, d = DONE.size;
  $('#progTxt').textContent = `${d}/${n}`;
  $('#progBar').style.width = (n ? d / n * 100 : 0) + '%';
}
const openNav = () => { $('#nav').classList.add('open'); $('#navBackdrop').classList.add('open'); };
const closeNav = () => { $('#nav').classList.remove('open'); $('#navBackdrop').classList.remove('open'); };
$('#menuBtn').onclick = openNav;
$('#navBackdrop').onclick = closeNav;

// busca
const SEARCH = [
  ...Object.entries(PAGES).map(([k, p]) => ({ id: k, title: p.title, where: 'Página', text: p.title })),
  ...TR.map(t => ({ id: t.id, title: 'Trilha ' + t.title, where: 'Trilha · ' + t.stack.join(', '), text: t.title + ' ' + t.stack.join(' ') + ' ' + t.blurb })),
  ...LESSONS.map(l => ({ id: l.id, title: l.title, where: `${l.module.num}. ${l.module.title}`, text: [l.title, l.en, l.subtitle, ...(l.learn || []), ...(l.steps || []).map(s => s.title + ' ' + (s.text || '').replace(/<[^>]+>/g, ' '))].join(' ') }))
];
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
SEARCH.forEach(s => { s.n = norm(s.text); s.nt = norm(s.title); });
let sel = 0, results = [];
function doSearch() {
  const q = norm($('#searchInput').value.trim());
  const box = $('#searchResults');
  if (!q) { box.hidden = true; return; }
  results = SEARCH.map(s => ({ s, sc: s.nt.includes(q) ? 3 : s.n.includes(q) ? 1 : 0 })).filter(r => r.sc).sort((a, b) => b.sc - a.sc).slice(0, 8).map(r => r.s);
  sel = 0;
  box.innerHTML = results.length ? results.map((r, i) => `<button data-id="${r.id}" class="${i === sel ? 'sel' : ''}"><b>${esc(r.title)}</b><small>${esc(r.where)}</small></button>`).join('') : `<div class="empty">Nada encontrado para "${esc($('#searchInput').value)}".</div>`;
  box.hidden = false;
  $$('button', box).forEach(b => b.onmousedown = e => { e.preventDefault(); go(b.dataset.id); });
}
function go(id) { location.hash = id; $('#searchInput').value = ''; $('#searchResults').hidden = true; $('#searchInput').blur(); }
$('#searchInput').addEventListener('input', doSearch);
$('#searchInput').addEventListener('blur', () => setTimeout(() => $('#searchResults').hidden = true, 120));
$('#searchInput').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % Math.max(1, results.length); $$('#searchResults button').forEach((b, i) => b.classList.toggle('sel', i === sel)); }
  if (e.key === 'Enter' && results[sel]) go(results[sel].id);
  if (e.key === 'Escape') { $('#searchInput').value = ''; $('#searchResults').hidden = true; $('#searchInput').blur(); }
});

document.addEventListener('click', e => {
  const lv = e.target.closest('[data-lv]');
  if (lv) { setLevel(lv.dataset.lv); const keepScroll = window.scrollY; route(); window.scrollTo(0, keepScroll); return; }
  const ts = e.target.closest('[data-track-set]');
  if (ts) setTrack(ts.dataset.trackSet);
});

// teclado
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); const si = $('#searchInput'); if (getComputedStyle($('#searchBox')).display === 'none') openNav(); else si.focus(); return; }
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (!cur.lesson || !$('#scene')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); $('#nextBtn').click(); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); goStep(cur.step - 1); }
  else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) goStep(cur.step, true);
});

// tema
(function theme() {
  const saved = store.get('theme', null);
  document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
  $('#themeBtn').onclick = () => {
    const curT = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nx = curT === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nx); store.set('theme', nx);
  };
})();

// rotas
function route() {
  const h = location.hash.slice(1) || 'inicio';
  if (cleanupFn) { try { cleanupFn(); } catch (e) {} cleanupFn = null; }
  cur.lesson = null;
  try {
    if (BY_ID[h]) { renderLesson(BY_ID[h]); document.title = `${BY_ID[h].title} · Colinha.dev`; }
    else if (TR_BY[h]) { renderTrack(TR_BY[h]); document.title = `Trilha ${TR_BY[h].title} · Colinha.dev`; }
    else if (PAGES[h]) { PAGES[h].render(); document.title = h === 'inicio' ? 'Colinha.dev · revisão tech para entrevistas' : `${PAGES[h].title} · Colinha.dev`; }
    else { renderHome(); }
  } catch (e) {
    console.error(e);
    $('#app').innerHTML = `<div class="sheet block"><h2>Não foi possível abrir esta página</h2><p class="muted">${esc(e.message)}</p><a class="btn" href="#inicio">Voltar ao início</a></div>`;
  }
  renderNav();
  $('#shell').classList.toggle('wide-page', !BY_ID[h]);
  $$('#toplinks a').forEach(a => a.classList.toggle('on', a.dataset.p === h || (a.dataset.p === 'trilhas' && !!TR_BY[h])));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
window.addEventListener('hashchange', route);
updateProgress();
route();
})();
