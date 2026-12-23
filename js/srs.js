// FSRS-5: модель пам'яті «складність / стабільність / пригадуваність».
// Показує слово саме тоді, коли шанс його пригадати падає до бажаного рівня.
import { dayStart, daysBetween } from './util.js';

const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925,
  1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5, FACTOR = 19 / 81;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

const d0 = (g) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
export const recall = (days, s) => Math.pow(1 + (FACTOR * days) / s, DECAY);
export function interval(s, retention = 0.9) {
  return clamp(Math.round((s / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1)), 1, 3650);
}

/** Імовірність, що слово зараз у пам'яті (0…1) */
export function memory(c, now = Date.now()) {
  if (!c || !c.reps) return 0;
  return recall(Math.max(0, (now - c.last) / 864e5), c.s);
}

/** g: 1 — забув, 2 — важко, 3 — добре, 4 — легко */
export function rate(card, g, { now = Date.now(), retention = 0.9, fuzz = true } = {}) {
  const c = card && card.reps ? { ...card } : { d: 0, s: 0, reps: 0, lapses: 0, last: 0, due: 0 };
  if (!c.reps) {
    c.d = d0(g);
    c.s = W[g - 1];
  } else {
    const t = daysBetween(c.last, now);
    const r = recall(t, c.s);
    if (t < 1) {
      c.s = c.s * Math.exp(W[17] * (g - 3 + W[18]));
    } else if (g === 1) {
      const f = W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
      c.s = Math.min(f, c.s);
    } else {
      const k = g === 2 ? W[15] : g === 4 ? W[16] : 1;
      c.s *= 1 + Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * k;
    }
    const dd = c.d - (W[6] * (g - 3) * (10 - c.d)) / 9;
    c.d = clamp(W[7] * d0(4) + (1 - W[7]) * dd, 1, 10);
    if (g === 1 && t >= 1) c.lapses++;
  }
  c.s = clamp(c.s, 0.1, 36500);
  let ivl = g === 1 ? 1 : interval(c.s, retention);
  if (fuzz && ivl > 3) ivl = Math.max(2, Math.round(ivl * (0.95 + Math.random() * 0.1)));
  c.reps++;
  c.last = now;
  c.ivl = ivl;
  c.due = dayStart(ivl, now);
  return c;
}
export const preview = (card, g, retention) => rate(card, g, { retention, fuzz: false }).ivl;

/** Стан слова для інтерфейсу */
export function status(c) {
  if (!c || !c.reps) return 'new';
  if (c.lapses >= 4 && c.s < 14) return 'hard';
  if (c.s < 21) return 'learn';
  return 'known';
}
export const STATUS_UK = { new: 'Нове', learn: 'Вчиться', known: 'Знаю', hard: 'Складне' };
