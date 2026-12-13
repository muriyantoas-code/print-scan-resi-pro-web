// Screenshot desktop (1440px) + mobile (390px) per bagian, untuk review desain.
// Pakai: node tools/screenshot.mjs review/screenshot https://draf.printscanresi.pages.dev
// Butuh Google Chrome di macOS.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2], URL = process.argv[3];
mkdirSync(OUT, { recursive: true });
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new','--remote-debugging-port=9333',`--user-data-dir=${process.env.TMPDIR || '/tmp'}/psrp-chrome-prof`,'--hide-scrollbars','about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws; for (let i = 0; i < 40; i++) { try { const t = await (await fetch('http://127.0.0.1:9333/json')).json(); const p = t.find(x => x.type === 'page'); if (p) { ws = p.webSocketDebuggerUrl; break; } } catch {} await sleep(250); }
const sock = new WebSocket(ws); await new Promise(r => sock.onopen = r);
let id = 0; const pend = {};
sock.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m.result); delete pend[m.id]; } };
const cmd = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; sock.send(JSON.stringify({ id: i, method, params })); });
await cmd('Page.enable');
for (const [name, w, h, mobile, dpr] of [['desktop', 1440, 900, false, 1], ['mobile', 390, 844, true, 2]]) {
  await cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile });
  await cmd('Page.navigate', { url: URL }); await sleep(2500);
  const fold = await cmd('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${OUT}/${name}-1-layar-pertama.png`, Buffer.from(fold.data, 'base64'));
  const m = await cmd('Page.getLayoutMetrics'); const H = Math.ceil(m.cssContentSize.height);
  // full page split into chunks so each image stays readable
  const chunk = mobile ? 2400 : 1800; let n = 2;
  for (let y = 0; y < H; y += chunk, n++) {
    const s = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width: w, height: Math.min(chunk, H - y), scale: 1 } });
    writeFileSync(`${OUT}/${name}-${n}-bagian.png`, Buffer.from(s.data, 'base64'));
  }
  console.log(name, 'height', H);
}
sock.close(); chrome.kill();
