// Вбудований словник (офлайн) + переклад через MyMemory (онлайн)
import { DECKS, local } from '../data/decks.js';
import { VERBS } from '../data/verbs.js';
import { conj, TENSES, gerund, participle } from './conj.js';
import { norm, bare, stripAcc, isCyr } from './util.js';
import { set, words, put, get } from './store.js';

let D = null, F = null, reg = '';
function build() {
  const region = set().region;
  if (D && reg === region) return;
  reg = region;
  D = new Map();
  const add = (k, e) => { k = norm(k); if (k && !D.has(k)) D.set(k, e); };
  for (const d of DECKS) for (const it of d.items) {
    const e = { ...local(it, region), id: it.id, deck: d.id };
    add(e.pt, e);
    add(bare(e.pt), e);
    if (region === 'br' && it.br) add(it.pt, { ...e, pt: it.pt }); // португальський варіант теж упізнаємо
    for (const p of e.pt.split('/')) add(p, e);
  }
  for (const v of VERBS) add(v.inf, { pt: v.inf, uk: v.uk, ex: '', exUk: '' });
  F = new Map();
  const inf = new Set(VERBS.map((v) => v.inf));
  const EXTRA = { pode: 'poder' };
  for (const i of inf) {
    for (const t in TENSES) for (const f of conj(i, t, region)) if (!F.has(f)) F.set(f, i);
    F.set(gerund(i), i);
    for (const p of [participle(i)]) for (const x of [p, p.replace(/o$/, 'a'), p + 's', p.replace(/o$/, 'as')]) if (!F.has(x)) F.set(x, i);
  }
  for (const [k, v] of Object.entries(EXTRA)) F.set(k, v);
  for (const f of ['é', 'és', 'são', 'sou', 'somos', 'era', 'eram']) F.set(f, 'ser');
}

// службові слова, яких немає в наборах
const SMALL = {
  o: 'означений артикль (ч. р.); його', a: 'означений артикль (ж. р.); до, о; її', os: 'артикль (ч. р., мн.); їх', as: 'артикль (ж. р., мн.); їх', um: 'один; якийсь', uma: 'одна; якась',
  de: 'з, від, (чий)', do: 'de + o', da: 'de + a', dos: 'de + os', das: 'de + as', em: 'в, на', no: 'em + o — в, на', na: 'em + a — в, на', nos: 'em + os; нас, нам', nas: 'em + as',
  ao: 'a + o — до', à: 'a + a — до', aos: 'a + os', às: 'a + as; о (котрій)', por: 'через, за', pelo: 'por + o', pela: 'por + a', num: 'em + um', numa: 'em + uma', que: 'що, який', eu: 'я', tu: 'ти',
  ele: 'він', ela: 'вона', nós: 'ми', eles: 'вони', elas: 'вони (жін.)', você: 'Ви; ти (Бразилія)', vocês: 'ви', me: 'мене, мені', te: 'тебе, тобі', se: 'себе, -ся; якщо', lhe: 'йому, їй, Вам', lhes: 'їм',
  meu: 'мій', minha: 'моя', teu: 'твій', tua: 'твоя', seu: 'Ваш, його', sua: 'Ваша, її', nosso: 'наш', nossa: 'наша', dela: 'її', dele: 'його', este: 'цей', esta: 'ця', esse: 'цей (біля тебе)', essa: 'ця (біля тебе)',
  aquele: 'той', aquela: 'та', isso: 'це, те', aquilo: 'те', há: 'є, існує; тому (час)', lá: 'там', comigo: 'зі мною', contigo: 'з тобою', senhor: 'пан', senhora: 'пані', claro: 'звісно', pois: 'так; отож', mesmo: 'саме; справді',
  outro: 'інший', outra: 'інша', cada: 'кожен', todo: 'весь', toda: 'вся', todos: 'усі', todas: 'усі', gente: 'люди', coisa: 'річ', vez: 'раз', mim: 'мене, мені',
};

/** Пошук слова з тексту: точна форма → дієслівна форма → множина / жіночий рід */
export function lookup(raw) {
  build();
  const w = norm(raw);
  if (!w) return null;
  if (SMALL[w]) return { pt: w, uk: SMALL[w], small: 1 };
  if (D.has(w)) return D.get(w);
  const clean = w.replace(/-(me|te|se|nos|o|a|os|as|lhe|lhes|lo|la|los|las|no|na)$/, '');
  if (clean !== w && (F.has(clean) || D.has(clean))) return lookup(clean);
  if (F.has(w)) { const i = F.get(w); return { ...D.get(i), form: w }; }
  const tries = [
    w.replace(/ões$|ães$|ãos$/, 'ão'), w.replace(/ais$/, 'al'), w.replace(/éis$/, 'el'), w.replace(/ns$/, 'm'), w.replace(/([rzs])es$/, '$1'),
    w.replace(/s$/, ''), w.replace(/as?$/, 'o'), w.replace(/os$/, 'o'), w.replace(/esas?$/, 'ês'), w.replace(/oras?$/, 'or'), w.replace(/inhos?$/, 'o'), w.replace(/inhas?$/, 'a'),
  ];
  for (const t of tries) if (t !== w && t.length > 1 && D.has(t)) return { ...D.get(t), form: w };
  return null;
}

