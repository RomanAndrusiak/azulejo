// Розділ «Поступ»: мозаїка року, памʼять, прогноз
import { h, tile, plural, nWords, dayKey, dayStart, genderOf } from './util.js';
import * as store from './store.js';
import { status, STATUS_UK, memory } from './srs.js';
import { studyable } from './study.js';
import { lessonLevel } from './grammar.js';
import { LESSONS } from '../data/grammar.js';
import { openWord } from './words.js';

const lvOf = (n, goal) => (n ? Math.min(4, Math.max(1, Math.ceil((n / goal) * 4))) : 0);

export function monthMosaic(weeks) {
  const goal = store.set().goal, now = new Date(Date.now() - 4 * 36e5), dow = (now.getDay() + 6) % 7;
  const grid = h('div.mosaic', { style: `--w:${weeks}`, role: 'img', 'aria-label': 'Мозаїка занять' });
  for (let w = weeks - 1; w >= 0; w--) for (let d = 0; d < 7; d++) {
    const off = w * 7 + dow - d;
    if (off < 0) { grid.append(h('span')); continue; }
    const t = new Date(); t.setDate(t.getDate() - off);
    const s = store.dayStat(dayKey(+t));
    grid.append(tile(lvOf(s.n, goal), `${t.toLocaleDateString('uk', { day: 'numeric', month: 'long' })}: ${s.n} ${plural(s.n, 'відповідь', 'відповіді', 'відповідей')}`));
  }
  return grid;
}

export function pageStats(root) {
  const ws = studyable(), days = store.all('d');
  const sum = days.map((d) => store.dayStat(d.id.slice(2))).reduce((a, s) => ({ n: a.n + s.n, ok: a.ok + s.ok, ms: a.ms + s.ms }), { n: 0, ok: 0, ms: 0 });
  const st = { new: 0, learn: 0, known: 0, hard: 0 };
  ws.forEach((w) => st[status(w.s)]++);
  const streak = store.streak(), hrs = sum.ms / 36e5;
  const active = days.filter((d) => store.dayStat(d.id.slice(2)).n >= store.MIN_DAY).length;
  const weeks = innerWidth > 1100 ? 40 : innerWidth > 700 ? 30 : 15;

  root.append(h('div.page-head', h('h1', 'Поступ')),
    h('section.card', h('h2', 'Ваша мозаїка'), h('p.muted', active ? `Кожен день занять — плитка. Що ближче до денної цілі, то складніший візерунок. Викладено ${active}.` : 'Кожен день занять додаватиме сюди плитку. Що ближче до денної цілі, то складніший візерунок.'), monthMosaic(weeks),
      h('div.legend', 'менше', [0, 1, 2, 3, 4].map((l) => tile(l)), 'ціль')),
    h('dl.nums', [[streak, plural(streak, 'день поспіль', 'дні поспіль', 'днів поспіль')], [st.known, 'знаю міцно'], [st.learn + st.hard, 'вивчаю'], [sum.n ? Math.round((sum.ok / sum.n) * 100) + '%' : '—', 'правильних відповідей'], [hrs < 1 ? Math.round(sum.ms / 6e4) + ' хв' : hrs.toFixed(1).replace('.', ',') + ' год', 'за заняттями']].map(([n, t]) => h('div', h('dd', String(n)), h('dt', t)))));

  /* прогноз */
  const end = dayStart(1), fc = Array(14).fill(0);
  ws.forEach((w) => { if (w.s?.reps) { const i = Math.max(0, Math.floor((w.s.due - end) / 864e5) + 1); if (i < 14) fc[i]++; } });
  const max = Math.max(1, ...fc);
  root.append(h('div.cols',
    h('section.card', h('h2', 'Повторення на два тижні'), h('div.bars', fc.map((n, i) => {
      const t = new Date(Date.now() + i * 864e5);
      return h('div', { title: `${t.toLocaleDateString('uk', { weekday: 'long', day: 'numeric', month: 'long' })}: ${nWords(n)}` }, h('small', n || ''), h('i', { style: `height:${(n / max) * 100}%` }), h('span', i === 0 ? 'сьог.' : String(t.getDate())));
    }))),
    h('section.card', h('h2', 'Словник'), ws.length ? [h('div.stack', ['known', 'learn', 'hard', 'new'].map((k) => st[k] > 0 && h('i', { class: k, style: `flex:${st[k]}`, title: `${STATUS_UK[k]}: ${st[k]}` }))),
      h('ul.keys', ['known', 'learn', 'hard', 'new'].map((k) => h('li', h('i.dot', { class: k }), STATUS_UK[k], h('b', String(st[k])))))] : h('p.muted', 'Слів поки немає.'),
      ws.length > 0 && h('p.muted.sm', `Просто зараз ви б пригадали приблизно ${nWords(Math.round(ws.reduce((a, w) => a + memory(w.s), 0)))}.`))));

  /* граматика й складні слова */
  const weak = ws.filter((w) => w.s?.lapses).sort((a, b) => b.s.lapses - a.s.lapses).slice(0, 8);
  root.append(h('div.cols', h('section.card', h('h2', 'Граматика'), h('div.gmos', LESSONS.map((l) => h('a', { href: '#/grammar/l/' + l.id, title: l.title, 'aria-label': l.title }, tile(lessonLevel(l.id)))))),
    weak.length > 0 && h('section.card', h('h2', 'Найупертіші слова'), h('ul.mini', weak.map((w) => h('li', h('button.link', { lang: 'pt', onclick: () => openWord(w.id) }, w.pt), h('span', w.uk), h('small', `забуто ${w.s.lapses} р.`)))))));
}
