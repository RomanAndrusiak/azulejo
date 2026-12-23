// Розділ «Читання»: торкніться слова — переклад; ще раз — і воно у словнику разом із реченням
import { h, icon, clear, sheet, toast, norm, bare, uid, confirmBox, nWords } from './util.js';
import * as store from './store.js';
import { status } from './srs.js';
import { TEXTS } from '../data/texts.js';
import { lookup, translate, fillMissing } from './dict.js';
import { speak, stop, canSpeak } from './speech.js';
import { openAdd, sndBtn } from './words.js';
import { refresh, go } from './app.js';

const { get, put, set, words, newWord, findWord } = store;
const splitLines = (t) => t.replace(/\r/g, '').split('\n').flatMap((p) => p.match(/[^.!?…]+[.!?…]+["»”)]*|[^.!?…]+$/g) || []).map((s) => s.trim()).filter(Boolean);

export function pageRead(root, [id]) {
  if (id) return pageText(root, id);
  const mine = store.all('r').sort((a, b) => b.u - a.u);
  root.append(h('div.page-head', h('h1', 'Читання'), h('button.btn', { onclick: () => editText() }, icon('plus'), 'Свій текст')),
    h('p.muted', 'Торкніться незнайомого слова — побачите переклад і зможете одразу додати його до словника разом із реченням.'));
  if (mine.length) root.append(h('h2', 'Мої тексти'), h('div.texts', mine.map((t) => h('a.text', { href: '#/read/' + t.id }, h('b', { lang: 'pt' }, t.title), h('span', t.text.slice(0, 70))))));
  root.append(h('h2', 'Готові'), h('div.texts', TEXTS.map((t) => h('a.text', { href: '#/read/' + t.id }, h('span.badge', t.lvl), h('b', { lang: 'pt' }, t.pt), h('span', t.uk)))));
}

export function editText(t) {
  sheet(t ? 'Редагувати текст' : 'Свій текст', (b, close) => {
    const ti = h('input', { value: t?.title || '', placeholder: 'Назва (необов’язково)', lang: 'pt' }), ta = h('textarea', { rows: 10, lang: 'pt', placeholder: 'Вставте новину, пісню, лист із роботи чи повідомлення від сусіда…' }, t?.text || '');
    b.append(h('form.form', { onsubmit: async (e) => {
      e.preventDefault();
      const text = ta.value.trim();
      if (!text) return ta.focus();
      const id = t?.id || 'r:' + uid();
      await put({ ...(t || {}), id, t: 'r', text, title: ti.value.trim() || text.split(/\s+/).slice(0, 5).join(' ') });
      close();
      if (t) refresh(); else go('#/read/' + id);
    } }, h('label.f', h('span', 'Назва'), ti), h('label.f', h('span', 'Текст португальською'), ta), h('button.btn.big.wide', 'Читати')));
  });
}

function pageText(root, id) {
  const own = id.startsWith('r:') ? get(id) : null, t = own || TEXTS.find((x) => x.id === id);
  if (!t) return go('#/read');
  const lines = own ? splitLines(own.text).map((l) => [l, own.tr?.[l] || '']) : t.lines;
  let known = new Map();
  const index = () => { known = new Map(); for (const w of words()) { known.set(norm(bare(w.pt)), w); known.set(norm(w.pt), w); } };
  index();
  const find = (w) => { const k = norm(w); if (known.has(k)) return known.get(k); const l = lookup(w); return l && !l.small ? known.get(norm(l.pt)) : undefined; };
  const spans = [];
  let playing = 0;

  const body = h('div.reader', { lang: 'pt' });
  lines.forEach(([pt, uk]) => {
    const trBox = h('small.r-tr', { lang: 'uk', hidden: true }, uk);
    const tr = async () => {
      if (!trBox.textContent) {
        trBox.textContent = '…'; trBox.hidden = false;
        const r = await translate(pt).catch((e) => { if (e.quota) toast(e.message); return []; });
        trBox.textContent = r[0] || (navigator.onLine ? 'Не вдалося перекласти' : 'Переклад речень вашого тексту потребує інтернету');
        if (r[0] && own) { const c = get(own.id); put({ ...c, tr: { ...(c.tr || {}), [pt]: r[0] } }); } else if (!r[0]) setTimeout(() => { trBox.textContent = ''; trBox.hidden = true; }, 2500);
        return;
      }
      trBox.hidden = !trBox.hidden;
    };
    const p = h('p.r-line');
    for (const part of pt.split(/([\p{L}]+(?:[-’'][\p{L}]+)*)/u)) {
      if (!/\p{L}/u.test(part)) { p.append(part); continue; }
      const w = find(part), s = h('button.r-w', { class: w ? status(w.s) : '', type: 'button', onclick: () => popup(s, part, pt, uk) }, part);
      spans.push([s, part]);
      p.append(s);
    }
    p.append(h('span.r-act', canSpeak() && sndBtn(pt), h('button.link', { lang: 'uk', type: 'button', onclick: tr }, 'переклад')), trBox);
    body.append(p);
  });

  function popup(el, raw, line, lineUk) {
    document.querySelector('.r-pop')?.remove();
    spans.forEach(([s]) => s.classList.remove('sel'));
    el.classList.add('sel');
    speak(raw);
    const have = find(raw), l = lookup(raw);
    const tr = h('b', have?.uk || l?.uk || '…');
    let pt = have?.pt || l?.pt || raw.toLowerCase(), uk = have?.uk || l?.uk || '';
    const act = h('div.row');
    const bAdd = h('button.btn.sm', { onclick: async () => {
      const at = line.indexOf(raw);
      const ex = line.length < 160 ? line.slice(0, at) + '[' + raw + ']' + line.slice(at + raw.length) : '';
      if (!findWord(pt)) await put(newWord({ pt, uk, ex, exUk: ex ? lineUk : '', own: 1, ...(l?.id && !get(l.id) ? { id: l.id, deck: l.deck } : {}) }));
      if (!uk) fillMissing();
      index(); spans.forEach(([s, w]) => { const f = find(w); if (f) s.className = 'r-w ' + status(f.s); });
      pop.remove(); toast(uk ? `Додано: ${pt} — ${uk}` : `Додано: ${pt}`);
    } }, icon('plus'), 'До словника');
    const pop = h('div.r-pop', { role: 'status' },
      h('div', h('span', { lang: 'pt' }, pt, l?.form && !have ? h('small', ` ← ${raw}`) : ''), tr), act, h('button.icon-btn', { 'aria-label': 'Закрити', onclick: () => { pop.remove(); el.classList.remove('sel'); } }, icon('x')));
    if (have) act.append(h('span.in', icon('check'), 'у словнику'));
    else if (!l?.small) act.append(bAdd, h('button.btn.ghost.sm', { onclick: () => { pop.remove(); openAdd({ pt, uk, ex: line.length < 160 ? line : '', exUk: lineUk }); } }, 'Змінити'));
    document.body.append(pop);
    if (!have && !l) translate(raw.toLowerCase()).then((r) => { uk = r[0] || ''; tr.textContent = r.join(', ') || (navigator.onLine ? 'перекладу не знайшли' : 'без інтернету перекладу немає, але слово можна зберегти'); }).catch((e) => { tr.textContent = e.quota ? 'ліміт перекладача на сьогодні вичерпано, але слово можна зберегти' : 'перекладу не знайшли'; });
  }
  const play = async () => {
    const my = ++playing;
    const ps = [...body.children];
    for (let i = 0; i < lines.length; i++) {
      if (my !== playing || !body.isConnected) return;
      ps.forEach((p, j) => p.classList.toggle('now', j === i));
      await new Promise((r) => speak(lines[i][0], { onend: r }));
    }
    ps.forEach((p) => p.classList.remove('now'));
  };
  const all = lines.map((l) => l[0]).join(' ').match(/\p{L}+/gu) || [], uniq = [...new Set(all.map(norm))], seen = uniq.filter((w) => find(w) || lookup(w)?.small).length;
  root.append(h('a.crumb', { href: '#/read' }, icon('back'), 'Читання'), h('div.page-head', h('div', h('h1', { lang: 'pt' }, own ? t.title : t.pt), !own && h('p.muted', t.uk)), !own && h('span.badge', t.lvl)),
    h('div.row.wrap', canSpeak() && h('button.btn', { onclick: play }, icon('play'), 'Слухати все'), canSpeak() && h('button.btn.ghost', { onclick: () => { playing++; stop(); } }, 'Стоп'),
      own && h('button.btn.ghost', { onclick: () => editText(own) }, 'Редагувати'),
      own && h('button.btn.ghost.bad', { onclick: async () => { if (await confirmBox('Видалити текст?', `«${own.title}» зникне з ваших текстів. Додані з нього слова залишаться.`, 'Видалити')) { store.del(own.id); go('#/read'); } } }, 'Видалити')),
    h('p.muted.sm', `${nWords(uniq.length)}, вам знайомі ${Math.round((seen / Math.max(1, uniq.length)) * 100)}%`), body);
  return () => { playing++; stop(); document.querySelector('.r-pop')?.remove(); };
}
