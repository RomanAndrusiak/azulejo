// Розділ «Слова»: додавання, список, набори, запуск режимів
import { h, icon, clear, sheet, toast, norm, bare, genderOf, stripAcc, isCyr, nWords, plural, accentBar, confirmBox, fmtIvl, plainEx, $ } from './util.js';
import * as store from './store.js';
import { status, STATUS_UK, memory } from './srs.js';
import { suggest, translate, guessArticle, lookup, fillMissing } from './dict.js';
import { speak, canSpeak } from './speech.js';
import { DECKS, local } from '../data/decks.js';
import { MODES, runMode, startSession, newTask, hl } from './study.js';
import { refresh, go } from './app.js';

const { get, put, putMany, del, words, findWord, newWord, set } = store;
export const sndBtn = (t) => canSpeak() && h('button.snd', { type: 'button', 'aria-label': 'Прослухати', onclick: (e) => { e.stopPropagation(); speak(t); } }, icon('sound'));

/* =============== додавання =============== */
export function openAdd({ pt = '', uk = '', ex = '', exUk = '', bulk = false } = {}) {
  sheet('Нові слова', (body, close) => {
    const seg = h('div.seg', { role: 'tablist' });
    const pane = h('div');
    const tabs = [['Одне слово', one], ['Списком', many]];
    const open = (i) => { clear(seg).append(...tabs.map(([t], j) => h('button', { role: 'tab', 'aria-selected': String(i === j), onclick: () => open(j) }, t))); clear(pane); tabs[i][1](pane, close); };
    body.append(seg, pane);
    open(bulk ? 1 : 0);
  });

  function one(p) {
    let timer, req = 0, touchedUk = !!uk, art = '', picked = null, added = 0;
    const fPt = h('input#a-pt', { lang: 'pt', value: pt, placeholder: 'o comboio — або українською', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done' });
    const fUk = h('input#a-uk', { value: uk, placeholder: 'з’явиться сам або впишіть', autocomplete: 'off', autocapitalize: 'none', enterkeyhint: 'done' });
    const fEx = h('input#a-ex', { lang: 'pt', value: ex, placeholder: 'O comboio parte às nove.', autocomplete: 'off', spellcheck: 'false' });
    const fExUk = h('input#a-exuk', { value: exUk, placeholder: 'переклад прикладу', autocomplete: 'off' });
    const fNote = h('input#a-note', { placeholder: 'асоціація, підказка, де почули', autocomplete: 'off' });
    const fTag = h('input#a-tag', { placeholder: 'робота, серіал', autocomplete: 'off', list: 'tags' });
    const sug = h('div.sug'), info = h('p.muted.sm', { 'aria-live': 'polite' }), arts = h('div.arts');
    const more = h('details.more', h('summary', 'Приклад, нотатка, мітка'), lab('Приклад', fEx), lab('Переклад прикладу', fExUk), lab('Нотатка', fNote), lab('Мітки через кому', fTag),
      h('datalist#tags', allTags().map((t) => h('option', { value: t }))));
    if (ex) more.open = true;

    const drawArts = () => {
      const w = fPt.value.trim(), single = w && !/\s/.test(bare(w)) && !isCyr(w);
      art = (/^(os|as|o|a)\s/i.exec(w)?.[1] || '').toLowerCase();
      const guess = guessArticle(bare(w));
      clear(arts);
      if (!single) return;
      arts.append(h('span.muted.sm', 'Іменник?'), ...['o', 'a'].map((a) => h('button.chip', { type: 'button', class: (a === 'o' ? 'g-m' : 'g-f') + (art === a ? ' on' : '') + (guess === a && !art ? ' guess' : ''), onclick: () => {
        const b = bare(fPt.value);
        fPt.value = art === a ? b : `${a} ${b}`; drawArts(); fPt.focus();
      } }, a === 'o' ? 'o · чол.' : 'a · жін.')));
    };
    const take = (e) => {
      picked = e; fPt.value = e.pt; fUk.value = e.uk; touchedUk = true;
      if (e.ex && !fEx.value) { fEx.value = plainEx(e.ex); fExUk.value = e.exUk; }
      clear(sug); drawArts(); dup(); fUk.focus();
    };
    const dup = () => {
      const w = fPt.value.trim() && findWord(fPt.value);
      info.textContent = w ? `Уже є у вас: ${w.pt} — ${w.uk || 'без перекладу'}` : '';
      return w;
    };
    const onPt = () => {
      picked = null;
      clearTimeout(timer);
      const v = fPt.value.trim(), id = ++req;
      drawArts(); dup(); clear(sug);
      if (v.length < 2) { if (!touchedUk) fUk.value = ''; return; }
      const list = suggest(v);
      sug.append(...list.map((e) => h('button.sugg', { type: 'button', onclick: () => take(e) }, h('b', { lang: 'pt' }, e.pt), h('span', e.uk))));
      if (!touchedUk) fUk.value = '';
      timer = setTimeout(async () => {
        const cyr = isCyr(v);
        try {
          const own = !cyr && list.find((e) => norm(e.pt) === norm(v) || norm(bare(e.pt)) === norm(v));
          const t = own ? [own.uk] : await translate(v, cyr ? 'uk' : 'pt');
          if (id !== req || !t.length) return;
          if (cyr) {
            if (!own) sug.append(...t.filter((x) => !list.some((e) => norm(bare(e.pt)) === norm(x))).map((x) => h('button.sugg', { type: 'button', onclick: () => take({ pt: x, uk: v }) }, h('b', { lang: 'pt' }, x), h('span.muted', 'переклад з мережі'))));
          } else {
            if (!touchedUk) fUk.value = t[0];
            if (t.length > 1) sug.append(...t.map((x) => h('button.chip', { type: 'button', onclick: () => { fUk.value = x; touchedUk = true; } }, x)));
          }
        } catch (e) { if (e.quota && id === req) info.textContent = e.message; /* без інтернету просто впишуть самі */ }
      }, 550);
    };
    const save = async () => {
      let P = fPt.value.trim().replace(/\s+/g, ' '), U = fUk.value.trim();
      if (!P) { fPt.focus(); return; }
      if (isCyr(P)) { if (!U || isCyr(U)) { U = P; P = ''; } else [P, U] = [U, P]; }
      const old = P && findWord(P);
      if (old && !(U && !old.uk)) { info.textContent = `Уже є у вас: ${old.pt} — ${old.uk}`; return; }
      const tags = fTag.value.split(',').map((s) => s.trim()).filter(Boolean);
      const E = fEx.value.trim();
      const src = picked && norm(picked.pt) === norm(P) ? picked : null;
      const exMarked = src?.ex && plainEx(src.ex) === E ? src.ex : E;
      if (old) await put({ ...old, uk: U });
      else {
        const id = src?.id && !get(src.id) ? src.id : undefined;
        await put(newWord({ ...(id && { id, deck: src.deck }), pt: P, uk: U, ex: exMarked, exUk: fExUk.value.trim(), note: fNote.value.trim(), tags, own: 1 }));
      }
      added++;
      [fPt, fUk, fEx, fExUk, fNote].forEach((f) => { f.value = ''; });
      touchedUk = false; picked = null; req++;
      clear(sug); clear(arts);
      info.textContent = U && P ? `Додано: ${P} — ${U}. Можна вводити наступне.` : `Записано «${P || U}». Переклад підтягнеться, щойно з’явиться інтернет.`;
      if (!U || !P) fillMissing().then((n) => n && refresh());
      fPt.focus();
      refresh();
    };
    fPt.addEventListener('input', onPt);
    fUk.addEventListener('input', () => { touchedUk = !!fUk.value; });
    p.append(h('form.form', { onsubmit: (e) => { e.preventDefault(); save(); } },
      lab('Слово або фраза', fPt), accentBar(() => (document.activeElement?.matches?.('.sheet input') ? document.activeElement : fPt)), sug, arts, lab('Переклад', fUk), info, more,
      h('button.btn.big.wide', { type: 'submit' }, 'Додати')));
    if (pt && !uk) onPt(); else if (pt) { drawArts(); dup(); }
    setTimeout(() => fPt.focus(), 80);
  }

  function many(p, close) {
    const ta = h('textarea', { rows: 9, placeholder: 'o comboio — потяг\na chuva — дощ\nsaudade\n\nПереклад можна не писати: знайдемо самі.' });
    const fTag = h('input', { placeholder: 'наприклад, урок 5', autocomplete: 'off' });
    const out = h('p.muted.sm');
    const btn = h('button.btn.big.wide', { onclick: save }, 'Додати всі');
    const parse = () => ta.value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
      const m = /^(.+?)(?:\s+[—–-]\s+|\s*[=;\t|]\s*|:\s+)(.+)$/.exec(l);
      let a = m ? m[1].trim() : l, b = m ? m[2].trim() : '';
      if (isCyr(a) && !isCyr(b)) [a, b] = [b, a];
      return { pt: a, uk: b };
    });
    ta.addEventListener('input', () => { const n = parse(); out.textContent = n.length ? `${nWords(n.length)}, з них без перекладу: ${n.filter((x) => !x.uk || !x.pt).length}` : ''; });
    async function save() {
      const list = parse(), tags = fTag.value.split(',').map((s) => s.trim()).filter(Boolean), add = [], seen = new Set();
      let dupN = 0;
      for (const x of list) {
        const k = norm(x.pt || x.uk);
        if ((x.pt && findWord(x.pt)) || seen.has(k)) { dupN++; continue; }
        seen.add(k);
        if (x.pt && !x.uk) { const l = lookup(x.pt); if (l && !l.small && !l.form) { x.uk = l.uk; if (norm(bare(l.pt)) === norm(x.pt)) x.pt = l.pt; x.ex = l.ex; x.exUk = l.exUk; } }
        add.push(newWord({ ...x, tags, own: 1, c: Date.now() + add.length }));
      }
      if (!add.length) { out.textContent = dupN ? 'Усі ці слова у вас уже є' : 'Впишіть хоча б одне слово'; return; }
      await putMany(add);
      close(); refresh();
      toast(`Додано: ${nWords(add.length)}${dupN ? `, повторів пропущено: ${dupN}` : ''}`);
      const n = await fillMissing();
      if (n) { refresh(); toast(`Перекладено: ${nWords(n)}. Перегляньте, чи все точно`); }
    }
    p.append(h('div.form', h('label.f', h('span', 'Кожне слово з нового рядка'), ta), out, lab('Мітка для всіх', fTag), btn));
    setTimeout(() => ta.focus(), 80);
  }
}
const lab = (t, f) => h('label.f', h('span', t), f);
export const allTags = () => [...new Set(words().flatMap((w) => w.tags || []))].sort((a, b) => a.localeCompare(b, 'uk'));

