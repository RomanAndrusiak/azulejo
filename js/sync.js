// Хмарні акаунти й синхронізація через Firebase REST API (без SDK — тому застосунок легкий).
// Записи розкладені на 16 документів-«шухляд»; тягнемо лише змінені, пишемо лише «брудні».
import { FIREBASE, CLOUD } from './config.js';
import * as store from './store.js';
const { S } = store;

const host = FIREBASE.emulator;
const AUTH = (host ? `http://${host.auth}/` : 'https://') + 'identitytoolkit.googleapis.com/v1/accounts';
const TOKEN = (host ? `http://${host.auth}/` : 'https://') + 'securetoken.googleapis.com/v1/token';
const DOCS = `projects/${FIREBASE.projectId}/databases/(default)/documents`;
const FS = (host ? `http://${host.firestore}` : 'https://firestore.googleapis.com') + '/v1/' + DOCS;

const ERR = {
  EMAIL_EXISTS: 'Акаунт із такою поштою вже є — просто увійдіть',
  INVALID_LOGIN_CREDENTIALS: 'Неправильна пошта або пароль',
  EMAIL_NOT_FOUND: 'Неправильна пошта або пароль',
  INVALID_PASSWORD: 'Неправильна пошта або пароль',
  INVALID_EMAIL: 'Перевірте адресу пошти',
  WEAK_PASSWORD: 'Пароль має містити щонайменше 6 символів',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Забагато спроб. Спробуйте за кілька хвилин',
  TOKEN_EXPIRED: 'Увійдіть знову',
  CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'Для цього увійдіть знову',
};
async function call(url, opt) {
  let r;
  try { r = await fetch(url, opt); } catch { throw Object.assign(new Error('Немає зʼєднання з інтернетом'), { offline: true }); }
  const j = await r.json().catch(() => ({}));
  const e = Array.isArray(j) ? j[0]?.error : j.error;
  if (!r.ok || e) {
    const code = String(e?.message || '').split(' ')[0];
    throw Object.assign(new Error(ERR[code] || `Помилка сервера (${e?.status || r.status})`), { code, status: e?.status, http: r.status });
  }
  return j;
}
const post = (url, body, token) =>
  call(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token && { Authorization: 'Bearer ' + token }) }, body: JSON.stringify(body) });
const auth = (method, body) => post(`${AUTH}:${method}?key=${FIREBASE.apiKey}`, body);

