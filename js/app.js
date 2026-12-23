// Точка входу: маршрути, каркас, «Сьогодні», оновлення застосунку
import { h, $, icon, clear, toast, plural, nWords, tile, dayKey, isCyr } from './util.js';
import * as store from './store.js';
import * as cloud from './sync.js';
import { pageWords, openAdd, addDeck, chooseMode } from './words.js';
import { pageGrammar, nextLesson } from './grammar.js';
import { pageRead } from './reader.js';
import { pageStats, monthMosaic } from './stats.js';
import { pageSettings, applyTheme } from './settings.js';
import { pageAuth, onboarding } from './auth.js';
import { dueWords, freshWords, newQuota, dueLessons, dailyTasks, startSession, runMode, isActive, studyable, newTask } from './study.js';
import { fillMissing } from './dict.js';
import { DECKS } from '../data/decks.js';
import { TEXTS } from '../data/texts.js';
import { status } from './srs.js';
import { canSpeak } from './speech.js';

const { S, set, get } = store;
const NAV = [['today', 'home', 'Сьогодні'], ['words', 'words', 'Слова'], ['grammar', 'grammar', 'Граматика'], ['read', 'read', 'Читання'], ['stats', 'stats', 'Поступ']];
const PAGES = { today: pageToday, words: pageWords, grammar: pageGrammar, read: pageRead, stats: pageStats, settings: pageSettings };
let leave = null;

export const go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

export function render(keepScroll = false) {
  if (!S.acc) { leave?.(); leave = null; document.body.classList.remove('has-nav'); return pageAuth($('#app')); }
  const [page = 'today', ...rest] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const fn = PAGES[page] || pageToday, y = scrollY;
  leave?.(); leave = null;
  const main = h('main#main', { tabindex: '-1' });
  clear($('#app')).append(frame(PAGES[page] ? page : 'today'), main);
  document.body.classList.add('has-nav');
  document.body.dataset.page = page;
  leave = fn(main, rest.map(decodeURIComponent)) || null;
  scrollTo(0, keepScroll ? y : 0);
}
/** Перемалювати сторінку після зміни даних, не збиваючи прокрутку */
export const refresh = () => { if (!isActive()) render(true); };

function frame(page) {
  const a = S.acc, nDue = dueWords().length;
  return h('header.side', h('a.logo', { href: '#/today' }, tile(4), h('span', 'Azulejo')),
    h('nav', { 'aria-label': 'Розділи' }, NAV.map(([id, ic, t]) => h('a', { href: '#/' + id, 'aria-current': id === page && 'page' }, icon(ic), h('span', t), id === 'today' && nDue > 0 && h('i.cnt', nDue > 99 ? '99+' : String(nDue))))),
    h('button.btn.add', { onclick: () => openAdd(), title: 'Клавіша N' }, icon('plus'), h('span', 'Нове слово')),
    h('a.me', { href: '#/settings', 'aria-label': 'Акаунт і налаштування', 'aria-current': page === 'settings' && 'page' }, h('b.ava', a.name.trim()[0]?.toUpperCase() || '?'), h('span', a.name), syncDot()));
}
function syncDot() {
  if (!S.acc.cloud) return null;
  const d = h('i.sync');
  const upd = () => { const s = cloud.state; d.className = 'sync ' + s.s; d.title = { idle: 'Очікує', busy: 'Синхронізується…', ok: 'Усе збережено в хмарі', offline: 'Без інтернету. Зміни збережено на пристрої', error: 'Не вдалося синхронізувати: ' + s.err }[s.s]; };
  upd();
  d._upd = upd;
  return d;
}

