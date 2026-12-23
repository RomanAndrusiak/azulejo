// Дані. Усе лежить в IndexedDB на пристрої; у памʼяті — Map записів активного акаунта.
// Запис: { id, t: тип, u: час зміни, x: 1 якщо ще не в хмарі, del: 1 якщо видалений, ...дані }
// Типи: w — слово, g — тема граматики, d — день, s — налаштування, v — статистика дієслів, r — власний текст
import { uid, hash, dayKey } from './util.js';

const DB = 'azulejo';
let db = null;
const mem = { accounts: new Map() };
export const S = { acc: null, recs: new Map() };
export const DEFAULTS = {
  region: 'pt', newPerDay: 10, goal: 40, theme: 'auto', rate: 0.9, voice: '', typing: true, autoplay: true,
  autoNext: true, autoTr: true, retention: 0.9, level: 'A1',
};

const bus = new EventTarget();
export const on = (ev, fn) => bus.addEventListener(ev, fn);
const emit = (ev) => bus.dispatchEvent(new Event(ev));

const chan = 'BroadcastChannel' in self ? new BroadcastChannel('azulejo') : null;
if (chan) chan.onmessage = (e) => {
  if (!S.acc || e.data.acc !== S.acc.id) return;
  for (const r of e.data.recs) S.recs.set(r.id, r);
  emit('external');
};

export const device = (() => {
  try {
    let d = localStorage.getItem('az-dev');
    if (!d) localStorage.setItem('az-dev', (d = uid().slice(-6)));
    return d;
  } catch { return 'mem'; }
})();

const req = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });

export async function init() {
  try {
    const o = indexedDB.open(DB, 1);
    o.onupgradeneeded = () => {
      o.result.createObjectStore('accounts', { keyPath: 'id' });
      o.result.createObjectStore('recs', { keyPath: 'k' }).createIndex('acc', 'acc');
    };
    db = await req(o);
    for (const a of await req(db.transaction('accounts').objectStore('accounts').getAll())) mem.accounts.set(a.id, a);
  } catch (e) {
    console.warn('IndexedDB недоступна, дані лише до закриття вкладки', e);
  }
  navigator.storage?.persist?.().catch(() => {});
}

/* ---------- акаунти ---------- */
export const accounts = () => [...mem.accounts.values()].sort((a, b) => (b.seen || 0) - (a.seen || 0));
export async function saveAccount(a) {
  mem.accounts.set(a.id, a);
  if (S.acc?.id === a.id) S.acc = a;
  if (db) await req(db.transaction('accounts', 'readwrite').objectStore('accounts').put(a));
}
async function pwHash(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 150000 }, k, 256);
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
export async function createLocal(name, pw) {
  name = name.trim();
  if (accounts().some((a) => !a.cloud && a.name.toLowerCase() === name.toLowerCase())) throw new Error('Такий акаунт на цьому пристрої вже є');
  const a = { id: 'l' + uid(), name, salt: uid(), seen: Date.now() };
  if (pw) a.pw = await pwHash(pw, a.salt);
  await saveAccount(a);
  return a;
}
export async function setPassword(a, pw) {
  a.salt = uid();
  a.pw = pw ? await pwHash(pw, a.salt) : undefined;
  await saveAccount(a);
}
export const checkPassword = async (a, pw) => !a.pw || (await pwHash(pw, a.salt)) === a.pw;

export async function open(a) {
  S.recs = new Map();
  if (db) for (const r of await req(db.transaction('recs').objectStore('recs').index('acc').getAll(a.id))) {
    const { k, acc, ...rec } = r;
    S.recs.set(rec.id, rec);
  }
  a.seen = Date.now();
  S.acc = a;
  await saveAccount(a);
  localStorage.setItem('az-last', a.id);
  emit('account');
}
export function close() {
  S.acc = null;
  S.recs = new Map();
  localStorage.removeItem('az-last');
}
export async function removeAccount(id) {
  mem.accounts.delete(id);
  if (!db) return;
  const tx = db.transaction(['accounts', 'recs'], 'readwrite');
  tx.objectStore('accounts').delete(id);
  const st = tx.objectStore('recs');
  for (const k of await req(st.index('acc').getAllKeys(id))) st.delete(k);
}

