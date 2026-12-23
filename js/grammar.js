// Розділ «Граматика»: уроки, тренажер дієслів, таблиці, числа
import { h, icon, clear, toast, plural, tile, stripAcc, norm, dayStart } from './util.js';
import * as store from './store.js';
import { memory } from './srs.js';
import { LESSONS, LEVELS, exercises } from '../data/grammar.js';
import { VERBS } from '../data/verbs.js';
import { conj, TENSES, PERSONS, gerund, participle, isIrregular, tensePt } from './conj.js';
import { startSession, grammarTasks, verbTasks, numTasks } from './study.js';
import { sndBtn } from './words.js';
import { speak, canSpeak } from './speech.js';
import { refresh, go } from './app.js';

const { get, set } = store;

/** Рівень засвоєння теми 0…4 — від нього залежить візерунок плитки */
export function lessonLevel(id) {
  const g = get('g:' + id);
  if (!g?.s) return 0;
  return g.s.s >= 30 ? 4 : g.s.s >= 10 ? 3 : g.acc >= 0.9 || (g.s.reps >= 2 && g.acc >= 0.65) ? 2 : 1;
}
const LV_UK = ['Ще не починали', 'Знайомо', 'Засвоюється', 'Добре', 'Міцно'];
export const nextLesson = () => LESSONS.find((l) => !get('g:' + l.id)?.s && (set().level === 'A1' || l.lvl !== 'A1' ) && (set().level !== 'B1' || l.lvl === 'B1')) || LESSONS.find((l) => !get('g:' + l.id)?.s);

export function pageGrammar(root, [sub, arg]) {
  if (sub === 'l') return pageLesson(root, arg);
  if (sub === 'verbs') return pageVerbs(root, arg);
  if (sub === 'numbers') return pageNumbers(root);
  root.append(h('div.page-head', h('h1', 'Граматика')),
    h('div.tools',
      h('a.tool', { href: '#/grammar/verbs' }, icon('table'), h('b', 'Дієслова'), h('span', 'Тренажер і таблиці')),
      h('a.tool', { href: '#/grammar/numbers' }, icon('num'), h('b', 'Числа'), h('span', 'На слух і письмово'))));
  const end = dayStart(1);
  for (const L of LEVELS) {
    const ls = LESSONS.filter((l) => l.lvl === L.id), done = ls.filter((l) => get('g:' + l.id)?.s).length;
    root.append(h('div.lvl-head', h('h2', `${L.id} · ${L.title}`), h('span.muted.sm', `${done} з ${ls.length}`)), h('p.muted', L.sub),
      h('div.lessons', ls.map((l) => {
        const v = lessonLevel(l.id), g = get('g:' + l.id), due = g?.s && g.s.due < end;
        return h('a.lesson', { href: '#/grammar/l/' + l.id }, tile(v, LV_UK[v]), h('div', h('b', l.title), h('span', { lang: /[а-яіїє]/i.test(l.sub) ? 'uk' : 'pt' }, l.sub)), due && h('span.badge.due', 'Повторити'));
      })));
  }
}

