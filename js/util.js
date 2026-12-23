// Дрібні помічники: DOM, рядки, дати, перевірка відповідей

export function h(tag, props, ...kids) {
  const m = tag.split(/(?=[.#])/);
  const el = document.createElement(m[0] || 'div');
  for (const p of m.slice(1)) p[0] === '.' ? el.classList.add(p.slice(1)) : (el.id = p.slice(1));
  if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) {
    kids.unshift(props);
    props = null;
  }
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') String(v).split(/\s+/).filter(Boolean).forEach((c) => el.classList.add(c));
    else if (k === 'html') el.innerHTML = v; // тільки для власного, довіреного вмісту
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'value') el.value = v;
    else if (k === 'checked' || k === 'disabled' || k === 'selected') el[k] = !!v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  // щоб «умова && елемент» працювало і в append: false та null пропускаємо, масиви розгортаємо
  el.append = (...k) => add(el, k);
  return el;
}
function add(el, kids) {
  for (const k of kids) {
    if (k == null || k === false || k === true) continue;
    if (Array.isArray(k)) add(el, k);
    else el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}
export const $ = (s, r = document) => r.querySelector(s);
export const clear = (el) => { el.replaceChildren(); return el; };

/* ---------- випадковість ---------- */
export const rnd = (n) => Math.floor(Math.random() * n);
export const pick = (a) => a[rnd(a.length)];
export function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export function hash(s) {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return x >>> 0;
}

/* ---------- дати: «день» починається о 4-й ранку ---------- */
const DAY = 864e5, SHIFT = 4 * 36e5;
export function dayKey(ts = Date.now()) {
  const d = new Date(ts - SHIFT);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function dayStart(offset = 0, ts = Date.now()) {
  const d = new Date(ts - SHIFT);
  d.setHours(4, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.getTime();
}
export const daysBetween = (a, b) => Math.max(0, Math.round((dayStart(0, b) - dayStart(0, a)) / DAY));

export function plural(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b === 1) return one;
  if (b > 1 && b < 5) return few;
  return many;
}
export const nWords = (n) => `${n} ${plural(n, 'слово', 'слова', 'слів')}`;
export function fmtIvl(d) {
  if (d < 1) return 'сьогодні';
  if (d < 31) return `${Math.round(d)} ${plural(Math.round(d), 'день', 'дні', 'днів')}`;
  if (d < 365) { const m = Math.round(d / 30.4); return `${m} міс.`; }
  return `${(d / 365).toFixed(1).replace('.', ',')} р.`;
}

/* ---------- португальський текст ---------- */
export const stripAcc = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
export const norm = (s) =>
  String(s || '').normalize('NFC').toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:…«»"“”()¿¡]/g, ' ').replace(/\s+/g, ' ').trim();
export const bare = (pt) => String(pt || '').replace(/^(o|a|os|as)\s+(?=\S)/i, '').replace(/\s*\([^)]*\)/g, '').trim();
export function genderOf(pt) {
  const m = /^(os?|as?)\s+\S/i.exec(pt || '');
  return m ? (m[1][0].toLowerCase() === 'o' ? 'm' : 'f') : '';
}
export const isCyr = (s) => /[а-яіїєґ]/i.test(s);
export const plainEx = (ex) => (ex || '').replace(/[[\]]/g, '');

export function lev(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}

/** Порівнює введене з правильним.
 *  res: exact | accent (забуті діакритики) | article (не той рід) | typo | wrong */
export function check(input, expected, { strict = false } = {}) {
  const got = norm(input);
  if (!got) return { ok: false, res: 'wrong' };
  const vars = String(expected).split('/').map((s) => s.trim()).filter(Boolean);
  let best = { ok: false, res: 'wrong' };
  const rank = { exact: 5, accent: 4, typo: 3, article: 2, wrong: 0 };
  const put = (res, ok) => { if (rank[res] > rank[best.res]) best = { ok, res }; };
  for (const v of vars) {
    const full = norm(v.replace(/\s*\([^)]*\)/g, '')), short = norm(bare(v));
    if (got === full || got === short) return { ok: true, res: 'exact' };
    if (stripAcc(got) === stripAcc(full) || stripAcc(got) === stripAcc(short)) put('accent', true);
    if (full !== short && stripAcc(norm(bare(got))) === stripAcc(short)) put('article', false);
    if (!strict && short.length >= 5) {
      const d = Math.min(lev(stripAcc(got), stripAcc(full)), lev(stripAcc(got), stripAcc(short)));
      if (d === 1) put('typo', true);
    }
  }
  return best;
}

/* ---------- іконки ---------- */
const I = {
  home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  words: '<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2M8 12h5M8 16h3"/>',
  grammar: '<path d="M5 5h14M5 12h8M5 19h14M17 9v6M14 12h6"/>',
  read: '<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
  stats: '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  trash: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.2 4.2 0 0 1 17 18z"/>',
  fire: '<path d="M12 3c1 4 5 5.5 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C11 9 10.500 6 12 3z"/>',
  cards: '<rect x="3.500" y="7" width="11" height="13" rx="2"/><path d="m9 7 1-3 10.500 3-3.500 12-2.500-.7"/>',
  choice: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><path d="m14 16.500 2 2 4-4"/>',
  pen: '<path d="m5 19 1-4L16 5l3 3L9 18zM14 7l3 3"/>',
  ear: '<path d="M7 10a5 5 0 1 1 10 0c0 3.500-3.500 4-3.500 7a3 3 0 0 1-5.500 1.500M10 10.500a2 2 0 1 1 4 0c0 1.500-1.500 1.500-1.500 3"/>',
  pairs: '<path d="M8 7h8M8 7l3-3M8 7l3 3M16 17H8M16 17l-3-3M16 17l-3 3"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  gap: '<path d="M4 12h4M16 12h4M10 17h4M9 7v3M15 7v3"/>',
  num: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M4 15h16"/>',
  table: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M10 10v9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',
  down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  tiles: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',
};
export function icon(name, cls = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'ic ' + cls);
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = I[name] || '';
  return s;
}

