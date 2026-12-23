// Акаунт і налаштування
import { h, icon, toast, confirmBox, download, sheet, clear, nWords } from './util.js';
import * as store from './store.js';
import * as cloud from './sync.js';
import { speak, ptVoices, canSpeak } from './speech.js';
import { cloudFields } from './auth.js';
import { refresh, render, enter, install, installEvt, isIOS, standalone } from './app.js';

const { S, set, saveSet } = store;

export function applyTheme() {
  const t = S.acc ? set().theme : 'auto';
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
}
const row = (t, d, ctl) => h('label.set', h('span', h('b', t), d && h('small', d)), ctl);
const sel = (key, opts, after) => { const v = set()[key]; const s = h('select', { onchange: () => { const o = opts[s.selectedIndex][0]; saveSet({ [key]: o }); after?.(o); } }, opts.map(([o, t]) => h('option', { selected: String(o) === String(v) }, t))); return s; };
const tog = (key, after) => { const c = h('input.sw', { type: 'checkbox', role: 'switch', checked: set()[key], onchange: () => { saveSet({ [key]: c.checked }); after?.(); } }); return c; };

export function pageSettings(root) {
  const a = S.acc, st = set();
  root.append(h('div.page-head', h('h1', 'Налаштування')));

  /* акаунт */
  const syncText = () => ({ idle: 'Очікує на синхронізацію', busy: 'Синхронізується…', ok: cloud.state.at ? 'Збережено в хмарі о ' + new Date(cloud.state.at).toLocaleTimeString('uk', { hour: '2-digit', minute: '2-digit' }) : 'Збережено в хмарі', offline: 'Без інтернету. Зміни надійдуть у хмару, щойно з’явиться мережа', error: 'Не вдалося синхронізувати: ' + cloud.state.err })[cloud.state.s];
  root.append(h('section.card', h('div.acc', h('b.ava.lg', a.name.trim()[0]?.toUpperCase()), h('div', h('h2', a.name), h('p.muted', a.cloud ? a.email : 'Акаунт на цьому пристрої'), a.cloud && h('p.sm', syncText()))),
    h('div.row.wrap',
      a.cloud && h('button.btn.ghost', { onclick: async () => { await cloud.sync(); refresh(); } }, icon('cloud'), 'Синхронізувати'),
      !a.cloud && cloud.CLOUD && h('button.btn', { onclick: toCloud }, icon('cloud'), 'Увімкнути синхронізацію'),
      !a.cloud && h('button.btn.ghost', { onclick: changePw }, a.pw ? 'Змінити пароль' : 'Поставити пароль'),
      h('button.btn.ghost', { onclick: rename }, 'Змінити ім’я'),
      h('button.btn.ghost', { onclick: async () => { if (a.cloud) { await cloud.sync(); delete a.refresh; await store.saveAccount(a); } store.close(); location.hash = ''; render(); } }, 'Вийти'))));

  /* навчання */
  root.append(h('section.card', h('h2', 'Навчання'),
    row('Варіант мови', 'Слова, граматика та озвучення', sel('region', [['pt', 'Європейська'], ['br', 'Бразильська']], refresh)),
    row('Мій рівень', 'Впливає на поради на головній', sel('level', [['A1', 'A1 — з нуля'], ['A2', 'A2 — трохи знаю'], ['B1', 'B1 — розмовляю']])),
    row('Нових слів на день', null, sel('newPerDay', [0, 3, 5, 8, 10, 15, 20, 30, 50].map((n) => [n, String(n)]))),
    row('Денна ціль', 'Кількість відповідей', sel('goal', [20, 40, 60, 80, 120, 200].map((n) => [n, String(n)]))),
    row('Наскільки міцно памʼятати', 'Міцніше — частіші повторення', sel('retention', [[0.85, 'Спокійно, 85%'], [0.9, 'Звичайно, 90%'], [0.94, 'Міцно, 94%']])),
    row('Писати відповіді', 'Якщо вимкнути, слова складатимете з літер', tog('typing')),
    row('Далі самостійно', 'Після правильної відповіді', tog('autoNext'))));

  /* звук */
  const vs = ptVoices();
  root.append(h('section.card', h('h2', 'Звук'),
    canSpeak() ? [
      row('Озвучувати слова', 'Автоматично під час занять', tog('autoplay')),
      vs.length > 0 && row('Голос', null, sel('voice', [['', 'Найкращий із наявних'], ...vs.map((v) => [v.voiceURI, v.name.replace(/Microsoft |Google /, '') + (v.localService ? '' : ' (онлайн)')])], () => speak('Olá! Vamos aprender português.'))),
      row('Швидкість', null, sel('rate', [[0.7, 'Повільно'], [0.9, 'Спокійно'], [1, 'Звичайно']], () => speak('Olá! Vamos aprender português.')))]
      : h('p.muted', 'На цьому пристрої немає португальського голосу. У Windows: Параметри → Час і мова → Мовлення → Додати голоси → Português. На Android: Налаштування → Синтез мовлення → Встановити голосові дані.')));

  /* вигляд і дані */
  root.append(h('section.card', h('h2', 'Вигляд і мережа'), row('Тема', null, sel('theme', [['auto', 'Як у системі'], ['light', 'Світла'], ['dark', 'Темна']], applyTheme)),
    row('Автоматичний переклад', 'Слова надсилаються сервісу MyMemory. Без цього працює лише вбудований словник', tog('autoTr')),
    installEvt ? h('button.btn', { onclick: install }, icon('down'), 'Встановити застосунок') : !standalone() && h('p.muted.sm', isIOS ? 'Щоб встановити: у Safari натисніть «Поділитися» → «На початковий екран».' : 'Щоб встановити: меню браузера → «Встановити застосунок».')));

  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => {
    try {
      const j = JSON.parse(await file.files[0].text());
      if (j.app !== 'azulejo' || !Array.isArray(j.recs)) throw 0;
      await store.mergeIn(j.recs, true);
      toast('Дані додано до вашого акаунта'); applyTheme(); refresh();
    } catch { toast('Це не схоже на файл резервної копії Azulejo'); }
    file.value = '';
  } });
  root.append(h('section.card', h('h2', 'Мої дані'), h('p.muted', `У словнику ${nWords(store.words().length)}. Копію можна відкрити на іншому пристрої: слова обʼєднаються, нічого не загубиться.`),
    h('div.row.wrap', h('button.btn.ghost', { onclick: () => download(`azulejo-${new Date().toISOString().slice(0, 10)}.json`, store.backup()) }, icon('down'), 'Зберегти копію'),
      h('button.btn.ghost', { onclick: () => file.click() }, 'Відновити з копії'), file,
      h('button.btn.ghost', { onclick: () => { const q = (s) => `"${String(s || '').replace(/"/g, '""')}"`; download('slova.csv', '\ufeff' + ['Português,Українська,Приклад,Переклад,Мітки', ...store.words().map((w) => [w.pt, w.uk, w.ex?.replace(/[[\]]/g, ''), w.exUk, (w.tags || []).join('; ')].map(q).join(','))].join('\r\n'), 'text/csv'); } }, 'Слова у таблицю (CSV)')),
    h('hr'), h('button.btn.ghost.bad', { onclick: async () => {
      if (!(await confirmBox('Видалити акаунт?', `Акаунт «${a.name}», усі слова й поступ буде стерто${a.cloud ? ' і на пристрої, і в хмарі' : ' із цього пристрою'}. Повернути їх буде неможливо.`, 'Видалити назавжди'))) return;
      try { if (a.cloud) await cloud.deleteCloud(); } catch (e) { return toast(e.message); }
      store.close(); await store.removeAccount(a.id); location.hash = ''; render(); toast('Акаунт видалено');
    } }, icon('trash'), 'Видалити акаунт')));

  function rename() {
    sheet('Ім’я', (b, close) => { const i = h('input', { value: a.name, maxlength: 40 }); b.append(h('form.form', { onsubmit: async (e) => { e.preventDefault(); if (!i.value.trim()) return; a.name = i.value.trim(); await store.saveAccount(a); saveSet({ name: a.name }); close(); refresh(); } }, h('label.f', h('span', 'Як до вас звертатися'), i), h('button.btn.big.wide', 'Зберегти'))); });
  }
  function changePw() {
    sheet('Пароль', (b, close) => {
      const o = h('input', { type: 'password', autocomplete: 'current-password' }), n = h('input', { type: 'password', autocomplete: 'new-password' }), err = h('p.err', { role: 'alert' });
      b.append(h('form.form', { onsubmit: async (e) => { e.preventDefault(); if (!(await store.checkPassword(a, o.value))) { err.textContent = 'Поточний пароль неправильний'; return; } await store.setPassword(a, n.value); close(); refresh(); toast(n.value ? 'Пароль змінено' : 'Пароль прибрано'); } },
        a.pw && h('label.f', h('span', 'Поточний пароль'), o), h('label.f', h('span', 'Новий пароль'), n, h('small', 'Залиште порожнім, щоб входити без пароля')), err, h('button.btn.big.wide', 'Зберегти')));
    });
  }
  function toCloud() {
    sheet('Синхронізація між пристроями', (b, close) => {
      const recs = [...S.recs.values()], old = a.id;
      const pane = h('div');
      const draw = (isNew) => clear(pane).append(h('div.seg', [['Створити акаунт', true], ['Уже маю', false]].map(([t, v]) => h('button', { 'aria-selected': String(v === isNew), onclick: () => draw(v) }, t))),
        cloudFields(isNew, '', async (acc, fresh) => {
          await store.open(acc);
          await store.mergeIn(recs, true);
          if (fresh) saveSet({ name: acc.name });
          await cloud.sync(); await cloud.sync(); // перша могла стартувати ще до перенесення слів
          const safe = cloud.state.s === 'ok' && ![...S.recs.values()].some((x) => x.x);
          close(); await enter(acc);
          if (safe) { await store.removeAccount(old); toast('Готово. Слова тепер доступні на всіх ваших пристроях'); }
        }));
      b.append(h('p.muted', 'Усі слова й поступ перейдуть у новий акаунт. Далі ви зможете увійти в нього з телефона чи комп’ютера.'), pane);
      draw(true);
    });
  }
}