/* ---------- розмітка теорії ---------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inl = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b lang="pt">$1</b>').replace(/\*(.+?)\*/g, '<i lang="pt">$1</i>');
export function renderTheory(text, region) {
  const out = h('div.theory');
  let tbl = null, ul = null;
  for (let l of text.trim().split('\n')) {
    const m = /^@(pt|br) /.exec(l);
    if (m) { if (m[1] !== region) continue; l = l.slice(4); }
    if (!l.trim()) continue;
    if (l[0] !== '|') tbl = null;
    if (!l.startsWith('- ')) ul = null;
    if (l[0] === '|') {
      const head = l[1] === '!', cells = l.slice(head ? 2 : 1).split('|').map((c) => c.trim());
      if (!tbl || head) { tbl = h('table'); out.append(h('div.tbl', tbl)); }
      if (head && cells.every((c) => !c)) continue;
      tbl.append(h('tr', cells.map((c, i) => h(head ? 'th' : 'td', { html: inl(c) }))));
    } else if (l.startsWith('# ')) out.append(h('h3', { html: inl(l.slice(2)) }));
    else if (l.startsWith('= ')) {
      const [, pt, uk] = /^(.*?) — ((?:— )?[(«]?[А-ЯІЇЄҐа-яіїєґ].*)$/u.exec(l.slice(2)) || [null, l.slice(2), ''];
      out.append(h('div.ex-line', canSpeak() && sndBtn(pt.replace(/— /g, '')), h('span', { lang: 'pt' }, pt), h('small', uk)));
    } else if (l.startsWith('> ')) out.append(h('p.tip', { html: inl(l.slice(2)) }));
    else if (l.startsWith('! ')) out.append(h('p.warn', { html: inl(l.slice(2)) }));
    else if (l.startsWith('- ')) { if (!ul) { ul = h('ul'); out.append(ul); } ul.append(h('li', { html: inl(l.slice(2)) })); } else out.append(h('p', { html: inl(l) }));
  }
  return out;
}

function pageLesson(root, id) {
  const i = LESSONS.findIndex((l) => l.id === id), l = LESSONS[i];
  if (!l) return go('#/grammar');
  const reg = set().region, v = lessonLevel(id), g = get('g:' + id), n = exercises(l, reg).length, nx = LESSONS[i + 1];
  const start = () => startSession(grammarTasks(l), { title: l.title, onDone: refresh });
  root.append(h('a.crumb', { href: '#/grammar' }, icon('back'), 'Граматика'),
    h('div.page-head.les', h('div', h('h1', l.title), h('p.muted', l.sub)), h('div.les-tile', tile(v), h('small', LV_UK[v]))),
    g?.s && h('p.muted.sm', `Минулого разу правильно ${Math.round((g.acc || 0) * 100)}%. `, g.s.due <= Date.now() ? 'Час повторити.' : `Наступне повторення — ${new Date(g.s.due).toLocaleDateString('uk', { day: 'numeric', month: 'long' })}.`),
    renderTheory(l.theory, reg),
    h('div.les-foot', h('button.btn.big', { onclick: start }, `Вправи · ${n}`), nx && h('a.btn.ghost', { href: '#/grammar/l/' + nx.id }, 'Далі: ' + nx.title)));
}

/* ---------- дієслова ---------- */
const VS = { tenses: ['pres'], kind: 'all', q: '', open: 'ser' };
function pageVerbs(root, inf) {
  if (inf) VS.open = decodeURIComponent(inf);
  const reg = set().region;
  const chips = h('div.chips');
  const drawChips = () => clear(chips).append(...Object.keys(TENSES).map((t) => h('button.chip', { class: VS.tenses.includes(t) ? 'on' : '', 'aria-pressed': String(VS.tenses.includes(t)), title: TENSES[t].hint, onclick: () => {
    VS.tenses = VS.tenses.includes(t) ? VS.tenses.filter((x) => x !== t) : [...VS.tenses, t];
    if (!VS.tenses.length) VS.tenses = [t];
    drawChips();
  } }, TENSES[t].uk)));
  drawChips();
  const kind = h('select', { onchange: () => { VS.kind = kind.value; }, 'aria-label': 'Які дієслова' }, [['all', 'Усі дієслова'], ['reg', 'Лише правильні'], ['irr', 'Лише неправильні']].map(([a, t]) => h('option', { value: a, selected: a === VS.kind }, t)));
  const run = (typing) => startSession(verbTasks({ tenses: VS.tenses, kind: VS.kind, n: 15, typing }), { title: 'Дієслова', onDone: refresh });
  const res = h('div.vlist'), table = h('div');
  const q = h('input', { type: 'search', placeholder: 'Знайти: fazer або робити', value: VS.q, 'aria-label': 'Пошук дієслова', autocapitalize: 'none', oninput: () => { VS.q = q.value; drawList(); } });
  const drawList = () => {
    const k = stripAcc(norm(VS.q));
    const l = VERBS.filter((v) => !k || stripAcc(v.inf).startsWith(k) || norm(v.uk).includes(norm(VS.q)));
    clear(res).append(...l.slice(0, k ? 30 : 24).map((v) => h('button.chip', { lang: 'pt', class: v.inf === VS.open ? 'on' : '', title: v.uk, onclick: () => { VS.open = v.inf; drawList(); drawTable(); } }, v.inf)));
    if (!l.length && /^[a-zà-ú]{2,}(ar|er|ir)$/i.test(VS.q.trim())) {
      const w = VS.q.trim().toLowerCase();
      res.append(h('button.chip', { lang: 'pt', onclick: () => { VS.open = w; drawTable(); } }, `Відмінити ${w} за правилами`));
    } else if (!l.length) res.append(h('span.muted', 'Такого дієслова в таблицях немає. Введіть інфінітив — відмінимо за правилами.'));
  };
  const drawTable = () => {
    const i = VS.open, v = VERBS.find((x) => x.inf === i);
    clear(table).append(h('div.v-title', h('h2', { lang: 'pt' }, i, sndBtn(i)), h('p.muted', v ? v.uk : 'Відмінено за загальними правилами: якщо дієслово неправильне, форми можуть відрізнятися'),
      h('p.sm', 'Герундій ', h('b', { lang: 'pt' }, gerund(i)), ' · дієприкметник ', h('b', { lang: 'pt' }, participle(i)), isIrregular(i) ? ' · неправильне' : '')),
    h('div.vgrid', Object.keys(TENSES).map((t) => {
      const f = conj(i, t, reg);
      return h('div.vt', h('h3', { lang: 'pt' }, tensePt(t, reg)), h('small', TENSES[t].uk), h('table', f.map((x, p) => (x === '—' || (reg === 'br' && p === 1) ? null : h('tr', h('td', PERSONS[p].split(' ')[0]), h('td', { lang: 'pt' }, h('button.link', { onclick: () => speak(x) }, x)))))));
    })));
  };
  drawList(); drawTable();
  root.append(h('a.crumb', { href: '#/grammar' }, icon('back'), 'Граматика'), h('h1', 'Дієслова'),
    h('section.card', h('h2', 'Тренажер'), h('p.muted', 'Оберіть часи. Форми, у яких ви помиляєтеся, випадатимуть частіше.'), chips,
      h('div.row.wrap', kind, h('button.btn', { onclick: () => run(true) }, 'Писати форми'), h('button.btn.ghost', { onclick: () => run(false) }, 'Обирати з варіантів')), weak(reg)),
    h('h2.mt', 'Таблиці'), h('div.search', icon('search'), q), res, table);
}
function weak(reg) {
  const m = get('v:stats')?.m;
  if (!m) return null;
  const by = {};
  for (const [k, [ok, n]] of Object.entries(m)) { const t = k.split('.')[0]; (by[t] ||= [0, 0]); by[t][0] += ok; by[t][1] += n; }
  const rows = Object.entries(by).filter(([, [, n]]) => n >= 5);
  if (!rows.length) return null;
  return h('div.vstat', rows.map(([t, [ok, n]]) => h('div', h('span', TENSES[t].uk), h('div.meter', h('i', { style: `width:${(ok / n) * 100}%` })), h('small', Math.round((ok / n) * 100) + '%'))));
}

/* ---------- числа ---------- */
function pageNumbers(root) {
  const opt = [[20, '0–20', 'Перші двадцять'], [100, '0–100', 'Ціни, вік, автобуси'], [1000, '0–1000', 'Оренда й адреси'], [9999, '0–9999', 'Роки та великі суми']];
  root.append(h('a.crumb', { href: '#/grammar' }, icon('back'), 'Граматика'), h('h1', 'Числа'),
    h('p', 'Знати числа й розчути ціну на касі — різні навички. Тут тренуємо обидві: слухаєте й записуєте цифрами або пишете словами.'),
    h('div.tools', opt.map(([n, t, d]) => h('button.tool', { onclick: () => startSession(numTasks(n), { title: 'Числа', onDone: refresh }) }, h('b.num', t), h('span', d)))),
    h('div.theory', h('h3', 'Як складати'), h('ul', h('li', 'Між сотнями, десятками й одиницями завжди ', h('b', { lang: 'pt' }, 'e'), ': 245 — ', h('i', { lang: 'pt' }, 'duzentos e quarenta e cinco'), '.'),
      h('li', 'Рівно сто — ', h('b', { lang: 'pt' }, 'cem'), ', а 101 — ', h('i', { lang: 'pt' }, 'cento e um'), '.'), h('li', 'Тисяча — просто ', h('b', { lang: 'pt' }, 'mil'), ', без «одна».'),
      h('li', '1 і 2, а також сотні від 200 мають рід: ', h('i', { lang: 'pt' }, 'duas casas, duzentas pessoas'), '.'))));
}
