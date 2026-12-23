import { A1 } from './grammar1.js';
import { A2, B1 } from './grammar2.js';

const lvl = (l, a) => a.map((x) => ({ ...x, lvl: l }));
export const LESSONS = [...lvl('A1', A1), ...lvl('A2', A2), ...lvl('B1', B1)];
export const LEVELS = [
  { id: 'A1', title: 'Перші кроки', sub: 'Познайомитися, замовити, спитати дорогу' },
  { id: 'A2', title: 'Щоденне життя', sub: 'Розповісти, що було, і домовитися, що буде' },
  { id: 'B1', title: 'Вільніше', sub: 'Бажання, умови, нюанси' },
];

/** Вправи уроку для обраного варіанта мови */
export function exercises(lesson, region) {
  return lesson.ex.map((e, i) => {
    const order = e.length === 2 || e[2] === '';
    return order
      ? { i, kind: 'order', pt: e[0], uk: e[1], region: e[3] }
      : { i, kind: 'gap', s: e[0], a: e[1], wrong: e[2].split('|'), uk: e[3], note: e[4], region: e[5] };
  }).filter((e) => (e.region ? e.region === region : region !== 'br' || !/\btu\b/i.test(e.s || e.pt)));
}
