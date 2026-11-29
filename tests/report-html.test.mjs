// Teste Provenienta: raportul HTML exportabil (autonom, fără scripturi, cu mențiunea „nu dovedește autenticitatea”).
// Toate fișierele C2PA și certificatele sunt SINTETICE (tests/synth.mjs); nu s-a testat pe fișiere reale.
// Rulare: node tests/report-html.test.mjs
import { createRequire } from 'module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as S from './synth.mjs';

const require = createRequire(process.env.PW_ROOT || import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP_FILE = path.resolve(HERE, '../index.html');
let fail = 0;
const ok = (n, c, x) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (c ? '' : '  ' + (x || ''))); if (!c) fail++; };

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ serviceWorkers: 'block', acceptDownloads: true, locale: 'ro-RO' });
const netReqs = [], errs = [];
await ctx.route(/^https?:/, (r) => { const u = r.request().url(); if (u.startsWith('https://provenienta.test/index.html')) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fs.readFileSync(APP_FILE) });
  const m = /^https:\/\/provenienta\.test\/(manifest\.webmanifest|icon-192\.png|icon-512\.png|icon-maskable-512\.png)$/.exec(u);
  if (m) return r.fulfill({ status: 200, contentType: m[1].endsWith('png') ? 'image/png' : 'application/manifest+json', body: fs.readFileSync(path.resolve(HERE, '..', m[1])) });
  netReqs.push(u); r.abort(); });
const page = await ctx.newPage();
page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto('https://provenienta.test/index.html'); await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload();
await page.waitForFunction(() => window.Provenienta && document.querySelector('#lang option'));
const settled = (name) => page.waitForFunction((n) => { const st = window.Provenienta.state; return !st.busy && st.res.A && st.res.A.name === n; }, name, { timeout: 60000 });
const load = async (buf, name) => { await page.setInputFiles('#file-A', { name, mimeType: 'application/octet-stream', buffer: buf }); await settled(name); };
const strict = () => page.evaluate(() => ({ verdict: document.querySelector('#strict-verdict')?.innerText || '', items: [...document.querySelectorAll('#strict-list li')].map((li) => li.innerText.replace(/\s+/g, ' ').trim().replace(/^\S+\s/, '')), tst: document.querySelector('#strict-tst')?.innerText || '' }));
const pem = (der, label = 'CERTIFICATE') => `-----BEGIN ${label}-----\n${Buffer.from(der).toString('base64').replace(/(.{64})/g, '$1\n')}\n-----END ${label}-----\n`;

const svg = S.baseSvg();
const signer = S.makeSigner({ alg: 'ES256', cn: 'Semnatar Strict', chain: 'root' });
const good = S.signAsset('svg', svg, { signer, assertions: [S.actionsAssertion({ source: S.SRC.capture })] }).file;

console.log('Provenienta — teste raport HTML');
const HOSTILE = '<img src=x onerror=alert(1)>"><script>alert(2)</script>.svg';
await load(good, HOSTILE);
const gen = (name, details) => page.evaluate(([n, d]) => { const P = window.Provenienta, r = P.state.res.A; return P.reportHtml(P.buildReport(r, { name: n, details: d }), r); }, [name, details]);
let html = await gen(true, false);
ok('începe cu doctype, are lang și charset', /^<!doctype html>\n<html lang="ro">/.test(html) && /<meta charset="utf-8">/.test(html));
ok('CSP propriu: default-src \'none\' și fără script-src', /Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"/.test(html) && !/script-src/.test(html));
ok('mențiunea „NU dovedește autenticitatea” apare de două ori (sus și jos)', (html.match(/NU dovedește autenticitatea/g) || []).length === 2);
ok('conține SHA-256 al fișierului și limitele metodei', html.includes(await page.evaluate(() => window.Provenienta.state.res.A.sha256)) && /NU îți spune/.test(html));
// parsare în pagină separată, fără JS: niciun element activ chiar cu numele de fișier ostil
const p2 = await ctx.newPage(); await p2.setContent(html, { waitUntil: 'load' });
const probe = await p2.evaluate(() => ({ active: document.querySelectorAll('script,img,iframe,object,embed,link,form,[onerror],[onclick]').length, title: document.title, notices: document.querySelectorAll('.notice').length, text: document.body.innerText }));
ok('niciun element activ în raport, nici cu nume de fișier ostil', probe.active === 0, JSON.stringify(probe));
ok('numele ostil apare ca text, nu ca marcaj', probe.text.includes('<script>alert(2)</script>') && probe.notices === 2);
await p2.close();
html = await gen(false, false);
ok('fără numele fișierului: numele ostil nu apare în raport', !html.includes('onerror') && !html.includes('alert('));
// toate cele 8 limbi: mențiunea tradusă (nu textul românesc) și butonul
const seen = new Set(); let allOk = true;
for (const lang of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'hu', 'de']) {
  await page.selectOption('#lang', lang); await load(good, 'l-' + lang + '.svg');
  const h2 = await gen(true, false); const m = /<div class="notice" role="note">([^<]+)<\/div>/.exec(h2);
  const btn = await page.locator('#x-html-btn').innerText().catch(() => '');
  const lh = /<html lang="(\w+)"/.exec(h2);
  if (!m || m[1].length < 60 || seen.has(m[1]) || !btn || !lh || lh[1] !== lang) { allOk = false; console.log('   limba ' + lang + ': ' + JSON.stringify([m && m[1].slice(0, 40), btn, lh && lh[1]])); }
  seen.add(m && m[1]);
}
ok('8 limbi: mențiune distinctă, buton prezent, lang corect', allOk && seen.size === 8);
// butonul descarcă fișierul
await page.selectOption('#lang', 'ro'); await load(good, 'dl.svg');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#x-html-btn')]);
const txt = fs.readFileSync(await dl.path(), 'utf8');
ok('butonul „Descarcă raport HTML” produce un .html cu mențiunea', /\.html$/.test(dl.suggestedFilename()) && /NU dovedește autenticitatea/.test(txt) && /^<!doctype html>/.test(txt), dl.suggestedFilename());
// fără manifest
await load(svg, 'fara.svg'); html = await gen(true, false);
ok('fără manifest: raportul tot poartă mențiunea și spune că absența nu înseamnă fals', /NU dovedește autenticitatea/.test(html) && /<h2>[^<]*<\/h2>/.test(html));
ok('0 erori de pagină, 0 cereri de rețea', errs.length === 0 && netReqs.length === 0, JSON.stringify([errs, netReqs]));
await browser.close();
console.log(fail ? '\n' + fail + ' EȘECURI' : '\nToate testele au trecut.'); process.exit(fail ? 1 : 0);
