// Fișier lăsat în afara zonelor de încărcare: nu părăsește pagina, se analizează în slotul A.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/window-drop.test.mjs
import { createRequire } from 'module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const { chromium } = require('playwright');
const url = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../index.html');
const b = await chromium.launch(); const pg = await b.newPage(); let fail = 0;
await pg.goto(url);
await pg.waitForFunction(() => window.Provenienta);
const r = await pg.evaluate(async () => {
  const dt = new DataTransfer(); dt.items.add(new File([new Uint8Array([1, 2, 3, 4])], 'x.bin'));
  const ev = new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true });
  document.body.dispatchEvent(ev);
  await new Promise((r) => setTimeout(r, 600));
  return { prevented: ev.defaultPrevented, name: window.Provenienta.state.res.A && 'ok', url: location.href };
});
const ok = r.prevented && r.name === 'ok' && r.url.startsWith('file:');
console.log(ok ? 'ok  drop în afara zonei' : 'FAIL ' + JSON.stringify(r)); if (!ok) fail = 1;
await b.close(); process.exit(fail);
