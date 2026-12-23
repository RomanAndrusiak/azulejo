// Рушій занять: черга завдань, усі типи вправ, оцінювання памʼяті
import { h, $, icon, clear, shuffle, pick, rnd, norm, bare, genderOf, plainEx, check, accentBar, plural, nWords, fmtIvl, dayStart, toast, stripAcc, tile } from './util.js';
import * as store from './store.js';
import { rate, preview, memory, status } from './srs.js';
import { speak, stop, canSpeak, canListen, listen } from './speech.js';
import { DECKS, local } from '../data/decks.js';
import { LESSONS, exercises } from '../data/grammar.js';
import { VERBS } from '../data/verbs.js';
import { conj, TENSES, PERSONS, isIrregular, tensePt } from './conj.js';
import { sync } from './sync.js';

const { get, put, set } = store;

/* =============== добір матеріалу =============== */
export const studyable = () => store.words().filter((w) => w.pt && w.uk);
export function dueWords() {
  const end = dayStart(1);
  return studyable().filter((w) => w.s?.reps && w.s.due < end).sort((a, b) => memory(a.s) - memory(b.s));
}
export const freshWords = () => studyable().filter((w) => !w.s?.reps).sort((a, b) => (a.deck ? 1 : 0) - (b.deck ? 1 : 0) || a.c - b.c);
export function newQuota() { return Math.max(0, set().newPerDay - store.dayStat().nw); }
export function dueLessons() {
  const end = dayStart(1);
  return store.all('g').filter((g) => g.s && g.s.due < end && LESSONS.some((l) => l.id === g.id.slice(2)));
}

function wordEx(w) {
  const st = set(), s = w.s?.s || 0, voice = canSpeak(), kb = st.typing, cl = cloze(w);
  const o = [];
  if (s < 4) o.push('uk-pt', 'uk-pt', voice ? 'listen' : 'pt-uk', cl ? 'cloze' : 'letters', 'letters');
  else if (s < 21) o.push(kb ? 'type' : 'letters', kb ? 'type' : 'uk-pt', voice ? (kb ? 'dict' : 'listen') : 'uk-pt', cl ? (kb ? 'clozet' : 'cloze') : 'letters');
  else o.push(kb ? 'type' : 'letters', kb && cl ? 'clozet' : 'letters', kb && voice ? 'dict' : 'uk-pt');
  return pick(o);
}
/** Речення з пропуском. Для власних слів шукаємо слово в прикладі самі */
export function cloze(w) {
  if (!w.ex) return null;
  let m = /\[([^\]]+)\]/.exec(w.ex);
  if (m) return { a: m[1], before: w.ex.slice(0, m.index), after: w.ex.slice(m.index + m[0].length) };
  const b = bare(w.pt);
  const i = w.ex.toLowerCase().indexOf(b.toLowerCase());
  if (i < 0 || b.length < 2) return null;
  if (/[\p{L}]/u.test(w.ex[i - 1] || '') || /[\p{L}]/u.test(w.ex[i + b.length] || '')) return null;
  return { a: w.ex.slice(i, i + b.length), before: w.ex.slice(0, i), after: w.ex.slice(i + b.length) };
}

const kindOf = (pt) => (genderOf(pt) ? 'n' : /\s/.test(pt) ? 'p' : /(ar|er|ir|ôr|-se)$/.test(pt) ? 'v' : 'x');
function distractors(w, n = 3) {
  const st = set(), k = kindOf(w.pt), seen = new Set([norm(w.pt), norm(w.uk)]);
  const deck = DECKS.find((d) => d.id === w.deck);
  const mine = shuffle(studyable()), near = shuffle(deck ? deck.items.map((i) => local(i, st.region)) : []);
  const rest = shuffle(DECKS.flatMap((d) => d.items)).slice(0, 160).map((i) => local(i, st.region));
  const out = [];
  const heads = (uk) => norm(uk.replace(/\([^)]*\)/g, '')).split(/ /)[0];
  for (const strict of [1, 0]) for (const c of [...near.slice(0, 12), ...mine, ...rest]) {
    if (out.length >= n) return out;
    if (strict && kindOf(c.pt) !== k) continue;
    if (seen.has(norm(c.pt)) || seen.has(norm(c.uk)) || heads(c.uk) === heads(w.uk)) continue;
    seen.add(norm(c.pt)); seen.add(norm(c.uk));
    out.push(c);
  }
  return out;
}

export const wordTask = (w, ex) => ({ k: 'w', id: w.id, ex: ex || wordEx(w) });
const LADDER = () => ['intro', 'pt-uk', canSpeak() && rnd(2) ? 'listen' : 'uk-pt', set().typing ? 'type' : 'letters'];
export const newTask = (w) => ({ k: 'w', id: w.id, isNew: 1, stage: 0, errs: 0, ladder: LADDER(), get ex() { return this.ladder[this.stage]; } });

export function grammarTasks(lesson, n = 99) {
  const st = set(), rec = get('g:' + lesson.id) || {}, it = rec.it || {}, lvl = rec.s?.reps || 0;
  const all = exercises(lesson, st.region);
  // спершу ті, де помилявся або ще не бачив
  const list = shuffle(all).sort((a, b) => (it[a.i] ?? 0) - (it[b.i] ?? 0)).slice(0, n);
  return list.map((e) => ({ k: 'g', les: lesson.id, e, ex: e.kind === 'order' ? 'order' : lvl >= 2 && st.typing && rnd(3) ? 'gapt' : 'gap' }));
}