/* =============== картка слова =============== */
export function openWord(id) {
  const w = get(id);
  if (!w) return;
  sheet('Слово', (b, close) => {
    const F = {
      pt: h('input', { lang: 'pt', value: w.pt, autocapitalize: 'none', spellcheck: 'false' }), uk: h('input', { value: w.uk }),
      ex: h('input', { lang: 'pt', value: plainEx(w.ex), spellcheck: 'false' }), exUk: h('input', { value: w.exUk || '' }), note: h('input', { value: w.note || '' }), tags: h('input', { value: (w.tags || []).join(', ') }),
    };
    const s = w.s, st = status(s);
    b.append(
      h('div.w-top', h('div.big-word', { lang: 'pt', class: genderOf(w.pt) && 'g-' + genderOf(w.pt) }, w.pt || '…', sndBtn(w.pt)), h('span.badge', { class: st }, STATUS_UK[st])),
      s?.reps && h('dl.facts',
        h('div', h('dt', 'У пам’яті зараз'), h('dd', Math.round(memory(s) * 100) + '%')),
        h('div', h('dt', 'Повторень'), h('dd', String(s.reps))),
        h('div', h('dt', 'Забуто'), h('dd', String(s.lapses))),
        h('div', h('dt', 'Наступне'), h('dd', s.due <= Date.now() ? 'сьогодні' : new Date(s.due).toLocaleDateString('uk', { day: 'numeric', month: 'short' })))),
      w.auto && h('p.tip', 'Цей переклад підставлено автоматично. Перевірте, чи він точний.'),
      h('form.form', { onsubmit: (e) => {
        e.preventDefault();
        const ex = F.ex.value.trim();
        const { auto, ...rest } = get(id);
        put({ ...rest, pt: F.pt.value.trim(), uk: F.uk.value.trim(), ex: ex === plainEx(w.ex) ? w.ex : ex, exUk: F.exUk.value.trim(), note: F.note.value.trim(), tags: F.tags.value.split(',').map((x) => x.trim()).filter(Boolean) });
        close(); refresh(); toast('Збережено');
      } }, lab('Португальською', F.pt), lab('Переклад', F.uk), lab('Приклад', F.ex), lab('Переклад прикладу', F.exUk), lab('Нотатка', F.note), lab('Мітки', F.tags),
        h('div.row.between',
          h('div.row', h('button.btn.ghost.bad', { type: 'button', onclick: () => {
            const keep = get(id); del(id); close(); refresh();
            toast('Слово видалено', 'Повернути', () => { put(keep); refresh(); });
          } }, icon('trash'), 'Видалити'),
          s?.reps && h('button.btn.ghost', { type: 'button', onclick: () => { const { s: _, ...r } = get(id); put(r); close(); refresh(); toast('Слово знову нове'); } }, 'Вчити заново')),
          h('button.btn', { type: 'submit' }, 'Зберегти'))));
  });
}