/** Підказки під час введення: пошук за початком з обох мов */
export function suggest(q, n = 6) {
  build();
  const cyr = isCyr(q), k = stripAcc(norm(q));
  if (k.length < 2) return [];
  const out = [], ids = new Set();
  const score = (e) => {
    if (cyr) {
      const parts = norm(e.uk.replace(/[,;/()]/g, ' ')).split(' ');
      const u = stripAcc(norm(e.uk));
      if (e.uk.toLowerCase().split(/[,;(]/).some((p) => stripAcc(norm(p)) === k)) return 3;
      return u.startsWith(k) ? 2 : parts.some((p) => stripAcc(p).startsWith(k)) ? 1 : 0;
    }
    const b = stripAcc(norm(bare(e.pt)));
    return b === k || stripAcc(norm(e.pt)) === k ? 3 : b.startsWith(k) || stripAcc(norm(e.pt)).startsWith(k) ? 2 : 0;
  };
  for (const e of D.values()) { const s = score(e); if (s && !ids.has(e.pt)) { ids.add(e.pt); out.push([s, e]); } }
  out.sort((a, b) => b[0] - a[0] || a[1].pt.length - b[1].pt.length);
  const res = out.slice(0, n).map((x) => x[1]);
  if (!cyr && !res.length) { const l = lookup(q); if (l && !l.small) res.push(l); }
  return res;
}

const cache = new Map();
/** Онлайн-переклад. Повертає варіанти або [] */
export async function translate(text, from = 'pt') {
  text = text.trim();
  const st = set();
  if (!text || !navigator.onLine || !st.autoTr) return [];
  const key = from + text.toLowerCase();
  if (cache.has(key)) return cache.get(key);
  const pt = st.region === 'br' ? 'pt-BR' : 'pt-PT';
  const pair = from === 'pt' ? `${pt}|uk` : `uk|${pt}`;
  const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pair)}`);
  if (r.status === 429) throw Object.assign(new Error('Денний ліміт безкоштовного перекладача вичерпано. Впишіть переклад самі або зачекайте до завтра'), { quota: 1 });
  if (!r.ok) return [];
  const j = await r.json();
  const okLang = (t) => (from === 'pt' ? isCyr(t) && !/[ыэёъ]/i.test(t) : !isCyr(t));
  // нейронний переклад надійніший за «народні» корпуси — ставимо його першим
  const good = (j.matches || []).filter((m) => +m.match > 0.8), mt = (m) => /^MT/.test(m['created-by'] || '');
  const list = [...good.filter(mt), { translation: j.responseData?.translatedText }, ...good.filter((m) => !mt(m)).sort((a, b) => b.match - a.match)].map((m) => m.translation)
    .filter((t) => t && okLang(t) && !/MYMEMORY|INVALID|<|&\w+;/i.test(t) && t.length < text.length * 4 + 20)
    .map((t) => (text.includes(' ') && text.length > 25 ? t.trim() : t.trim().replace(/[.!]$/, '').toLowerCase()));
  const res = [...new Set(list)].slice(0, 4);
  if (res.length) cache.set(key, res);
  return res;
}

/** Дозаповнити слова, які записали без інтернету й без перекладу */
let filling = false;
export async function fillMissing() {
  if (filling || !navigator.onLine || !set().autoTr) return 0;
  filling = true;
  let n = 0;
  try {
    for (const w of words().filter((w) => !w.uk || !w.pt).slice(0, 30)) {
      const from = w.pt ? 'pt' : 'uk';
      const own = w.pt ? lookup(w.pt) : null;
      const t = own && !own.small ? [own.uk] : await translate(w.pt || w.uk, from);
      const cur = get(w.id);
      if (t[0] && cur && (!cur.uk || !cur.pt)) { await put({ ...cur, [from === 'pt' ? 'uk' : 'pt']: t[0], auto: 1 }); n++; }
    }
  } catch { /* спробуємо наступного разу */ }
  filling = false;
  return n;
}

/** Здогад про артикль за закінченням */
export function guessArticle(pt, uk = '') {
  const w = pt.trim().toLowerCase();
  if (!w || /\s/.test(w)) return '';
  if (/^(guarda|para|porta|saca|abre|quebra|arranha)-/.test(w)) return 'o'; // o guarda-chuva
  if (/(ção|são|dade|gem|tude)$/.test(w)) return 'a';
  if (/ema$|oma$|ama$/.test(w)) return 'o';
  if (/a$/.test(w)) return 'a';
  if (/(o|or|al|el|ol|ume|im|om)$/.test(w)) return 'o';
  return '';
}
