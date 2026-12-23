// Озвучення й розпізнавання вимови засобами браузера
import { set } from './store.js';

let voices = [];
const load = () => { voices = speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang)); };
if ('speechSynthesis' in self) { load(); speechSynthesis.addEventListener?.('voiceschanged', load); }

const code = () => (set().region === 'br' ? 'pt-BR' : 'pt-PT');
export function ptVoices() {
  const want = code().toLowerCase();
  const score = (v) => (v.lang.replace('_', '-').toLowerCase() === want ? 4 : 0) + (/natural|online|enhanced|premium|google/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
  return [...voices].sort((a, b) => score(b) - score(a));
}
/** Android іноді не віддає список голосів, але читає — тому порожній список там не вирок */
export const canSpeak = () => 'speechSynthesis' in self && (voices.length > 0 || /Android/i.test(navigator.userAgent));

export function speak(text, { rate, onend } = {}) {
  if (!('speechSynthesis' in self)) { onend?.(); return; }
  speechSynthesis.cancel();
  const st = set(), u = new SpeechSynthesisUtterance(String(text).replace(/[[\]]/g, '').replace(/\s*\/\s*/g, ', '));
  const list = ptVoices();
  // офлайн мережеві голоси мовчать — беремо локальний
  const v = (navigator.onLine && list.find((x) => x.voiceURI === st.voice)) || (navigator.onLine ? list[0] : list.find((x) => x.localService) || list[0]);
  if (v) u.voice = v;
  u.lang = v?.lang || code();
  u.rate = rate || st.rate;
  if (onend) { u.onend = onend; u.onerror = onend; }
  speechSynthesis.speak(u);
}
export const stop = () => 'speechSynthesis' in self && speechSynthesis.cancel();

const Rec = self.SpeechRecognition || self.webkitSpeechRecognition;
export const canListen = () => !!Rec && navigator.onLine;
export function listen() {
  let r;
  const p = new Promise((ok, no) => {
    r = new Rec();
    r.lang = code();
    r.maxAlternatives = 5;
    r.interimResults = false;
    let got = false;
    r.onresult = (e) => { got = true; ok([...e.results[0]].map((a) => a.transcript)); };
    r.onerror = (e) => { got = true; no(new Error(e.error === 'not-allowed' ? 'Дозвольте доступ до мікрофона' : e.error === 'no-speech' ? 'Нічого не чути. Спробуйте ще раз' : 'Не вдалося розпізнати')); };
    r.onend = () => got || no(new Error('Нічого не чути. Спробуйте ще раз'));
    r.start();
  });
  p.stop = () => r.stop();
  return p;
}
