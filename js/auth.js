// Вхід, реєстрація, перше налаштування
import { h, icon, clear, tile, toast } from './util.js';
import * as store from './store.js';
import * as cloud from './sync.js';
import { enter } from './app.js';
import { addDeck } from './words.js';
import { DECKS } from '../data/decks.js';

const lab = (t, f, hint) => h('label.f', h('span', t), f, hint && h('small', hint));

export function pageAuth(root) {
  const accs = store.accounts();
  const pane = h('div.auth-pane');
  clear(root).append(h('div.auth',
    h('div.auth-art', { 'aria-hidden': 'true' }, Array.from({ length: 60 }, (_, i) => tile([4, 3, 3, 4][(i + (i >> 2)) % 4]))),
    h('main.auth-main', h('div.logo', tile(4), h('span', 'Azulejo')), h('h1', 'Португальська, слово за словом'),
      h('p.muted', 'Записуйте нові слова, повторюйте їх саме тоді, коли починаєте забувати, і розберіться з граматикою. Працює й без інтернету.'), pane)));
  if (accs.length) pick(); else form(true);

  function pick() {
    clear(pane).append(h('h2', 'Хто вчиться?'), h('ul.accs', accs.map((a) => h('li', h('button', { onclick: () => choose(a) }, h('b.ava', a.name.trim()[0]?.toUpperCase()), h('span', a.name, h('small', a.cloud ? a.email : a.pw ? 'на цьому пристрої, з паролем' : 'на цьому пристрої')), icon('next'))))),
      h('button.btn.ghost.wide', { onclick: () => form(true) }, icon('plus'), 'Інший акаунт'));
  }
  function choose(a) {
    if (a.cloud && !a.refresh) return cloudForm(false, a.email);
    if (!a.pw) return enter(a);
    const pw = h('input', { type: 'password', autocomplete: 'current-password' }), err = h('p.err', { role: 'alert' });
    clear(pane).append(h('h2', a.name), h('form.form', { onsubmit: async (e) => { e.preventDefault(); if (await store.checkPassword(a, pw.value)) enter(a); else { err.textContent = 'Неправильний пароль'; pw.select(); } } },
      lab('Пароль', pw), err, h('button.btn.big.wide', 'Увійти'), h('button.btn.ghost.wide', { type: 'button', onclick: pick }, 'Назад')));
    pw.focus();
  }
  function form(isNew) { cloud.CLOUD ? cloudForm(isNew) : localForm(); }

  function localForm() {
    const name = h('input', { autocomplete: 'nickname', maxlength: 40, required: true }), pw = h('input', { type: 'password', autocomplete: 'new-password' }), err = h('p.err', { role: 'alert' });
    clear(pane).append(h('h2', 'Новий акаунт'), h('form.form', { onsubmit: async (e) => {
      e.preventDefault();
      if (!name.value.trim()) return name.focus();
      try { enter(await store.createLocal(name.value, pw.value), true); } catch (x) { err.textContent = x.message; }
    } }, lab('Ім’я', name), lab('Пароль', pw, 'Необов’язково. Потрібен, якщо пристроєм користується хтось іще. Відновити його не можна.'), err, h('button.btn.big.wide', 'Створити акаунт'),
      accs.length > 0 && h('button.btn.ghost.wide', { type: 'button', onclick: pick }, 'Назад'),
      cloud.CLOUD ? h('button.link', { type: 'button', onclick: () => cloudForm(true) }, 'Краще з поштою і синхронізацією') : h('p.muted.sm', 'Акаунт і слова зберігаються на цьому пристрої. Перенести їх на інший можна файлом у налаштуваннях.')));
    name.focus();
  }
  function cloudForm(isNew, email = '') {
    clear(pane).append(h('div.seg', [['Створити акаунт', true], ['Увійти', false]].map(([t, v]) => h('button', { 'aria-selected': String(v === isNew), onclick: () => cloudForm(v) }, t))),
      cloudFields(isNew, email, (a, fresh) => enter(a, fresh)),
      h('div.auth-alt', accs.length > 0 && h('button.link', { onclick: pick }, 'Акаунти на цьому пристрої'), h('button.link', { onclick: localForm }, 'Продовжити без пошти')));
    pane.querySelector('input')?.focus();
  }
}

/** Поля хмарного акаунта — їх же використовують налаштування, коли локальний акаунт переносять у хмару */
export function cloudFields(isNew, email, done) {
  const name = h('input', { autocomplete: 'name', maxlength: 40 }), em = h('input', { type: 'email', autocomplete: 'email', required: true, value: email || '' }), pw = h('input', { type: 'password', minlength: 6, required: true, autocomplete: isNew ? 'new-password' : 'current-password' });
  const err = h('p.err', { role: 'alert' }), btn = h('button.btn.big.wide', isNew ? 'Створити акаунт' : 'Увійти');
  return h('form.form', { onsubmit: async (e) => {
    e.preventDefault();
    err.textContent = ''; btn.disabled = true;
    try { const a = isNew ? await cloud.register(em.value.trim(), pw.value, name.value.trim()) : await cloud.login(em.value.trim(), pw.value); await done(a, isNew); } catch (x) { err.textContent = x.message; }
    btn.disabled = false;
  } }, isNew && lab('Ім’я', name), lab('Пошта', em), lab('Пароль', pw, isNew && 'Щонайменше 6 символів'), err, btn,
    !isNew && h('button.link', { type: 'button', onclick: async () => {
      if (!em.value.trim()) { err.textContent = 'Впишіть пошту, на яку надіслати лист'; return em.focus(); }
      try { await cloud.resetPassword(em.value.trim()); toast('Лист для зміни пароля надіслано'); } catch (x) { err.textContent = x.message; }
    } }, 'Забули пароль?'));
}

export function onboarding(root, done) {
  const v = { region: 'pt', level: 'A1', newPerDay: 10 };
  document.body.classList.remove('has-nav');
  const group = (key, title, opts) => h('fieldset.pick', h('legend', title), opts.map(([val, t, d]) => h('label', h('input', { type: 'radio', name: key, checked: v[key] === val, onchange: () => { v[key] = val; } }), h('span', h('b', t), d && h('small', d)))));
  const START = { A1: ['ola', 'base'], A2: ['verbos2', 'conectores'], B1: ['expressoes', 'abstrato'] };
  clear(root).append(h('main.onb', h('div.logo', tile(4), h('span', 'Azulejo')), h('h1', `Вітаємо, ${store.S.acc.name}!`), h('p.muted', 'Три запитання — і можна починати. Усе це легко змінити згодом.'),
    group('region', 'Яку португальську вчите?', [['pt', 'Європейську', 'Португалія: comboio, estou a falar'], ['br', 'Бразильську', 'Бразилія: trem, estou falando']]),
    group('level', 'Звідки починаємо?', [['A1', 'З нуля', 'Вітання, базові слова'], ['A2', 'Трохи знаю', 'Можу замовити каву'], ['B1', 'Розмовляю', 'Хочу вільніше й точніше']]),
    group('newPerDay', 'Скільки нових слів на день?', [[5, '5', 'близько 5 хвилин'], [10, '10', 'близько 10 хвилин'], [20, '20', 'близько 20 хвилин']]),
    h('button.btn.big.wide', { onclick: async (e) => {
      e.currentTarget.disabled = true;
      await store.saveSet({ ...v, goal: v.newPerDay * 4, name: store.S.acc.name });
      for (const id of START[v.level]) await addDeck(DECKS.find((d) => d.id === id));
      done();
    } }, 'Почати')));
  scrollTo(0, 0);
}
