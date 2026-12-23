// Збирає список файлів для офлайн-кешу й рахує версію: node tools/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const files = ['index.html', 'manifest.webmanifest', ...['css', 'js', 'data', 'fonts', 'icons'].flatMap(walk)].sort();
const hash = createHash('sha256');
const tpl = fs.readFileSync(path.join(root, 'tools/sw.template.js'), 'utf8');
hash.update(tpl);
let size = 0;
for (const f of files) {
  let b = fs.readFileSync(path.join(root, f));
  size += b.length;
  if (/\.(js|css|html|webmanifest|svg)$/.test(f)) b = Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'));
  hash.update(f).update(b);
}
const v = hash.digest('hex').slice(0, 10);
const list = ['./', ...files.filter((f) => f !== 'index.html')];
fs.writeFileSync(path.join(root, 'sw.js'), tpl.replace('__VERSION__', v).replace('__FILES__', JSON.stringify(list, null, 1)));
console.log(`sw.js: версія ${v}, файлів ${list.length}, ${(size / 1024).toFixed(0)} КБ`);