/* =============== сторінка =============== */
const V = { q: '', f: 'all', tag: '', sort: 'new', n: 60 };
const FILTERS = [['all', 'Усі'], ['new', 'Нові'], ['learn', 'Вчаться'], ['known', 'Знаю'], ['hard', 'Складні'], ['own', 'Мої'], ['empty', 'Без перекладу']];

export function filtered() {
  const q = stripAcc(norm(V.q));
  let l = words().filter((w) => {
    if (V.tag && !(w.tags || []).includes(V.tag)) return false;
    if (V.f === 'empty') { if (w.uk && w.pt) return false; } else if (V.f === 'own') { if (!w.own) return false; } else if (V.f !== 'all' && status(w.s) !== V.f) return false;
    return !q || stripAcc(norm(w.pt)).includes(q) || stripAcc(norm(w.uk)).includes(q) || (w.tags || []).some((t) => stripAcc(norm(t)).includes(q));
  });
  const by = { new: (a, b) => b.c - a.c, az: (a, b) => bare(a.pt).localeCompare(bare(b.pt), 'pt'), weak: (a, b) => (a.s ? memory(a.s) : 2) - (b.s ? memory(b.s) : 2) };
  return l.sort(by[V.sort]);
}

export function pageWords(root, [sub, arg]) {
  if (sub === 'deck') return pageDeck(root, arg);
  const tab = sub === 'decks' ? 1 : sub === 'modes' ? 2 : 0;
  root.append(h('div.page-head', h('h1', 'Слова'), h('button.btn', { onclick: () => openAdd() }, icon('plus'), 'Додати')),
    h('nav.seg.wide', { 'aria-label': 'Розділи слів' }, [['Мій словник', '#/words'], ['Набори', '#/words/decks'], ['Режими', '#/words/modes']].map(([t, u], i) => h('a', { href: u, 'aria-current': i === tab && 'page' }, t))));
  [listTab, decksTab, modesTab][tab](root);
}