/* ---------- дієслова ---------- */
const vkey = (t, p, irr) => `${t}.${p}.${irr ? 'i' : 'r'}`;
export function verbTasks({ tenses, kind = 'all', n = 15, typing = set().typing, verbs }) {
  const st = set(), stat = get('v:stats')?.m || {};
  const list = (verbs || VERBS.map((v) => v.inf)).filter((i) => (kind === 'all' ? true : kind === 'irr' ? isIrregular(i) : !isIrregular(i)));
  const cand = [];
  for (let i = 0; i < 260; i++) {
    // найуживаніші дієслова стоять на початку списку — беремо їх частіше
    const inf = list[Math.floor(Math.pow(Math.random(), 1.5) * list.length)], t = pick(tenses);
    let p = rnd(5);
    if (st.region === 'br' && p === 1) p = 2;
    if (t === 'imp' && p === 0) p = 2;
    const [ok = 0, all = 0] = stat[vkey(t, p, isIrregular(inf))] || [];
    cand.push([Math.random() * (1.6 - (ok + 1) / (all + 2)), { k: 'v', inf, t, p, ex: typing ? 'verbt' : 'verb' }]);
  }
  cand.sort((a, b) => b[0] - a[0]);
  const seen = new Set();
  return cand.map((x) => x[1]).filter((v) => { const k = v.inf + v.t + v.p; return !seen.has(k) && seen.add(k); }).slice(0, n);
}
function logVerb(task, ok) {
  const r = get('v:stats') || { id: 'v:stats', t: 'v', m: {} }, k = vkey(task.t, task.p, isIrregular(task.inf));
  const [a = 0, b = 0] = r.m[k] || [];
  const decay = b > 30 ? 0.8 : 1; // давні помилки поступово забуваються
  put({ ...r, m: { ...r.m, [k]: [+(a * decay + (ok ? 1 : 0)).toFixed(2), +(b * decay + 1).toFixed(2)] } });
}

/* ---------- числа ---------- */
const N1 = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' ');
const N10 = ' dez vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' ');
const N100 = ' cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' ');
export function numPt(n, region = set().region) {
  const f = (x) => {
    if (x < 20) return N1[x];
    if (x < 100) return N10[Math.floor(x / 10)] + (x % 10 ? ' e ' + N1[x % 10] : '');
    if (x === 100) return 'cem';
    if (x < 1000) return N100[Math.floor(x / 100)] + (x % 100 ? ' e ' + f(x % 100) : '');
    const k = Math.floor(x / 1000), r = x % 1000;
    return (k > 1 ? f(k) + ' ' : '') + 'mil' + (r ? (r < 100 || r % 100 === 0 ? ' e ' : ' ') + f(r) : '');
  };
  const s = f(n);
  return region === 'br' ? s.replace('dezasseis', 'dezesseis').replace('dezassete', 'dezessete').replace('dezanove', 'dezenove') : s;
}
export function numTasks(max, n = 12) {
  const out = new Set();
  while (out.size < Math.min(n, max)) out.add(max > 100 && rnd(3) === 0 ? rnd(100) : rnd(max + 1));
  return shuffle([...out]).map((x, i) => ({ k: 'n', n: x, ex: canSpeak() && i % 3 !== 2 ? 'numl' : 'numw' }));
}

/** Щоденне заняття: повторення + нові слова + трохи граматики, усе впереміш */
export function dailyTasks({ limit = 60, fresh = newQuota() } = {}) {
  const rev = dueWords().slice(0, limit).map((w) => wordTask(w));
  const nw = freshWords().slice(0, fresh).map(newTask);
  const gr = dueLessons().slice(0, 4).flatMap((g) => grammarTasks(LESSONS.find((l) => l.id === g.id.slice(2)), 4));
  const verbs = [];
  if (gr.length || store.all('g').some((g) => /^g:(ar|erir|irreg|perf|perfirr|impf)$/.test(g.id))) {
    const done = new Set(store.all('g').map((g) => g.id.slice(2)));
    const tenses = [['pres', 'ar'], ['perf', 'perf'], ['impf', 'impf'], ['cpres', 'cpres'], ['cfut', 'cfut'], ['cimpf', 'cimpf']].filter(([, l]) => done.has(l)).map((x) => x[0]);
    if (tenses.length) verbs.push(...verbTasks({ tenses, n: 4 }));
  }
  // нові слова не скопом, а рівномірно між повтореннями
  const base = shuffle([...rev, ...gr, ...verbs]), out = [];
  const gap = nw.length ? Math.max(1, Math.floor(base.length / nw.length)) : 0;
  while (base.length || nw.length) {
    if (nw.length) out.push(nw.shift());
    out.push(...base.splice(0, gap || base.length));
  }
  return out;
}

/* =============== сам сеанс =============== */
const YES = ['Muito bem!', 'Exato!', 'Isso mesmo!', 'Certo!', 'Perfeito!', 'Boa!'];
let active = null;
export const isActive = () => !!active;

