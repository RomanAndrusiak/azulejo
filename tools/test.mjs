// Перевірки даних, відмінювання та алгоритму повторень: node tools/test.mjs
import assert from 'node:assert/strict';
import { DECKS } from '../data/decks.js';
import { LESSONS, exercises } from '../data/grammar.js';
import { VERBS } from '../data/verbs.js';
import { TEXTS } from '../data/texts.js';
import { conj, participle, gerund, TENSES } from '../js/conj.js';
import { rate, interval, memory } from '../js/srs.js';
import { check, plainEx, bare, norm, stripAcc } from '../js/util.js';

let bad = 0;
const err = (...a) => { bad++; console.log('✗', ...a); };

/* набори */
let n = 0;
const ids = new Set(), seen = new Map();
for (const d of DECKS) for (const it of d.items) {
  n++;
  if (ids.has(it.id)) err('id двічі', it.id);
  ids.add(it.id);
  if (!it.pt || !it.uk || !it.ex || !it.exUk) err('порожнє поле', it.pt, it);
  if ((it.ex.match(/\[/g) || []).length !== 1 || !/\[[^\]]+\]/.test(it.ex)) err('немає [слова]', it.pt, it.ex);
  if (/[а-яіїєґ]/i.test(it.pt + it.ex)) err('кирилиця в португальській', it.pt, it.ex);
  if (/[a-z]/i.test(it.uk)) { if (!/[()]/.test(it.uk)) err('латиниця в перекладі', it.uk); }
  if (seen.has(it.pt)) console.log('· повтор слова', it.pt, seen.get(it.pt), d.id);
  seen.set(it.pt, d.id);
}
/* граматика */
let g = 0;
for (const l of LESSONS) {
  for (const e of l.ex.map((_, i) => i)) g++;
  for (const reg of ['pt', 'br']) {
    const ex = exercises(l, reg);
    if (ex.length < 6) err('мало вправ', l.id, reg, ex.length);
    for (const e of ex) if (e.kind === 'gap') {
      if (e.s.split('___').length !== 2) err('пропусків ≠ 1', l.id, e.s);
      if (e.wrong.length !== 3) err('хибних ≠ 3', l.id, e.s);
      if (e.wrong.includes(e.a)) err('хибний = правильний', l.id, e.s);
      if (new Set(e.wrong).size !== e.wrong.length) err('повтор хибних', l.id, e.s);
      if (!e.note || !e.uk) err('без пояснення', l.id, e.s);
      if (e.wrong.some((w) => stripAcc(norm(w)) === stripAcc(norm(e.a)))) e.acc = 1;
    }
  }
}
for (const t of TEXTS) for (const l of t.lines) if (l.length !== 2) err('текст', t.id, l);