function listTab(root) {
  const total = words().length;
  if (!total) {
    root.append(h('div.empty', h('h2', 'Словник поки порожній'), h('p', 'Почуте на вулиці, прочитане в меню, підказане другом — записуйте одразу. Переклад і артикль підставляться самі, а без інтернету — трохи згодом.'),
      h('div.row.center', h('button.btn', { onclick: () => openAdd() }, 'Записати перше слово'), h('a.btn.ghost', { href: '#/words/decks' }, 'Узяти готовий набір'))));
    return;
  }
  const listBox = h('div'), cnt = h('p.muted.sm');
  const q = h('input', { type: 'search', placeholder: `Шукати серед ${total}`, value: V.q, 'aria-label': 'Пошук', oninput: () => { V.q = q.value; V.n = 60; draw(); } });
  const tags = allTags();
  const count = (f) => { const o = V.f; V.f = f; const n = filtered().length; V.f = o; return n; };
  const chips = h('div.chips');
  const drawChips = () => clear(chips).append(...FILTERS.map(([f, t]) => [f, t, count(f)]).filter(([f, , n]) => n || f === 'all' || f === V.f).map(([f, t, n]) => h('button.chip', { 'aria-pressed': String(V.f === f), class: V.f === f ? 'on' : '', onclick: () => { V.f = f; V.n = 60; drawChips(); draw(); } }, t, h('small', String(n)))));
  root.append(h('div.search', icon('search'), q), chips,
    h('div.row.between', cnt, h('div.row',
      tags.length > 0 && h('select', { 'aria-label': 'Мітка', onchange: (e) => { V.tag = e.target.value; drawChips(); draw(); } }, h('option', { value: '' }, 'Усі мітки'), tags.map((t) => h('option', { value: t, selected: t === V.tag }, t))),
      h('select', { 'aria-label': 'Порядок', onchange: (e) => { V.sort = e.target.value; draw(); } }, [['new', 'Спершу нові'], ['az', 'За абеткою'], ['weak', 'Спершу слабкі']].map(([v, t]) => h('option', { value: v, selected: v === V.sort }, t))))), listBox);
  const draw = () => {
    const l = filtered();
    cnt.textContent = nWords(l.length);
    clear(listBox);
    if (!l.length) { listBox.append(h('p.muted.pad', V.q ? 'Нічого не знайшлося. ' : 'Тут поки порожньо.', V.q && h('button.link', { onclick: () => openAdd({ pt: V.q }) }, `Додати «${V.q}»`))); return; }
    listBox.append(h('ul.wlist', l.slice(0, V.n).map(rowWord)));
    if (l.length > V.n) listBox.append(h('button.btn.ghost.wide', { onclick: () => { V.n += 100; draw(); } }, `Показати ще (${l.length - V.n})`));
    if (l.length >= 4 && (V.f !== 'all' || V.tag || V.q)) listBox.prepend(h('button.btn.wide', { onclick: () => chooseMode(l, 'Вчити ці слова') }, `Вчити ці ${nWords(l.length)}`));
  };
  drawChips(); draw();
}
function rowWord(w) {
  const st = status(w.s);
  return h('li', h('button.w', { onclick: () => openWord(w.id) },
    h('i.dot', { class: st, title: STATUS_UK[st] }), h('b', { lang: 'pt', class: genderOf(w.pt) && 'g-' + genderOf(w.pt) }, w.pt || '…'), h('span', w.uk || 'чекає на переклад')), sndBtn(w.pt));
}