export function startSession(tasks, { title = 'Заняття', onDone } = {}) {
  if (!tasks.length) { toast('Немає що вчити — додайте слова або оберіть інший набір'); return; }
  active?.destroy();
  const st = set();
  const q = [...tasks];
  const T = { ok: 0, bad: 0, start: Date.now(), miss: new Map(), learned: [], done: 0 };
  const les = new Map();
  let cur = null, shown = 0, answered = false, next = null, keys = null, timer = 0, closed = false;

  const bar = h('i'), count = h('span.st-count');
  const stage = h('div.st-stage'), foot = h('div.st-foot', { 'aria-live': 'polite' });
  const root = h('div.study', { role: 'dialog', 'aria-label': title },
    h('header.st-head', h('button.icon-btn', { 'aria-label': 'Завершити заняття', onclick: () => quit() }, icon('x')), h('div.st-bar', { role: 'progressbar' }, bar), count),
    stage, foot);
  document.body.append(root);
  document.body.classList.add('in-study');
  history.pushState({ study: 1 }, '');
  const onPop = () => destroy();
  const onKey = (e) => {
    if ($('dialog[open]') || e.repeat) return;
    if (e.key === 'Escape') { e.preventDefault(); quit(); return; }
    if (e.key === 'Enter' && next && !(e.target.tagName === 'BUTTON' && !answered)) { e.preventDefault(); next(); return; }
    if (e.target.tagName !== 'INPUT' && keys && !e.ctrlKey && !e.metaKey && !e.altKey) keys(e);
  };
  addEventListener('popstate', onPop);
  addEventListener('keydown', onKey);
  active = { destroy };

  function destroy() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    stop();
    removeEventListener('popstate', onPop);
    removeEventListener('keydown', onKey);
    root.remove();
    document.body.classList.remove('in-study');
    active = null;
    finishLessons(false);
    sync();
    onDone?.();
  }
  let leaving = false; // подвійний клік не має відкинути ще на сторінку назад
  function quit() { if (leaving) return; leaving = true; if (history.state?.study) history.back(); else destroy(); }

  /* ---- облік ---- */
  function again(task, dist) { q.splice(Math.min(q.length, dist), 0, task); }
  function record(task, ok, grade) {
    const ms = Date.now() - shown;
    const w = task.k === 'w' && get(task.id);
    let isNew = false;
    ok ? T.ok++ : T.bad++;
    if (!ok) T.miss.set(task.k === 'w' ? task.id : JSON.stringify([task.k, task.e?.i, task.les, task.inf, task.t, task.p, task.n]), task);
    if (w) {
      if (task.isNew) {
        if (ok) {
          task.stage++;
          if (task.stage < task.ladder.length) again(task, 2 + rnd(3) + task.stage);
          else {
            isNew = true;
            T.learned.push(w);
            put({ ...w, s: rate(null, task.errs === 0 ? 3 : task.errs === 1 ? 2 : 1, { retention: st.retention }) });
          }
        } else { task.errs++; again(task, 2); }
      } else {
        if (!task.rated) {
          isNew = !w.s?.reps;
          put({ ...w, s: rate(w.s, ok ? grade || 3 : 1, { retention: st.retention }) });
        }
        if (!ok) again({ k: 'w', id: task.id, rated: 1, ex: ['type', 'dict', 'clozet', 'letters', 'speak', 'flip'].includes(task.ex) ? task.ex : pick(['pt-uk', 'uk-pt']) }, 3 + rnd(3));
      }
    } else if (task.k === 'g') {
      if (!task.rated) {
        const L = les.get(task.les) || { ok: 0, n: 0, it: {} };
        L.n++;
        if (ok) L.ok++;
        L.it[task.e.i] = ok ? 1 : -1;
        les.set(task.les, L);
      }
      if (!ok) again({ ...task, rated: 1, ex: task.e.kind === 'order' ? 'order' : 'gap' }, 3 + rnd(2));
    } else if (task.k === 'v') {
      if (!task.rated) logVerb(task, ok);
      if (!ok) again({ ...task, rated: 1 }, 3 + rnd(2));
    } else if (!ok) again({ ...task, rated: 1 }, 3);
    store.logAnswer({ ok, ms, isNew });
  }
  function finishLessons(all) {
    for (const [id, L] of les) {
      const left = q.some((t) => t.k === 'g' && t.les === id && !t.rated);
      if (left && !all && L.n < 4) continue;
      const r = get('g:' + id) || { id: 'g:' + id, t: 'g' };
      const it = { ...(r.it || {}) };
      for (const [i, v] of Object.entries(L.it)) it[i] = v > 0 ? Math.max(0, it[i] || 0) + 1 : -1;
      const a = L.ok / L.n;
      put({ ...r, it, acc: a, s: rate(r.s, a >= 0.9 ? 3 : a >= 0.65 ? 2 : 1, { retention: st.retention }) });
    }
    les.clear();
  }

  /* ---- показ ---- */
  function go() {
    clearTimeout(timer);
    stop();
    clear(foot);
    root.classList.remove('is-ok', 'is-bad');
    answered = false; next = null; keys = null;
    const total = T.done + q.length;
    bar.style.width = `${total ? (T.done / total) * 100 : 0}%`;
    count.textContent = q.length ? `ще ${q.length}` : '';
    cur = q.shift();
    if (cur?.k === 'w' && !get(cur.id)) return go();
    if (!cur) { finishLessons(true); return summary(); }
    shown = Date.now();
    clear(stage);
    const box = h('div.task');
    stage.append(box);
    stage.scrollTop = 0;
    RENDER[cur.ex](box, cur);
  }

  /** Показати вердикт і панель унизу */
  function verdict(ok, { grade, answer, uk, note, near, say, ex, exUk, canOverride } = {}) {
    if (answered) return;
    answered = true;
    keys = null;
    T.done++;
    const task = cur;
    let finalOk = ok;
    root.classList.add(ok ? 'is-ok' : 'is-bad');
    if (say && st.autoplay) speak(say);
    const proceed = () => { next = null; record(task, finalOk, grade); go(); };
    next = proceed;
    const bNext = h('button.btn.big', { onclick: () => next?.() }, 'Далі');
    foot.append(h('div.fb', { class: ok ? 'ok' : 'bad' },
      h('div.fb-main',
        h('strong.fb-title', ok ? (near ? 'Майже!' : pick(YES)) : 'Ще раз повернемося'),
        near && h('p.fb-near', near),
        (!ok || near) && answer && h('p.fb-ans', say && canSpeak() && soundBtn(say), h('b', { lang: 'pt' }, answer), uk && h('span', ' — ' + uk)),
        note && h('p.fb-note', note),
        ex && h('p.fb-ex', h('span', { lang: 'pt' }, plainEx(ex)), exUk && h('small', exUk))),
      h('div.fb-act',
        canOverride && !ok && h('button.btn.ghost', { onclick: () => { finalOk = true; grade = 2; next?.(); } }, 'Я відповів правильно'),
        bNext)));
    bNext.focus({ preventScroll: true });
    if (ok && !near && st.autoNext && !note) timer = setTimeout(() => next?.(), ex ? 1500 : 1000);
  }

  /* ---- спільні шматки ---- */
  const soundBtn = (text, big) => h('button.snd', { class: big ? 'big' : '', type: 'button', 'aria-label': 'Прослухати', onclick: (e) => { e.stopPropagation(); speak(text); } }, icon('sound'));
  const slowBtn = (text) => h('button.btn.ghost.sm', { type: 'button', onclick: () => speak(text, { rate: 0.55 }) }, 'Повільно');
  const ask = (t) => h('p.ask', t);
  const word = (pt, snd = true) => h('div.big-word', { lang: 'pt', class: genderOf(pt) && 'g-' + genderOf(pt) }, h('span', pt), snd && canSpeak() && soundBtn(pt));

  function options(box, list, onPick) {
    const btns = list.map((o, i) => h('button.opt', { type: 'button', lang: o.lang, onclick: () => choose(i) }, h('kbd', String(i + 1)), h('span', o.label)));
    const choose = (i) => {
      if (answered || !btns[i]) return;
      btns.forEach((b, j) => { b.disabled = true; if (list[j].ok) b.classList.add('ok'); else if (j === i) b.classList.add('bad'); });
      onPick(list[i], i);
    };
    keys = (e) => { const n = +e.key; if (n >= 1 && n <= list.length) choose(n - 1); };
    box.append(h('div.opts', { class: list.some((o) => o.label.length > 26) ? 'long' : '' }, btns));
  }

  function field(box, { onSubmit, hint, numeric, placeholder = 'португальською' }) {
    const inp = h('input.answer', { type: 'text', lang: 'pt', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', placeholder, 'aria-label': 'Відповідь', inputmode: numeric ? 'numeric' : 'text' });
    let hinted = 0;
    const submit = () => { if (answered || !inp.value.trim()) return; inp.disabled = true; next = null; onSubmit(inp.value, hinted); };
    next = submit;
    box.append(h('form.answer-form', { onsubmit: (e) => { e.preventDefault(); submit(); } }, inp, h('button.btn', { type: 'submit' }, 'Перевірити')),
      !numeric && accentBar(() => inp),
      h('div.row.center',
        hint && h('button.btn.ghost.sm', { type: 'button', onclick: () => { hinted++; const a = bare(hint); inp.value = a.slice(0, hinted); inp.focus(); } }, 'Підказати літеру'),
        h('button.btn.ghost.sm', { type: 'button', onclick: () => { if (!answered) { inp.disabled = true; onSubmit('', 9); } } }, 'Не знаю')));
    setTimeout(() => inp.focus({ preventScroll: true }), 60);
    return inp;
  }
  function judge(val, expected, extra, hinted = 0, strict = false) {
    const r = check(val, expected, { strict });
    const near = !val ? null : r.res === 'accent' ? 'Зважте на діакритику:' : r.res === 'typo' ? 'Є одруківка:' : null;
    const note = r.res === 'article' ? 'Слово правильне, а рід — ні.' : extra.note;
    verdict(r.ok && hinted < 4, { ...extra, answer: expected, note, near, grade: near || hinted ? 2 : 3, canOverride: !!val && r.res !== 'article' });
  }
  const wordFb = (w) => ({ answer: w.pt, uk: w.uk, say: w.pt, ex: w.ex, exUk: w.exUk });

  /** Скласти відповідь із плиток */
  function builder(box, pieces, sep, target, done) {
    const pool = shuffle(pieces.map((t, i) => ({ t, i })));
    if (pool.length > 2 && pool.map((p) => p.t).join(sep) === target) pool.reverse();
    const line = h('div.b-line', { lang: 'pt' }), bank = h('div.b-bank', { lang: 'pt' });
    const used = [];
    const draw = () => {
      clear(line).append(...used.map((p, i) => h('button.piece', { type: 'button', onclick: () => { if (!answered) { used.splice(i, 1); draw(); } } }, p.t)));
      clear(bank).append(...pool.map((p) => h('button.piece', { type: 'button', disabled: used.includes(p), onclick: () => push(p) }, p.t)));
    };
    const push = (p) => {
      if (answered) return;
      used.push(p); draw();
      if (used.length === pool.length) setTimeout(() => !answered && used.length === pool.length && done(used.map((x) => x.t).join(sep)), 250);
    };
    keys = (e) => {
      if (e.key === 'Backspace') { used.pop(); draw(); return; }
      const p = pool.find((x) => !used.includes(x) && (stripAcc(x.t.toLowerCase()) === stripAcc(e.key.toLowerCase())));
      if (p) push(p);
    };
    draw();
    box.append(line, bank, h('div.row.center', h('button.btn.ghost.sm', { type: 'button', onclick: () => !answered && done('') }, 'Не знаю')));
  }

  /* ---- вправи ---- */
  const RENDER = {
    intro(box, t) {
      const w = get(t.id);
      if (st.autoplay) speak(w.pt);
      box.append(ask('Нове слово'), word(w.pt), h('p.tr', w.uk),
        w.ex && h('div.ex-card', h('p', { lang: 'pt' }, hl(w.ex), canSpeak() && soundBtn(plainEx(w.ex))), w.exUk && h('small', w.exUk)),
        w.note && h('p.muted', w.note));
      foot.append(h('div.fb.plain',
        h('button.btn.ghost', { onclick: () => { T.done++; put({ ...w, s: rate(null, 4, { retention: st.retention }) }); store.logAnswer({ ok: true, ms: 0 }); go(); } }, 'Уже знаю'),
        h('button.btn.big', { onclick: () => next() }, 'Запам’ятав, далі')));
      next = () => { next = null; t.stage++; again(t, 2 + rnd(2)); go(); };
    },
    'pt-uk'(box, t) {
      const w = get(t.id);
      if (st.autoplay) speak(w.pt);
      box.append(ask('Що це означає?'), word(w.pt));
      options(box, shuffle([{ label: w.uk, ok: 1 }, ...distractors(w).map((d) => ({ label: d.uk }))]), (o) => verdict(!!o.ok, { ...wordFb(w), say: null }));
    },
    'uk-pt'(box, t) {
      const w = get(t.id);
      box.append(ask('Як це португальською?'), h('div.big-word.uk', w.uk));
      options(box, shuffle([{ label: w.pt, ok: 1, lang: 'pt' }, ...distractors(w).map((d) => ({ label: d.pt, lang: 'pt' }))]), (o) => verdict(!!o.ok, wordFb(w)));
    },
    listen(box, t) {
      const w = get(t.id);
      speak(w.pt);
      box.append(ask('Послухайте й оберіть переклад'), h('div.listen', soundBtn(w.pt, true), slowBtn(w.pt)));
      options(box, shuffle([{ label: w.uk, ok: 1 }, ...distractors(w).map((d) => ({ label: d.uk }))]), (o) => verdict(!!o.ok, { ...wordFb(w), say: null }));
    },
    type(box, t) {
      const w = get(t.id);
      box.append(ask(genderOf(w.pt) ? 'Напишіть португальською, з артиклем' : 'Напишіть португальською'), h('div.big-word.uk', w.uk));
      field(box, { hint: w.pt, onSubmit: (v, hn) => judge(v, w.pt, wordFb(w), hn) });
    },
    dict(box, t) {
      const w = get(t.id);
      speak(w.pt);
      box.append(ask('Напишіть, що чуєте'), h('div.listen', soundBtn(w.pt, true), slowBtn(w.pt)));
      field(box, { hint: w.pt, onSubmit: (v, hn) => judge(v, w.pt, { ...wordFb(w), note: null }, hn) });
    },
    cloze(box, t) {
      const w = get(t.id), c = cloze(w);
      if (!c) return RENDER['uk-pt'](box, t);
      box.append(ask('Доповніть речення'), sentence(c), h('p.tr.sm', w.exUk || w.uk));
      const alt = distractors(w, 8).map((d) => cloze(d)?.a || bare(d.pt)).filter((a, i, all) => norm(a) !== norm(c.a) && all.indexOf(a) === i).slice(0, 3);
      const cap = /^\p{Lu}/u.test(c.a);
      options(box, shuffle([{ label: c.a, ok: 1, lang: 'pt' }, ...alt.map((a) => ({ label: cap ? a[0].toUpperCase() + a.slice(1) : a[0].toLowerCase() + a.slice(1), lang: 'pt' }))]),
        (o) => { fill(box, c.a); verdict(!!o.ok, { answer: w.pt, uk: w.uk, say: plainEx(w.ex) }); });
    },
    clozet(box, t) {
      const w = get(t.id), c = cloze(w);
      if (!c) return RENDER.type(box, t);
      box.append(ask('Впишіть слово, якого бракує'), sentence(c), h('p.tr.sm', w.exUk || w.uk), w.exUk && h('p.muted', w.uk));
      field(box, { hint: c.a, onSubmit: (v, hn) => { fill(box, c.a); judge(v, c.a, { uk: w.uk, say: plainEx(w.ex) }, hn); } });
    },
    letters(box, t) {
      const w = get(t.id), target = w.pt.split('/')[0].trim(), words = target.split(' ');
      const phrase = words.length > 2 || target.length > 14;
      if (phrase && words.length < 3) return RENDER['uk-pt'](box, t);
      const b = phrase ? target : bare(target);
      box.append(ask(phrase ? 'Складіть фразу' : 'Складіть слово'), h('div.big-word.uk', w.uk));
      builder(box, phrase ? words : [...b], phrase ? ' ' : '', b, (v) => verdict(v === b, wordFb(w)));
    },
    flip(box, t) {
      const w = get(t.id), toPt = t.dir === 'uk';
      const card = h('button.flip', { type: 'button', onclick: () => show() }, toPt ? h('div.big-word.uk', w.uk) : word(w.pt, false), h('small', 'Згадайте й торкніться'));
      if (!toPt && st.autoplay) speak(w.pt);
      box.append(ask(toPt ? 'Згадайте португальською' : 'Згадайте переклад'), card);
      let open = false;
      const show = () => {
        if (open) return;
        open = true; next = null;
        if (toPt && st.autoplay) speak(w.pt);
        clear(card).append(word(w.pt, false), h('p.tr', w.uk), w.ex ? h('p.flip-ex', h('span', { lang: 'pt' }, hl(w.ex)), h('small', w.exUk)) : '');
        card.classList.add('open');
        const cur0 = get(w.id).s;
        const gr = (g) => { T.done++; const task = cur; record(task, g > 1, g); go(); };
        const names = ['Забув', 'Важко', 'Добре', 'Легко'];
        foot.append(h('div.grades', names.map((n, i) => h('button.grade.g' + (i + 1), { onclick: () => gr(i + 1) }, h('b', n), h('small', t.rated ? (i ? 'далі' : 'ще раз') : i ? fmtIvl(preview(cur0, i + 1, st.retention)) : 'ще раз')))),
          canSpeak() && h('div.row.center', soundBtn(w.pt)));
        next = () => gr(3);
        keys = (e) => { if (e.key >= '1' && e.key <= '4') gr(+e.key); };
      };
      next = show;
      keys = (e) => { if (e.key === ' ') { e.preventDefault(); show(); } };
      swipe(card, (dir) => (open ? $(dir < 0 ? '.g1' : '.g3', foot)?.click() : show()));
    },
    speak(box, t) {
      const w = get(t.id);
      box.append(ask('Скажіть уголос'), word(w.pt), h('p.tr', w.uk));
      const say = h('p.heard', 'Натисніть і говоріть');
      let tries = 0;
      const mic = h('button.mic', { 'aria-label': 'Говорити', onclick: async () => {
        if (mic.classList.contains('on')) return;
        stop(); mic.classList.add('on'); say.textContent = 'Слухаю…';
        try {
          const alts = await listen();
          const hit = alts.find((a) => check(a, w.pt).ok);
          tries++;
          if (hit) { say.textContent = `Почуто: «${hit}»`; verdict(true, { ...wordFb(w), say: null, grade: tries > 2 ? 2 : 3 }); }
          else say.textContent = `Почуто: «${alts[0]}». ${tries < 3 ? 'Спробуйте ще раз' : 'Можна пропустити'}`;
        } catch (e) { say.textContent = e.message; }
        mic.classList.remove('on');
      } }, icon('mic'));
      box.append(mic, say, h('div.row.center', h('button.btn.ghost.sm', { onclick: () => verdict(false, { ...wordFb(w) }) }, 'Пропустити')));
    },

    /* граматика */
    gap(box, t) {
      const { e } = t, [b, a] = e.s.split('___');
      const l = LESSONS.find((x) => x.id === t.les);
      box.append(ask(l.title), sentence({ before: b, after: a }), h('p.tr.sm', e.uk));
      options(box, shuffle([{ label: e.a, ok: 1, lang: 'pt' }, ...e.wrong.map((w) => ({ label: w, lang: 'pt' }))]),
        (o) => { fill(box, e.a); verdict(!!o.ok, { answer: e.a, note: e.note, say: cleanS(e) }); });
    },
    gapt(box, t) {
      const { e } = t, [b, a] = e.s.split('___');
      const l = LESSONS.find((x) => x.id === t.les);
      box.append(ask(l.title), sentence({ before: b, after: a }), h('p.tr.sm', e.uk));
      field(box, { placeholder: 'впишіть пропущене', onSubmit: (v) => { fill(box, e.a); judge(v, e.a, { note: e.note, say: cleanS(e) }, 0, true); } });
    },
    order(box, t) {
      const { e } = t;
      box.append(ask('Складіть речення'), h('div.big-word.uk.sm', e.uk));
      builder(box, e.pt.split(' '), ' ', e.pt, (v) => verdict(v === e.pt, { answer: e.pt, say: e.pt, canOverride: !!v }));
    },
    verb(box, t) {
      const f = conj(t.inf, t.t, st.region), a = f[t.p];
      verbHead(box, t);
      const alt = new Set();
      const add = (x) => x && x !== a && x !== '—' && alt.add(x);
      shuffle(f).forEach(add);
      shuffle(['pres', 'perf', 'impf', 'cpres']).forEach((tt) => add(conj(t.inf, tt, st.region)[t.p]));
      options(box, shuffle([{ label: a, ok: 1, lang: 'pt' }, ...[...alt].slice(0, 3).map((x) => ({ label: x, lang: 'pt' }))]),
        (o) => verdict(!!o.ok, { answer: a, say: a }));
    },
    verbt(box, t) {
      const a = conj(t.inf, t.t, st.region)[t.p];
      verbHead(box, t);
      field(box, { placeholder: 'форма дієслова', onSubmit: (v) => judge(v, a, { say: a }, 0, true) });
    },

    /* числа */
    numl(box, t) {
      const s = numPt(t.n);
      speak(s);
      box.append(ask('Запишіть число цифрами'), h('div.listen', soundBtn(s, true), slowBtn(s)));
      field(box, { numeric: true, placeholder: '0–9', onSubmit: (v) => verdict(v.replace(/\D/g, '') === String(t.n), { answer: `${t.n} — ${s}`, say: v ? null : s, ex: s }) });
    },
    numw(box, t) {
      const s = numPt(t.n);
      box.append(ask('Напишіть словами'), h('div.big-word', String(t.n)));
      field(box, { onSubmit: (v) => judge(v, s, { say: s }) });
    },
  };
  const cleanS = (e) => e.s.replace('___', e.a).replace(/\([^)]*\)/g, '');
  function verbHead(box, t) {
    const v = VERBS.find((x) => x.inf === t.inf);
    box.append(ask(`${tensePt(t.t, st.region)} · ${TENSES[t.t].uk}`), h('div.verb-q', h('span.person', t.t === 'imp' ? ['', 'tu', 'você', 'nós', 'vocês'][t.p] : PERSONS[t.p]), h('div.big-word', { lang: 'pt' }, t.inf)), h('p.tr.sm', v?.uk));
  }
  const sentence = (c) => {
    const parts = c.after.split(/(\([^)]*\))/);
    return h('p.sentence', { lang: 'pt' }, c.before, h('span.gap', '\u00a0'), parts.map((p) => (p[0] === '(' ? h('small.hint', ' ' + p) : p)));
  };
  const fill = (box, a) => { const g = $('.gap', box); if (g) { g.textContent = a; g.classList.add('filled'); } };

  function summary() {
    bar.style.width = '100%';
    count.textContent = '';
    clear(stage); clear(foot);
    const n = T.ok + T.bad, min = Math.max(1, Math.round((Date.now() - T.start) / 60000));
    const d = store.dayStat(), goal = st.goal, s = store.streak();
    const missW = [...T.miss.values()].filter((t) => t.k === 'w').map((t) => get(t.id)).filter(Boolean);
    const lv = Math.min(4, Math.ceil((d.n / goal) * 4)) || 0;
    stage.append(h('div.summary',
      h('div.sum-tile', tile(lv)),
      h('h1', d.n >= goal ? 'Денну ціль виконано!' : 'Гарна робота!'),
      h('p', `${n} ${plural(n, 'відповідь', 'відповіді', 'відповідей')} за ${min} хв, правильних — ${n ? Math.round((T.ok / n) * 100) : 100}%.`,
        d.n < goal ? ` До денної цілі ще ${goal - d.n}.` : '', s > 0 ? ` Серія: ${s} ${plural(s, 'день', 'дні', 'днів')}.` : ''),
      T.learned.length > 0 && h('section', h('h3', `Вивчено: ${nWords(T.learned.length)}`), h('ul.mini', T.learned.map(li))),
      missW.length > 0 && h('section', h('h3', 'Варто глянути ще раз'), h('ul.mini', missW.map(li)))));
    const retry = [...T.miss.values()];
    next = quit;
    foot.append(h('div.fb.plain',
      retry.length > 0 && h('button.btn.ghost', { onclick: () => {
        T.ok = T.bad = T.done = 0; T.miss = new Map(); T.learned = []; T.start = Date.now();
        q.push(...retry.map((t) => (t.k === 'w' ? { k: 'w', id: t.id, rated: 1, ex: 'uk-pt' } : { ...t, rated: 1 })));
        go();
      } }, 'Повторити помилки'),
      h('button.btn.big', { onclick: quit }, 'Готово')));
  }
  const li = (w) => h('li', h('b', { lang: 'pt' }, w.pt), h('span', w.uk), canSpeak() && soundBtn(w.pt));
  go();
}