/* =============== Сьогодні =============== */
function pageToday(root) {
  const st = set(), due = dueWords(), fresh = freshWords(), nNew = Math.min(newQuota(), fresh.length), gr = dueLessons();
  const d = store.dayStat(), streak = store.streak(), hour = new Date().getHours();
  const hi = hour < 5 ? 'Boa noite' : hour < 13 ? 'Bom dia' : hour < 20 ? 'Boa tarde' : 'Boa noite';
  const total = due.length + nNew + gr.length;
  const bits = [due.length && `${nWords(due.length)} на повторення`, nNew && `${nNew} ${plural(nNew, 'нове', 'нові', 'нових')}${due.length ? '' : ' ' + plural(nNew, 'слово', 'слова', 'слів')}`, gr.length && `${gr.length} ${plural(gr.length, 'тема', 'теми', 'тем')} граматики`].filter(Boolean);
  const start = () => startSession(dailyTasks(), { title: 'Щоденне заняття', onDone: refresh });
  const min = Math.max(1, Math.round((Math.min(60, due.length) * 9 + nNew * 45 + gr.length * 40) / 60));

  root.append(h('section.hero', h('div.hero-bg', { 'aria-hidden': 'true' }, Array.from({ length: 24 }, (_, i) => tile([3, 4, 2, 4, 3, 1][(i * 5 + (i >> 2)) % 6]))),
    h('div.hero-in', h('p.hi', { lang: 'pt' }, `${hi}!`),
      total ? h('h1', bits.join(', ')) : h('h1', studyable().length ? 'На сьогодні все повторено' : 'Почнімо зі слів'),
      total ? h('div.row.wrap', h('button.btn.big.sun', { onclick: start }, 'Почати заняття'), h('span.sm', `приблизно ${min} хв`))
        : h('div.row.wrap', fresh.length ? h('button.btn.big.sun', { onclick: () => startSession(fresh.slice(0, 5).map(newTask), { title: 'Ще нові слова', onDone: refresh }) }, 'Ще 5 нових слів') : h('a.btn.big.sun', { href: '#/words/decks' }, 'Обрати набір слів'),
          studyable().length >= 4 && h('button.btn.big.line', { onclick: () => chooseMode(studyable(), 'Потренуватися') }, 'Потренуватися')),
      week(st.goal),
      h('p.goal', d.n >= st.goal ? `Денну ціль виконано: ${d.n} ${plural(d.n, 'відповідь', 'відповіді', 'відповідей')}.` : `Сьогодні ${d.n} з ${st.goal} відповідей.`, streak > 0 && ` Серія: ${streak} ${plural(streak, 'день', 'дні', 'днів')}.`))));

  /* швидке додавання */
  const q = h('input', { placeholder: 'Почули нове слово? Запишіть його тут', 'aria-label': 'Нове слово', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });
  root.append(h('form.quick', { onsubmit: (e) => { e.preventDefault(); openAdd({ pt: q.value.trim() }); q.value = ''; } }, icon('plus'), q, h('button.btn', { type: 'submit' }, 'Додати')));

  const empty = store.words().filter((w) => !w.uk || !w.pt).length;
  if (empty) root.append(h('p.tip', `${nWords(empty)} ще без перекладу. `, navigator.onLine ? h('button.link', { onclick: async () => { const n = await fillMissing(); toast(n ? `Перекладено: ${nWords(n)}` : 'Не вдалося знайти переклад, впишіть вручну'); refresh(); } }, 'Перекласти зараз') : 'Перекладемо, щойно з’явиться інтернет.'));

  /* далі */
  const les = nextLesson(), txt = TEXTS.find((t) => t.lvl === st.level) || TEXTS[0], idx = Math.floor(Date.now() / 864e5);
  const texts = TEXTS.filter((t) => t.lvl === (st.level || 'A1'));
  const text = texts[idx % texts.length] || txt;
  const hard = studyable().filter((w) => status(w.s) === 'hard' || (w.s?.lapses || 0) >= 2);
  const deck = DECKS.find((k) => k.lvl === st.level && !k.items.some((i) => get(i.id))) || DECKS.find((k) => !k.items.some((i) => get(i.id)));
  const card = (href, ic, kick, t, s, on) => h(href ? 'a.next' : 'button.next', { href, onclick: on }, icon(ic), h('div', h('small', kick), h('b', t), h('span', s)), icon('next', 'arr'));
  root.append(h('h2', 'Що далі'), h('div.nexts',
    les && card('#/grammar/l/' + les.id, 'grammar', `Граматика · ${les.lvl}`, les.title, les.sub),
    hard.length >= 4 && card(null, 'bolt', 'Складні слова', nWords(hard.length), 'Ті, що забуваються найчастіше', () => runMode('flip', hard, { onDone: refresh })),
    card('#/read/' + text.id, 'read', `Читання · ${text.lvl}`, text.pt, text.uk),
    deck && card('#/words/deck/' + deck.id, 'words', `Набір слів · ${deck.lvl}`, deck.title, deck.sub),
    studyable().length >= 4 && card(null, 'pairs', 'Перерва на гру', 'Пари', 'Зіставте шість слів якнайшвидше', () => runMode('pairs', studyable(), { onDone: refresh }))));
  if (installEvt || (isIOS && !standalone())) root.append(h('div.card.install', icon('down'), h('div', h('b', 'Поставте Azulejo на телефон'), h('p.muted.sm', isIOS && !installEvt ? 'У Safari натисніть «Поділитися», а тоді «На початковий екран».' : 'Окрема іконка, повний екран і робота без інтернету.')), installEvt && h('button.btn', { onclick: install }, 'Встановити')));
  if (!canSpeak()) setTimeout(() => { if (canSpeak()) refresh(); }, 1200);
}
function week(goal) {
  const now = new Date(Date.now() - 4 * 36e5), dow = (now.getDay() + 6) % 7, names = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'];
  return h('div.week', names.map((n, i) => {
    const t = new Date(); t.setDate(t.getDate() - dow + i);
    const k = dayKey(+t), s = store.dayStat(k), lv = s.n ? Math.min(4, Math.max(1, Math.ceil((s.n / goal) * 4))) : 0;
    return h('div', { class: i === dow ? 'now' : i > dow ? 'fut' : '' }, tile(lv, `${s.n} відповідей`), h('small', n));
  }));
}

