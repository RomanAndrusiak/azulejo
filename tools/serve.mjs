// Локальний сервер для розробки: node tools/serve.mjs [порт]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..'), port = +process.argv[2] || 5173;
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json', json: 'application/json' };
http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  p = p.replace(/^\/azulejo/, ''); // як на GitHub Pages — у підтеці
  if (p === '' || p.endsWith('/')) p += 'index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('404'); }
  r.writeHead(200, { 'Content-Type': (T[f.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-cache' });
  // EMU=1 — перевірка хмарних акаунтів на локальному емуляторі Firebase (firebase emulators:start --project demo-azulejo)
  if (process.env.EMU && p === '/js/config.js') return r.end("export const FIREBASE = { apiKey: 'demo', projectId: 'demo-azulejo', emulator: { auth: '127.0.0.1:9099', firestore: '127.0.0.1:8085' } };\nexport const CLOUD = true;\n");
  if (process.env.EMU && p === '/sw.js') return r.end('');
  if (process.env.EMU && p === '/index.html') return r.end(fs.readFileSync(f, 'utf8').replace(/<meta http-equiv[^>]+>/, ''));
  fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/azulejo/`));