/* ---------- плитка азулежу: чим більше праці, тим складніший візерунок ---------- */
export function tile(level = 0, title = '') {
  const L = [
    '',
    '<path d="M0 14A14 14 0 0 0 14 0M26 0A14 14 0 0 0 40 14M40 26A14 14 0 0 0 26 40M14 40A14 14 0 0 0 0 26" class="t-s"/>',
    '<path d="M20 9 31 20 20 31 9 20z" class="t-s"/>',
    '<path d="M20 20C14 15 14 8 20 3c6 5 6 12 0 17zM20 20c5-6 12-6 17 0-5 6-12 6-17 0zM20 20c6 5 6 12 0 17-6-5-6-12 0-17zM20 20c-5 6-12 6-17 0 5-6 12-6 17 0z" class="t-f"/>',
    '<path d="M0 0h9A9 9 0 0 1 0 9zM40 0v9a9 9 0 0 1-9-9zM40 40h-9a9 9 0 0 1 9-9zM0 40v-9a9 9 0 0 1 9 9z" class="t-f"/><circle cx="20" cy="20" r="4.500" class="t-y"/>',
  ];
  const parts = level === 0 ? '' : level === 1 ? L[1] : level === 2 ? L[1] + L[2] : level === 3 ? L[1] + L[3] : L[3] + L[4];
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 40 40');
  s.setAttribute('class', 'tile l' + level);
  s.innerHTML = `<rect width="40" height="40" class="t-b"/>${parts}`;
  if (title) { const t = document.createElementNS('http://www.w3.org/2000/svg', 'title'); t.textContent = title; s.prepend(t); }
  return s;
}

/* ---------- повідомлення, аркуш знизу, підтвердження ---------- */
let toastT;
export function toast(msg, action, fn) {
  $('#toast')?.remove();
  clearTimeout(toastT);
  const t = h('div#toast', { role: 'status' }, h('span', msg), action && h('button', { onclick: () => { t.remove(); fn(); } }, action));
  document.body.append(t);
  toastT = setTimeout(() => t.remove(), action ? 9000 : 3200);
}

export function sheet(title, build, { wide = false } = {}) {
  const prev = document.activeElement;
  const dlg = h('dialog.sheet', { class: wide ? 'wide' : '', 'aria-label': title });
  const close = () => { if (dlg.open) dlg.close(); };
  const body = h('div.sheet-body');
  dlg.append(h('div.sheet-head', h('h2', title), h('button.icon-btn', { 'aria-label': 'Закрити', onclick: close }, icon('x'))), body);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { dlg.remove(); prev?.focus?.({ preventScroll: true }); });
  document.body.append(dlg);
  build(body, close);
  dlg.showModal();
  return close;
}
export function confirmBox(title, text, yes = 'Так', danger = true) {
  return new Promise((res) => {
    let val = false;
    sheet(title, (b, close) => {
      b.append(h('p', text), h('div.row.end',
        h('button.btn.ghost', { onclick: close }, 'Скасувати'),
        h('button.btn', { class: danger ? 'danger' : '', onclick: () => { val = true; close(); } }, yes)));
      b.closest('dialog').addEventListener('close', () => res(val));
    });
  });
}

/** Рядок із літерами, яких немає на українській/англійській клавіатурі */
export function accentBar(getInput) {
  return h('div.accents', { 'aria-label': 'Літери з діакритикою' },
    ['á', 'à', 'â', 'ã', 'ç', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú'].map((c) =>
      h('button', {
        type: 'button', tabindex: '-1',
        onpointerdown: (e) => e.preventDefault(),
        onclick: () => {
          const i = getInput();
          if (!i || i.disabled) return;
          i.setRangeText(c, i.selectionStart ?? i.value.length, i.selectionEnd ?? i.value.length, 'end');
          i.dispatchEvent(new Event('input', { bubbles: true }));
          i.focus();
        },
      }, c)));
}

export function download(name, text, type = 'application/json') {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
