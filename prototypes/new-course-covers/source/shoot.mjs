// Renders pages of this folder to PNG with headless Chrome.
//   node shoot.mjs "page.html?x=1=out.png" ...      (several at once, in parallel tabs)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((q, r) => {
  const p = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const prof = fs.mkdtempSync(path.join(root, 'prof-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--remote-debugging-port=0', '--enable-unsafe-swiftshader', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port;
for (let i = 0; i < 100 && !port; i++) { await sleep(100); try { port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* not yet */ } }

async function shot(spec) {
  const i = spec.lastIndexOf('=');
  const url = base + spec.slice(0, i), out = path.join(root, 'out', spec.slice(i + 1));
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise(ok => { ws.onopen = ok; });
  let id = 0; const wait = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)?.(m); } else if (m.method === 'Runtime.exceptionThrown') console.log('ERR', spec, m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); else if (m.method === 'Runtime.consoleAPICalled') console.log('LOG', m.params.args.map(a => a.value).join(' ')); };
  const send = (method, params = {}) => new Promise(ok => { const n = ++id; wait.set(n, ok); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Runtime.enable'); await send('Page.enable');
  const w = Number(new URL(url).searchParams.get('w') ?? 1200), h = Number(new URL(url).searchParams.get('h') ?? 675);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send('Page.bringToFront'); await send('Page.navigate', { url });
  const t0 = Date.now(); let ok = false;
  while (Date.now() - t0 < 12000) { await sleep(150); const r = await send('Runtime.evaluate', { expression: 'window.__done===true' }); if (r.result?.result?.value) { ok = true; break; } }
  const s = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(s.result.data, 'base64'));
  console.log(ok ? 'ok ' : 'TIMEOUT', path.basename(out), `${((Date.now() - t0) / 1000).toFixed(1)}s`);
  ws.close();
}
for (const a of process.argv.slice(2)) await shot(a);
chrome.kill(); server.close(); await sleep(400);
try { fs.rmSync(prof, { recursive: true, force: true }); } catch { /* locked by Chrome for a moment */ }
process.exit(0);