/* ---------- записи ---------- */
function persist(recs) {
  if (!recs.length || !S.acc) return Promise.resolve();
  const acc = S.acc.id;
  chan?.postMessage({ acc, recs });
  if (!db) return Promise.resolve();
  return new Promise((ok, no) => {
    const tx = db.transaction('recs', 'readwrite'), st = tx.objectStore('recs');
    for (const r of recs) st.put({ ...r, acc, k: acc + '|' + r.id });
    tx.oncomplete = ok;
    tx.onerror = () => no(tx.error);
  }).catch((e) => console.error('Не вдалося зберегти', e));
}
export const get = (id) => { const r = S.recs.get(id); return r && !r.del ? r : undefined; };
export const all = (t) => { const o = []; for (const r of S.recs.values()) if (r.t === t && !r.del) o.push(r); return o; };
export function putMany(recs) {
  const now = Date.now();
  for (const r of recs) { r.u = Math.max(now, (S.recs.get(r.id)?.u || 0) + 1); r.x = 1; S.recs.set(r.id, r); }
  emit('dirty');
  return persist(recs);
}
export const put = (r) => putMany([r]);
export const del = (id) => { const r = S.recs.get(id); if (r) return put({ id, t: r.t, del: 1 }); };

/** Обʼєднання: перемагає новіший запис; дні складаються з усіх пристроїв */
export function mergeRec(a, b) {
  if (!a) return b;
  if (a.t === 'd' && b.t === 'd') {
    const by = { ...a.by };
    let mine = false;
    for (const [d, v] of Object.entries(b.by || {})) if (!by[d] || v.n > by[d].n) by[d] = v;
    for (const [d, v] of Object.entries(by)) if (!b.by?.[d] || b.by[d].n < v.n) mine = true;
    return { ...a, u: Math.max(a.u, b.u), by, x: mine ? 1 : 0 };
  }
  return b.u > a.u ? b : a;
}
export function mergeIn(recs, dirty = false) {
  const out = [];
  for (const r of recs) {
    if (!r || typeof r.id !== 'string' || !r.t) continue;
    const cur = S.recs.get(r.id);
    const inc = { ...r, u: +r.u || 1, x: dirty ? 1 : 0 };
    const m = mergeRec(cur, inc);
    if (m !== cur) { if (dirty) m.x = 1; S.recs.set(r.id, m); out.push(m); }
  }
  if (out.length) { emit('external'); if (dirty) emit('dirty'); }
  return persist(out);
}
export function markClean(list) {
  const out = [];
  for (const [id, u] of list) { const r = S.recs.get(id); if (r && r.u === u && r.x) { r.x = 0; out.push(r); } }
  return persist(out);
}
export const SHARDS = 16;
export const shardOf = (id) => hash(id) % SHARDS;

/* ---------- налаштування ---------- */
export const set = () => ({ ...DEFAULTS, ...(get('set') || {}) });
export const saveSet = (patch) => put({ ...(get('set') || {}), id: 'set', t: 's', ...patch });

/* ---------- щоденна активність ---------- */
export function logAnswer({ ok, ms = 0, isNew = false }) {
  const id = 'd:' + dayKey();
  const r = get(id) || { id, t: 'd', by: {} };
  const m = { n: 0, ok: 0, ms: 0, nw: 0, ...(r.by[device] || {}) };
  m.n++;
  if (ok) m.ok++;
  if (isNew) m.nw++;
  m.ms += Math.min(ms, 60000);
  put({ ...r, by: { ...r.by, [device]: m } });
}
export function dayStat(key = dayKey()) {
  const r = get('d:' + key), o = { n: 0, ok: 0, ms: 0, nw: 0 };
  if (r) for (const m of Object.values(r.by)) for (const k in o) o[k] += m[k] || 0;
  return o;
}
export const MIN_DAY = 5; // стільки відповідей, щоб день зарахувався в серію
export function streak() {
  let n = 0;
  const d = new Date(Date.now());
  if (dayStat(dayKey(+d)).n >= MIN_DAY) n++;
  for (;;) {
    d.setDate(d.getDate() - 1);
    if (dayStat(dayKey(+d)).n >= MIN_DAY) n++;
    else return n;
  }
}

/* ---------- слова ---------- */
export const words = () => all('w');
export function findWord(pt) {
  const n = pt.toLowerCase().trim();
  return words().find((w) => w.pt.toLowerCase() === n);
}
export const newWord = (o) => ({ id: 'w:' + uid(), t: 'w', pt: '', uk: '', ex: '', exUk: '', note: '', tags: [], c: Date.now(), ...o });

export function backup() {
  return JSON.stringify({ app: 'azulejo', v: 1, at: new Date().toISOString(), name: S.acc.name, recs: [...S.recs.values()].map(({ x, ...r }) => r) });
}