/* відмінювання: звірка з еталоном */
const T = {
  'falar pres': 'falo falas fala falamos falam', 'falar perf': 'falei falaste falou falámos falaram', 'ficar perf': 'fiquei ficaste ficou ficámos ficaram',
  'pagar cpres': 'pague pagues pague paguemos paguem', 'começar cpres': 'comece comeces comece comecemos comecem', 'começar perf': 'comecei começaste começou começámos começaram',
  'conhecer pres': 'conheço conheces conhece conhecemos conhecem', 'proteger pres': 'protejo proteges protege protegemos protegem', 'seguir cpres': 'siga sigas siga sigamos sigam',
  'dormir cpres': 'durma durmas durma durmamos durmam', 'sair perf': 'saí saíste saiu saímos saíram', 'sair impf': 'saía saías saía saíamos saíam', 'sair cpres': 'saia saias saia saiamos saiam',
  'sair cimpf': 'saísse saísses saísse saíssemos saíssem', 'sair cfut': 'sair saíres sair sairmos saírem', 'sair inf': 'sair saíres sair sairmos saírem',
  'construir perf': 'construí construíste construiu construímos construíram', 'fazer cfut': 'fizer fizeres fizer fizermos fizerem', 'fazer cimpf': 'fizesse fizesses fizesse fizéssemos fizessem',
  'ser cimpf': 'fosse fosses fosse fôssemos fossem', 'ir cfut': 'for fores for formos forem', 'ver cfut': 'vir vires vir virmos virem', 'vir cfut': 'vier vieres vier viermos vierem',
  'comer cimpf': 'comesse comesses comesse comêssemos comessem', 'falar cimpf': 'falasse falasses falasse falássemos falassem', 'abrir cimpf': 'abrisse abrisses abrisse abríssemos abrissem',
  'dizer fut': 'direi dirás dirá diremos dirão', 'pôr fut': 'porei porás porá poremos porão', 'pôr inf': 'pôr pores pôr pormos porem', 'pôr cpres': 'ponha ponhas ponha ponhamos ponham',
  'passear pres': 'passeio passeias passeia passeamos passeiam', 'passear cpres': 'passeie passeies passeie passeemos passeiem', 'ver impf': 'via vias via víamos viam', 'ler perf': 'li leste leu lemos leram',
  'ser imp': '— sê seja sejamos sejam', 'fazer imp': '— faz faça façamos façam', 'falar imp': '— fala fale falemos falem', 'perder cpres': 'perca percas perca percamos percam',
  'poder cfut': 'puder puderes puder pudermos puderem', 'ter cond': 'teria terias teria teríamos teriam', 'pedir cpres': 'peça peças peça peçamos peçam', 'chegar inf': 'chegar chegares chegar chegarmos chegarem',
  'trazer cond': 'traria trarias traria traríamos trariam', 'distinguir pres': 'distingo distingues distingue distinguimos distinguem', 'ir impf': 'ia ias ia íamos iam', 'jogar perf': 'joguei jogaste jogou jogámos jogaram',
};
for (const [k, v] of Object.entries(T)) { const [i, t] = k.split(' '), got = conj(i, t).join(' '); if (got !== v) err(k, got); }
for (const { inf } of VERBS) for (const t in TENSES) for (const f of conj(inf, t)) if (!f || /undefined/.test(f)) err('форма', inf, t, f);
for (const [i, p, ge] of [['sair', 'saído', 'saindo'], ['pôr', 'posto', 'pondo'], ['comer', 'comido', 'comendo'], ['vir', 'vindo', 'vindo'], ['seguir', 'seguido', 'seguindo']])
  { if (participle(i) !== p) err('part', i, participle(i)); if (gerund(i) !== ge) err('ger', i, gerund(i)); }
/* форми у вправах мають збігатися з рушієм, якщо інфінітив указано */

/* FSRS */
assert.equal(interval(10), 10);
let c = rate(null, 3, { fuzz: false }), now = Date.now();
const iv = [c.ivl];
for (let i = 0; i < 6; i++) { now = c.due + 36e5; c = rate(c, 3, { now, fuzz: false }); iv.push(c.ivl); }
console.log('інтервали при «добре»:', iv.join(' → '));
for (let i = 1; i < iv.length; i++) assert(iv[i] > iv[i - 1]);
const before = c.s; c = rate(c, 1, { now: c.due + 36e5 });
assert(c.s < before && c.ivl === 1 && c.lapses === 1);
assert(memory(c, c.last) === 1);

/* перевірка відповідей */
const q = (a, b, r) => { const x = check(a, b); if (x.res !== r) err('check', a, b, x.res, '≠', r); };
q('a casa', 'a casa', 'exact'); q('casa', 'a casa', 'exact'); q('o casa', 'a casa', 'article'); q('pao', 'o pão', 'accent'); q('Olá!', 'olá', 'exact');
q('comboyo', 'o comboio', 'typo'); q('mesa', 'a casa', 'wrong'); q('', 'a', 'wrong'); q('dois', 'dois / duas', 'exact'); q('ser', 'ter', 'wrong');

console.log(`${DECKS.length} наборів, ${n} слів, ${LESSONS.length} уроків, ${g} вправ, ${VERBS.length} дієслів, ${TEXTS.length} текстів`);
console.log(bad ? `ПОМИЛОК: ${bad}` : 'Усе гаразд');
process.exit(bad ? 1 : 0);