/* =============== встановлення й оновлення =============== */
export let installEvt = null;
export const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
export async function install() { const e = installEvt; if (!e) return; e.prompt(); await e.userChoice; installEvt = null; refresh(); }
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; if (S.acc && /^(#\/today)?$/.test(location.hash)) refresh(); });

async function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  const had = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloading) { reloading = true; location.reload(); } });
  try {
    const reg = await navigator.serviceWorker.register('./sw.js');
    const offer = (w) => toast('Є нова версія застосунку', 'Оновити', () => w.postMessage('skip'));
    if (reg.waiting && had) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && navigator.onLine) reg.update().catch(() => {}); });
  } catch (e) { console.warn('Офлайн-режим недоступний', e); }
}

/* =============== старт =============== */
function intent() {
  const p = new URLSearchParams(location.search);
  const shared = p.get('text') || p.get('title') || '', act = p.get('do');
  if (!location.search) return;
  history.replaceState(null, '', location.pathname + location.hash);
  if (shared) { const t = shared.trim(); t.length > 60 ? shareText(t) : openAdd({ pt: t.replace(/^["“«]|["”»]$/g, '') }); }
  if (act === 'add') openAdd();
  if (act === 'study') { const t = dailyTasks(); if (t.length) startSession(t, { title: 'Щоденне заняття', onDone: refresh }); }
}
async function shareText(text) {
  const id = 'r:' + Date.now().toString(36);
  await store.put({ id, t: 'r', text, title: text.split(/\s+/).slice(0, 5).join(' ') });
  go('#/read/' + id);
}
export async function enter(acc, isNew) {
  await store.open(acc);
  applyTheme();
  if (acc.cloud && !get('set')) await cloud.sync(); // перший вхід на новому пристрої
  const name = get('set')?.name; // ім’я мандрує разом із налаштуваннями
  if (acc.cloud && name && name !== acc.name) { acc.name = name; await store.saveAccount(acc); }
  if (!get('set')) return onboarding($('#app'), () => { go('#/today'); });
  render();
  intent();
  fillMissing().then((n) => n && refresh());
}

async function main() {
  await store.init();
  cloud.start();
  applyTheme();
  addEventListener('hashchange', () => { if (!isActive() && S.acc && get('set')) render(); });
  addEventListener('online', () => fillMissing().then((n) => { if (n) { refresh(); toast(`Перекладено: ${nWords(n)}`); } }));
  store.on('external', () => { if (!isActive() && !$('dialog[open]') && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) && S.acc && get('set') && $('#main')) { applyTheme(); render(true); } });
  cloud.onState(() => $('.sync')?._upd?.());
  addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey && S.acc && $('#main') && !isActive() && !$('dialog[open]') && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); openAdd(); }
  });
  let day = dayKey();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && day !== dayKey()) { day = dayKey(); if (S.acc) refresh(); } });
  registerSW();
  const last = store.accounts().find((a) => a.id === localStorage.getItem('az-last'));
  if (last) await enter(last); else render();
}
main();