/* ---------- набори ---------- */
export function deckState(d) {
  let have = 0, seen = 0, known = 0;
  for (const it of d.items) { const w = get(it.id); if (w) { have++; if (w.s?.reps) seen++; if (status(w.s) === 'known') known++; } }
  return { have, seen, known, n: d.items.length };
}
export async function addDeck(d, ids) {
  const reg = set().region, add = [];
  for (const [i, it] of d.items.entries()) {
    if (ids && !ids.has(it.id)) continue;
    const l = local(it, reg);
    if (get(it.id) || findWord(l.pt)) continue;
    add.push(newWord({ id: it.id, ...l, deck: d.id, c: Date.now() + i }));
  }
  await putMany(add);
  return add.length;
}
function decksTab(root) {
  for (const L of ['A1', 'A2', 'B1']) {
    root.append(h('h2.lvl', L), h('div.decks', DECKS.filter((d) => d.lvl === L).map((d) => {
      const s = deckState(d);
      return h('a.deck', { href: '#/words/deck/' + d.id }, h('b', d.title), h('span', d.sub),
        h('div.meter', { title: `Вивчаєте ${s.seen} з ${s.n}` }, h('i', { style: `width:${(s.seen / s.n) * 100}%` })), h('small', s.have ? `${s.seen} / ${s.n}` : nWords(s.n)));
    })));
  }
}
function pageDeck(root, id) {
  const d = DECKS.find((x) => x.id === id);
  if (!d) return go('#/words/decks');
  const reg = set().region, s = deckState(d);
  const mine = () => d.items.map((i) => get(i.id)).filter(Boolean);
  root.append(h('a.crumb', { href: '#/words/decks' }, icon('back'), 'Набори'), h('div.page-head', h('div', h('h1', d.title), h('p.muted', d.sub)), h('span.badge', d.lvl)),
    h('div.row.wrap',
      s.have < s.n && h('button.btn', { onclick: async () => { const n = await addDeck(d); refresh(); toast(n ? `Додано ${nWords(n)} до словника` : 'Усі ці слова у вас уже є'); } }, icon('plus'), s.have ? 'Додати решту' : 'Додати весь набір'),
      s.have > 0 && h('button.btn', { class: s.have < s.n ? 'ghost' : '', onclick: () => learnDeck(mine()) }, 'Вчити зараз'),
      s.have >= 4 && h('button.btn.ghost', { onclick: () => chooseMode(mine(), d.title) }, 'Інший режим')),
    h('ul.wlist', d.items.map((it) => {
      const l = local(it, reg), w = get(it.id), other = !w && findWord(l.pt);
      return h('li.d', h('div.w', h('i.dot', { class: w ? status(w.s) : 'none' }), h('b', { lang: 'pt', class: genderOf(l.pt) && 'g-' + genderOf(l.pt) }, l.pt), h('span', l.uk), l.ex && h('small', h('span', { lang: 'pt' }, hl(l.ex)), ' ', l.exUk)), sndBtn(l.pt),
        w || other ? h('span.in', { title: 'У словнику' }, icon('check')) : h('button.icon-btn', { 'aria-label': `Додати ${l.pt}`, onclick: async (e) => { const b = e.currentTarget; await addDeck(d, new Set([it.id])); b.replaceWith(h('span.in', icon('check'))); } }, icon('plus')));
    })));
}
function learnDeck(list) {
  const fresh = list.filter((w) => !w.s?.reps).slice(0, 8);
  if (fresh.length) startSession(fresh.map(newTask), { title: 'Нові слова', onDone: refresh });
  else runMode('choice', list, { onDone: refresh });
}