export const hl = (ex) => { const m = /^(.*)\[([^\]]+)\](.*)$/s.exec(ex); return m ? [m[1], h('mark', m[2]), m[3]] : [ex]; };

function swipe(el, fn) {
  let x0 = null;
  el.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  el.addEventListener('pointermove', (e) => { if (x0 != null && e.pressure) el.style.transform = `translateX(${(e.clientX - x0) / 2}px) rotate(${(e.clientX - x0) / 60}deg)`; });
  const end = (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    x0 = null; el.style.transform = '';
    if (Math.abs(dx) > 70) { el.addEventListener('click', (c) => c.stopImmediatePropagation(), { once: true, capture: true }); setTimeout(() => fn(dx), 0); }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', () => { x0 = null; el.style.transform = ''; });
}

/* =============== режими =============== */
export const MODES = [
  { id: 'flip', ic: 'cards', t: 'Картки', d: 'Згадати, перевернути, оцінити себе' },
  { id: 'choice', ic: 'choice', t: 'Вибір із чотирьох', d: 'Швидке впізнавання' },
  { id: 'type', ic: 'pen', t: 'Письмо', d: 'Найміцніше закріплює' },
  { id: 'listen', ic: 'ear', t: 'На слух', d: 'Диктант і впізнавання', need: canSpeak },
  { id: 'cloze', ic: 'gap', t: 'У реченні', d: 'Слово в живому контексті', filter: (w) => !!cloze(w) },
  { id: 'letters', ic: 'tiles', t: 'Скласти слово', d: 'Без клавіатури, з літер' },
  { id: 'speak', ic: 'mic', t: 'Вимова', d: 'Говоріть, а телефон перевірить', need: canListen },
  { id: 'pairs', ic: 'pairs', t: 'Пари', d: 'Гра на швидкість' },
  { id: 'sprint', ic: 'bolt', t: 'Спринт 60 секунд', d: 'Правда чи ні' },
  { id: 'player', ic: 'play', t: 'Аудіоплеєр', d: 'Слухати в дорозі', need: canSpeak },
];
/** Спершу на часі, далі найслабші, потім нові */
export function poolFor(list, n = 20) {
  const now = Date.now();
  const sc = (w) => (w.s?.reps ? (w.s.due <= dayStart(1) ? 0 : 1) + memory(w.s, now) : 0.95) + Math.random() * 0.12;
  return list.map((w) => [sc(w), w]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
}
export function runMode(id, list, { title, onDone, dir } = {}) {
  const m = MODES.find((x) => x.id === id);
  if (m.filter) list = list.filter(m.filter);
  if (id === 'pairs') return pairs(list, onDone);
  if (id === 'sprint') return sprint(list, onDone);
  if (id === 'player') return player(list, onDone);
  const kb = set().typing;
  const ex = {
    flip: () => 'flip', choice: () => pick(['pt-uk', 'uk-pt']), type: () => 'type', listen: () => pick(kb ? ['listen', 'dict'] : ['listen']),
    cloze: () => (kb && rnd(2) ? 'clozet' : 'cloze'), letters: () => 'letters', speak: () => 'speak',
  }[id];
  startSession(shuffle(poolFor(list)).map((w) => ({ k: 'w', id: w.id, ex: ex(), dir: dir || (id === 'flip' && rnd(2) ? 'uk' : 'pt') })), { title: title || m.t, onDone });
}

/* ---------- оболонка для ігор ---------- */
function screen(title, onDone) {
  active?.destroy();
  const info = h('span.st-count'), stage = h('div.st-stage'), foot = h('div.st-foot'), bar = h('i');
  const root = h('div.study', { role: 'dialog', 'aria-label': title }, h('header.st-head', h('button.icon-btn', { 'aria-label': 'Закрити', onclick: () => close() }, icon('x')), h('div.st-bar', bar), info), stage, foot);
  document.body.append(root);
  document.body.classList.add('in-study');
  history.pushState({ study: 1 }, '');
  let dead = false;
  const S = { info, stage, foot, bar, close, onClose: null, onKey: null };
  const destroy = () => {
    if (dead) return;
    dead = true; stop(); S.onClose?.();
    removeEventListener('popstate', destroy); removeEventListener('keydown', key);
    root.remove(); document.body.classList.remove('in-study'); active = null; onDone?.();
  };
  let leaving = false;
  function close() { if (leaving) return; leaving = true; if (history.state?.study) history.back(); else destroy(); }
  const key = (e) => { if (e.key === 'Escape') close(); else S.onKey?.(e); };
  addEventListener('popstate', destroy);
  addEventListener('keydown', key);
  active = { destroy };
  return S;
}

function pairs(list, onDone) {
  if (list.length < 4) return toast('Для гри потрібно щонайменше 4 слова');
  const S = screen('Пари', onDone);
  let t0, iv;
  const round = () => {
    clear(S.stage); clear(S.foot);
    const ws = [], seen = new Set();
    for (const w of shuffle(poolFor(list, 24))) if (ws.length < 6 && !seen.has(w.uk) && !seen.has(w.pt)) { seen.add(w.uk).add(w.pt); ws.push(w); }
    let sel = null, left = ws.length, errs = 0, lock = false;
    t0 = Date.now();
    clearInterval(iv);
    iv = setInterval(() => { S.info.textContent = ((Date.now() - t0) / 1000).toFixed(0) + ' с'; }, 250);
    const cell = (w, side) => h('button.pair', { lang: side === 'pt' ? 'pt' : 'uk', onclick: (e) => tap(e.currentTarget, w, side) }, w[side]);
    const tap = (el, w, side) => {
      if (lock || el.classList.contains('gone')) return;
      if (side === 'pt') speak(w.pt);
      if (!sel || sel.side === side) { sel?.el.classList.remove('sel'); sel = { el, w, side }; el.classList.add('sel'); return; }
      const a = sel; sel = null;
      a.el.classList.remove('sel');
      if (a.w === w) {
        [a.el, el].forEach((x) => x.classList.add('gone'));
        store.logAnswer({ ok: true, ms: 1500 });
        left--;
        S.bar.style.width = `${((ws.length - left) / ws.length) * 100}%`;
        if (!left) finish();
      } else {
        errs++; lock = true;
        [a.el, el].forEach((x) => x.classList.add('no'));
        setTimeout(() => { [a.el, el].forEach((x) => x.classList.remove('no')); lock = false; }, 450);
      }
    };
    const finish = () => {
      clearInterval(iv);
      const s = (Date.now() - t0) / 1000, r = get('v:rec') || { id: 'v:rec', t: 'v' }, best = !r.pairs || s < r.pairs;
      if (best) put({ ...r, pairs: +s.toFixed(1) });
      S.stage.append(h('div.summary', h('h1', `${s.toFixed(1).replace('.', ',')} с`), h('p', best ? 'Це ваш новий рекорд!' : `Рекорд — ${String(r.pairs).replace('.', ',')} с.`, errs ? ` Промахів: ${errs}.` : ' Без жодного промаху.')));
      S.foot.append(h('div.fb.plain', h('button.btn.ghost', { onclick: S.close }, 'Досить'), h('button.btn.big', { onclick: round }, 'Ще раунд')));
    };
    S.bar.style.width = 0;
    S.stage.append(h('div.pairs', h('div', shuffle(ws).map((w) => cell(w, 'pt'))), h('div', shuffle(ws).map((w) => cell(w, 'uk')))));
  };
  S.onClose = () => clearInterval(iv);
  round();
}

function sprint(list, onDone) {
  if (list.length < 4) return toast('Для гри потрібно щонайменше 4 слова');
  const S = screen('Спринт', onDone);
  const LEN = 60;
  let iv;
  const run = () => {
    clear(S.stage); clear(S.foot);
    let score = 0, combo = 0, over = false, cur;
    const miss = new Map(), t0 = Date.now(), pool = poolFor(list, 60);
    const box = h('div.sprint'), pts = h('div.sp-score', '0');
    S.stage.append(pts, box);
    const ask = () => {
      const w = pick(pool), truth = rnd(2) === 0;
      let o = w;
      if (!truth) for (let i = 0; i < 20 && (o === w || o.uk === w.uk); i++) o = pick(pool);
      cur = { w, truth: o.uk === w.uk };
      clear(box).append(h('div.big-word', { lang: 'pt' }, w.pt), h('p.tr', o.uk));
    };
    const ans = (v) => {
      if (over) return;
      const ok = v === cur.truth;
      store.logAnswer({ ok, ms: 1500 });
      if (ok) { combo++; score += combo >= 10 ? 3 : combo >= 5 ? 2 : 1; } else { combo = 0; miss.set(cur.w.id, cur.w); }
      pts.textContent = score + (combo >= 10 ? '  ×3' : combo >= 5 ? '  ×2' : '');
      pts.className = 'sp-score ' + (ok ? 'ok' : 'bad');
      ask();
    };
    S.foot.append(h('div.sp-btns', h('button.btn.big.danger', { onclick: () => ans(false) }, '← Ні'), h('button.btn.big.good', { onclick: () => ans(true) }, 'Так →')));
    S.onKey = (e) => { if (e.key === 'ArrowLeft') ans(false); if (e.key === 'ArrowRight') ans(true); };
    clearInterval(iv);
    iv = setInterval(() => {
      const left = LEN - (Date.now() - t0) / 1000;
      S.bar.style.width = `${(left / LEN) * 100}%`;
      S.info.textContent = Math.max(0, Math.ceil(left)) + ' с';
      if (left > 0) return;
      clearInterval(iv); over = true; S.onKey = null;
      const r = get('v:rec') || { id: 'v:rec', t: 'v' }, best = score > (r.sprint || 0);
      if (best) put({ ...r, sprint: score });
      clear(S.stage).append(h('div.summary', h('h1', `${score} ${plural(score, 'очко', 'очки', 'очок')}`), h('p', best ? 'Новий рекорд!' : `Рекорд — ${r.sprint}.`),
        miss.size > 0 && h('section', h('h3', 'Тут помилилися'), h('ul.mini', [...miss.values()].map((w) => h('li', h('b', { lang: 'pt' }, w.pt), h('span', w.uk)))))));
      clear(S.foot).append(h('div.fb.plain', h('button.btn.ghost', { onclick: S.close }, 'Досить'), h('button.btn.big', { onclick: run }, 'Ще раз')));
    }, 100);
    ask();
  };
  S.onClose = () => clearInterval(iv);
  run();
}

function player(list, onDone) {
  if (!list.length) return toast('Немає слів для програвання');
  const S = screen('Аудіоплеєр', onDone);
  const ws = shuffle(poolFor(list, 40));
  let i = 0, on = true, tm, run = 0, lock = null;
  const box = h('div.player');
  S.stage.append(box);
  const wait = (ms) => new Promise((r) => { tm = setTimeout(r, ms); });
  const say = (t, rate) => new Promise((r) => { const lim = setTimeout(r, 9000); speak(t, { rate, onend: () => { clearTimeout(lim); r(); } }); });
  const btn = h('button.mic', { 'aria-label': 'Пауза або пуск', onclick: () => { on = !on; clear(btn).append(icon(on ? 'pause' : 'play')); if (on) loop(); else { run++; stop(); clearTimeout(tm); } } }, icon('pause'));
  const step = (d) => { i = (i + d + ws.length) % ws.length; run++; stop(); clearTimeout(tm); draw(false); if (on) loop(); };
  S.foot.append(h('div.row.center.pl', h('button.icon-btn', { 'aria-label': 'Назад', onclick: () => step(-1) }, icon('back')), btn, h('button.icon-btn', { 'aria-label': 'Далі', onclick: () => step(1) }, icon('next'))));
  const draw = (open) => {
    const w = ws[i];
    S.info.textContent = `${i + 1} / ${ws.length}`;
    S.bar.style.width = `${((i + 1) / ws.length) * 100}%`;
    clear(box).append(h('div.big-word', { lang: 'pt' }, w.pt), h('p.tr', { style: open ? '' : 'opacity:.12' }, open ? w.uk : '· · ·'), open && w.ex ? h('p.flip-ex', h('span', { lang: 'pt' }, hl(w.ex)), h('small', w.exUk)) : '');
  };
  async function loop() {
    const id = ++run;
    while (on && id === run) {
      const w = ws[i];
      draw(false);
      await say(w.pt); if (id !== run) return;
      await wait(1800); if (id !== run) return;
      draw(true);
      await say(w.pt, 0.7); if (id !== run) return;
      if (w.ex) { await wait(500); if (id !== run) return; await say(plainEx(w.ex)); if (id !== run) return; }
      await wait(1600); if (id !== run) return;
      i = (i + 1) % ws.length;
    }
  }
  navigator.wakeLock?.request('screen').then((l) => { lock = l; }).catch(() => {});
  S.onClose = () => { on = false; run++; clearTimeout(tm); lock?.release?.(); };
  loop();
}