let tok = null; // { uid, id, exp }
function keep(uid, id, sec) { tok = { uid, id, exp: Date.now() + (sec - 90) * 1000 }; }
async function token() {
  const a = S.acc;
  if (tok && tok.uid === a.id && tok.exp > Date.now()) return tok.id;
  const j = await call(`${TOKEN}?key=${FIREBASE.apiKey}`, {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(a.refresh)}`,
  });
  if (S.acc !== a) throw new Error('Акаунт змінено');
  keep(a.id, j.id_token, +j.expires_in);
  if (j.refresh_token !== a.refresh) { a.refresh = j.refresh_token; await store.saveAccount(a); }
  return tok.id;
}

export async function register(email, pw, name) {
  const j = await auth('signUp', { email, password: pw, returnSecureToken: true });
  keep(j.localId, j.idToken, +j.expiresIn);
  if (name) await auth('update', { idToken: j.idToken, displayName: name }).catch(() => {});
  return remember(j, email, name);
}
export async function login(email, pw) {
  const j = await auth('signInWithPassword', { email, password: pw, returnSecureToken: true });
  keep(j.localId, j.idToken, +j.expiresIn);
  return remember(j, email, j.displayName);
}
async function remember(j, email, name) {
  const old = store.accounts().find((a) => a.id === j.localId);
  const a = { lastT: '', sh: {}, ...old, id: j.localId, cloud: 1, email, name: name || old?.name || email.split('@')[0], refresh: j.refreshToken, seen: Date.now() };
  await store.saveAccount(a);
  return a;
}
export const resetPassword = (email) => auth('sendOobCode', { requestType: 'PASSWORD_RESET', email });
export async function deleteCloud() {
  const t = await token();
  const writes = Array.from({ length: store.SHARDS }, (_, i) => ({ delete: `${DOCS}/users/${S.acc.id}/shards/${i}` }));
  await post(`${FS}:commit`, { writes }, t);
  await auth('delete', { idToken: t });
}

/* ---------- синхронізація ---------- */
export const state = { s: 'idle', at: 0, err: '' };
const bus = new EventTarget();
export const onState = (fn) => bus.addEventListener('s', fn);
const setState = (s, err = '') => { state.s = s; state.err = err; bus.dispatchEvent(new Event('s')); };

const strip = ({ x, ...r }) => r;

async function pull(t, a) {
  for (;;) {
    const q = { from: [{ collectionId: 'shards' }], orderBy: [{ field: { fieldPath: 't' } }] };
    if (a.lastT) q.where = { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN', value: { timestampValue: a.lastT } } };
    const rows = (await post(`${FS}/users/${a.id}:runQuery`, { structuredQuery: q }, t)).filter((r) => r.document);
    if (S.acc !== a) return;
    for (const { document: d } of rows) {
      await store.mergeIn(JSON.parse(d.fields.d.stringValue));
      a.sh[d.name.split('/').pop()] = d.updateTime;
      a.lastT = d.fields.t.timestampValue;
    }
    if (rows.length) await store.saveAccount(a);
    return;
  }
}
async function push(t, a) {
  const dirty = new Set();
  for (const r of S.recs.values()) if (r.x) dirty.add(store.shardOf(r.id));
  for (const n of dirty) {
    const recs = [...S.recs.values()].filter((r) => store.shardOf(r.id) === n);
    const seen = recs.map((r) => [r.id, r.u]);
    const res = await post(`${FS}:commit`, {
      writes: [{
        update: { name: `${DOCS}/users/${a.id}/shards/${n}`, fields: { d: { stringValue: JSON.stringify(recs.map(strip)) } } },
        updateTransforms: [{ fieldPath: 't', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: a.sh[n] ? { updateTime: a.sh[n] } : { exists: false },
      }],
    }, t);
    if (S.acc !== a) return;
    a.sh[n] = res.writeResults[0].updateTime;
    await store.saveAccount(a);
    await store.markClean(seen);
  }
}

let running = null, timer;
export function sync() {
  if (!CLOUD || !S.acc?.cloud) return Promise.resolve();
  if (!navigator.onLine) { setState('offline'); return Promise.resolve(); }
  return (running ||= run().finally(() => { running = null; }));
}
async function run() {
  const a = S.acc;
  setState('busy');
  try {
    for (let i = 0; ; i++) {
      const t = await token();
      await pull(t, a);
      if (S.acc !== a) return;
      try { await push(t, a); break; } catch (e) {
        // інший пристрій встиг записати першим — забираємо його зміни й пробуємо ще
        const race = ['FAILED_PRECONDITION', 'ALREADY_EXISTS', 'ABORTED', 'NOT_FOUND'].includes(e.status);
        if (!race || i > 4) throw e;
        if (e.status !== 'ABORTED' && i > 1) { a.lastT = ''; a.sh = {}; }
      }
    }
    state.at = Date.now();
    setState('ok');
  } catch (e) {
    if (e.offline) setState('offline');
    else { console.warn('sync', e); setState('error', e.message); }
  }
}
export function start() {
  if (!CLOUD) return;
  store.on('dirty', () => { clearTimeout(timer); timer = setTimeout(sync, 6000); });
  store.on('account', () => { state.at = 0; sync(); });
  addEventListener('online', sync);
  addEventListener('offline', () => setState('offline'));
  document.addEventListener('visibilitychange', sync);
  setInterval(() => document.visibilityState === 'visible' && sync(), 5 * 60e3);
}
export { CLOUD };