/* ---------- режими ---------- */
let src = 'all';
function modesTab(root) {
  const list = () => {
    const l = words().filter((w) => w.pt && w.uk);
    if (src === 'all') return l;
    if (src === 'own') return l.filter((w) => w.own);
    if (src === 'hard') return l.filter((w) => status(w.s) === 'hard' || (w.s?.lapses || 0) >= 2);
    if (src === 'seen') return l.filter((w) => w.s?.reps);
    if (src.startsWith('t:')) return l.filter((w) => (w.tags || []).includes(src.slice(2)));
    return l.filter((w) => w.deck === src);
  };
  const cnt = h('b');
  const used = DECKS.filter((d) => deckState(d).have);
  const sel = h('select', { onchange: () => { src = sel.value; upd(); } },
    [['all', 'Усі слова'], ['seen', 'Уже знайомі'], ['own', 'Додані мною'], ['hard', 'Складні']].map(([v, t]) => h('option', { value: v, selected: v === src }, t)),
    allTags().map((t) => h('option', { value: 't:' + t, selected: src === 't:' + t }, 'Мітка: ' + t)), used.map((d) => h('option', { value: d.id, selected: d.id === src }, 'Набір: ' + d.title)));
  const upd = () => { cnt.textContent = nWords(list().length); };
  upd();
  root.append(h('div.card.row.between.wrap', h('label.row', 'Вчити:', sel), cnt), modeGrid(list),
    h('p.muted.sm', 'Кожна відповідь у режимах, крім ігор, уточнює, коли показати слово знову.'));
}
export function modeGrid(list, before) {
  return h('div.modes', MODES.map((m) => {
    const ok = !m.need || m.need();
    return h('button.mode', { disabled: !ok, onclick: () => { before?.(); const l = list(); if (!l.length) return toast('Тут немає слів. Додайте свої або візьміть готовий набір', 'Набори', () => go('#/words/decks')); runMode(m.id, l, { onDone: refresh }); } },
      icon(m.ic), h('b', m.t), h('span', ok ? m.d : m.id === 'speak' ? 'Потрібен Chrome або Safari та інтернет' : 'На пристрої немає португальського голосу'));
  }));
}
export function chooseMode(list, title) { sheet(title, (b, close) => b.append(modeGrid(() => list, close)), { wide: true }); }
