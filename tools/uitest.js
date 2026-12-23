// Автопрохід занять у браузері (лише для розробки): await (await import('./tools/uitest.js')).run()
export async function run() {
  const errs = [];
  addEventListener('error', (e) => errs.push(e.message));
  addEventListener('unhandledrejection', (e) => errs.push('rej ' + (e.reason?.stack || e.reason)));
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  let said = 0;
  speechSynthesis.getVoices = () => [{ lang: 'pt-PT', name: 'Mock', voiceURI: 'm', localService: true }];
  let last = '';
  speechSynthesis.speak = (u) => { said++; last = u.text; queueMicrotask(() => u.onend?.()); };
  speechSynthesis.dispatchEvent(new Event('voiceschanged'));
  const store = await import('../js/store.js'), study = await import('../js/study.js'), G = await import('../data/grammar.js'), C = await import('../js/conj.js');
  const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
  const real = window.setTimeout;
  window.setTimeout = (f, ms, ...a) => (ms < 400 ? (tick().then(() => f(...a)), 0) : real(f, ms, ...a));
  const asks = new Set(), out = { empty: [] };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const closeS = async () => { for (let i = 0; i < 300 && $('.study'); i++) { if (i % 60 === 0) $('.st-head .icon-btn').click(); await tick(); } };
  const byText = (r, sel, re) => $$(sel, r).find((b) => re.test(b.textContent));
  const drive = async (okRate, max = 3000) => {
    let steps = 0;
    for (let i = 0; i < max; i++) {
      await tick();
      const s = $('.study');
      if (!s) return 'closed ' + steps;
      if ($('.summary', s)) return 'ok ' + steps;
      const nx = $$('.st-foot .btn.big', s).pop();
      if (nx) { nx.click(); steps++; continue; }
      asks.add($('.ask', s)?.textContent);
      const want = Math.random() < okRate, main = $('.big-word span, .big-word', s)?.textContent, all = store.words();
      if ($('.opt', s)) {
        const ops = $$('.opt', s), lab = ops.map((o) => $('span', o).textContent);
        if (ops.length !== 4 || new Set(lab).size !== 4) out.empty.push([$('.ask', s).textContent, main, ...lab]);
        const W = all.filter((w) => w.pt === main || w.uk === main), g = ops.find((o, k) => W.some((w) => w.pt === lab[k] || w.uk === lab[k]));
        (want && g ? g : ops[Math.floor(Math.random() * ops.length)]).click(); continue;
      }
      const inp = $('.answer', s);
      if (inp) {
        if (want && /цифрами/.test($('.ask', s).textContent)) {
          for (let k = 0; k < 10000; k++) if (study.numPt(k) === last) { inp.value = k; break; }
          $('.answer-form', s).requestSubmit(); continue;
        }
        const w = all.find((x) => x.uk === main);
        if (!want) { byText(s, '.task .btn', /Не знаю/).click(); continue; }
        inp.value = w ? w.pt : 'xx'; $('.answer-form', s).requestSubmit();
        byText(s, '.fb .ghost', /правильно/)?.click(); continue;
      }
      if ($('.flip', s) && !$('.flip.open', s)) { $('.flip', s).click(); continue; }
      if ($('.grade', s)) { $(want ? '.g3' : '.g1', s).click(); continue; }
      const bank = $('.b-bank', s);
      if (bank) {
        if (!want) { byText(s, '.task .btn', /Не знаю/).click(); continue; }
        const w = all.find((x) => x.uk === main && x.pt), left = () => $$('.piece:not(:disabled)', bank);
        if (w) {
          const target = w.pt.split('/')[0].trim(), byWord = left().some((x) => x.textContent.length > 1);
          for (const c of byWord ? target.split(' ') : [...target.replace(/^(os|as|o|a) /, '')]) left().find((x) => x.textContent === c)?.click();
        }
        while ($('.piece:not(:disabled)', bank))$('.piece:not(:disabled)', bank).click();
        for (let k = 0; k < 4; k++) await tick();
        byText(s, '.fb .ghost', /правильно/)?.click();
      }
    }
    return 'MAX ' + $('.study')?.innerText.slice(0, 200);
  };
  await closeS();
  const now = Date.now(), age = (w, s) => ({ ...w, s: { d: 5, s, reps: 3, lapses: 0, last: now - s * 864e5, due: now - 1000, ivl: s } });
  await store.putMany(store.words().slice(0, 36).map((w, i) => age(w, [2, 10, 40][i % 3])));
  out.due = study.dueWords().length;
  const b = store.dayStat().n;
  study.startSession(study.dailyTasks({ fresh: 6 }), { title: 't' });
  out.review = await drive(0.75);
  out.answers = store.dayStat().n - b; out.dueAfter = study.dueWords().length;
  await closeS();
  for (const m of ['flip', 'choice', 'type', 'listen', 'cloze', 'letters']) { study.runMode(m, store.words()); out[m] = await drive(0.8); await closeS(); }
  let n = 0;
  for (const l of G.LESSONS) { study.startSession(study.grammarTasks(l)); const r = await drive(1); r.startsWith('ok') ? n++ : (out['g:' + l.id] = r); await closeS(); }
  out.lessons = n;
  for (const t of [true, false]) { study.startSession(study.verbTasks({ tenses: Object.keys(C.TENSES), n: 40, typing: t })); out['verb' + t] = await drive(0.9); await closeS(); }
  study.startSession(study.numTasks(9999, 12)); out.num = await drive(0.6); await closeS();
  study.startSession(study.dailyTasks({ fresh: 2 })); out.daily2 = await drive(0.9); await closeS();
  out.nums = [0, 16, 21, 100, 101, 245, 1000, 1100, 1245, 2026, 9999, 1024].map((x) => study.numPt(x));
  Object.assign(out, { asks: [...asks], errs, said, g: store.get('g:ser') });
  window.setTimeout = real;
  return out;
}
