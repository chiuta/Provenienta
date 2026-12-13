// Provenienta — un certificat care NU este autoritate de certificare nu poate emite alte certificate (RFC 5280: basicConstraints, keyCertSign, pathLen).
// Înainte: oricine avea un certificat obișnuit de semnatar emis de o ancoră din lista de încredere își putea emite singur un certificat
// cu orice nume („Leica Camera AG”), iar aplicația afișa semnătura ca venind de la un emitent de încredere.
// Test fără browser: nucleul din index.html rulează în Node (vm); certificatele sunt sintetice (tests/synth.mjs).
// Rulează: node tests/chain-ca.test.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import crypto from 'node:crypto'; import {fileURLToPath} from 'node:url';
import * as S from './synth.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(here, '../index.html'), 'utf8');
const a = html.indexOf('const VERSION = '), b = html.indexOf('\nconst T = {};', a);
if (a < 0 || b < 0) { console.log('FAIL: nucleul nu a fost găsit în index.html'); process.exit(1); }
vm.runInThisContext('var store={get(){return null},set(){}};\n' + html.slice(a, b) + '\n;globalThis.__P={parseCert,verifyManifestSignature,evalTrust,trust,cborDecode};');
const P = globalThis.__P;
let pass = 0, fail = 0; const ok = (c, m, i) => { if (c) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('FAIL:', m, i === undefined ? '' : JSON.stringify(i)); } };
const kp = () => crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
const N = (cn, o) => ({ CN: cn, O: o || 'Sintetic', C: 'RO' });
const root = kp(), rootName = N('Radacina sintetica de test');
const mkRoot = (extra) => S.makeCert(Object.assign({ subject: rootName, issuer: rootName, pubKey: root.publicKey, issuerKey: root.privateKey, ca: true, ku: ['keyCertSign', 'cRLSign'], eku: [], serial: 1 }, extra || {}));
const rootCert = mkRoot();
const u8 = (x) => new Uint8Array(x);
async function evalChain(certs, key, anchors) {
  const claim = Buffer.from('revendicare sintetica');
  const cose = S.coseSign1({ alg: 'ES256', key, certs }, claim);
  const m = { sigBox: true, sigValue: P.cborDecode(u8(cose)).value, claimBytes: u8(claim) };
  const sig = await P.verifyManifestSignature(m, null, new Date());
  P.trust.list = (anchors || [rootCert]).map((d) => ({ der: u8(d), cert: P.parseCert(u8(d)), name: 'test', sha256: 'x' }));
  const t = await P.evalTrust(sig);
  return { sig: sig.state, chain: sig.chain && sig.chain.state, notes: sig.chain ? sig.chain.links.map((l) => l.note) : [], trust: t.state, signer: sig.certs[0] && sig.certs[0].subject };
}
// 1. control: semnatar ← CA intermediar ← rădăcină (din listă)
const int = kp(), intName = N('CA intermediar'); const intCert = S.makeCert({ subject: intName, issuer: rootName, pubKey: int.publicKey, issuerKey: root.privateKey, ca: true, pathLen: 0, ku: ['keyCertSign'], eku: [], serial: 2 });
const good = kp(); const goodCert = S.makeCert({ subject: N('Semnatar cinstit'), issuer: intName, pubKey: good.publicKey, issuerKey: int.privateKey, serial: 3 });
let r = await evalChain([goodCert, intCert], good.privateKey);
ok(r.sig === 'valid' && r.trust === 'trusted', 'lanț legitim prin CA intermediar: de încredere', r);
r = await evalChain([goodCert, intCert, rootCert], good.privateKey);
ok(r.sig === 'valid' && r.chain === 'complete' && r.trust === 'trusted', 'lanț legitim complet (cu rădăcina inclusă): de încredere', r);
// 2. ATAC: certificat fals emis de un certificat de semnatar obișnuit (CA lipsă)
const ee = kp(), eeName = N('Semnatar obisnuit', 'Atacator'); const eeCert = S.makeCert({ subject: eeName, issuer: rootName, pubKey: ee.publicKey, issuerKey: root.privateKey, serial: 4 });
const fake = kp(); const fakeCert = S.makeCert({ subject: N('Leica M11-P', 'Leica Camera AG'), issuer: eeName, pubKey: fake.publicKey, issuerKey: ee.privateKey, serial: 5 });
r = await evalChain([fakeCert, eeCert], fake.privateKey);
ok(r.sig === 'valid' && r.chain === 'broken' && r.trust !== 'trusted', 'certificat emis de un semnatar fără CA: lanț rupt, FĂRĂ încredere', r);
ok(/basicConstraints/.test(String(r.notes[0])), 'motivul este afișat (basicConstraints)', r.notes);
r = await evalChain([fakeCert, eeCert, rootCert], fake.privateKey);
ok(r.chain === 'broken' && r.trust !== 'trusted', 'la fel cu rădăcina inclusă în lanț', r);
// 3. ancoră fixată de utilizator = certificat de semnatar (nu CA): semnatarul însuși rămâne de încredere, dar nu poate emite altora
r = await evalChain([eeCert], ee.privateKey, [eeCert]);
ok(r.trust === 'trusted', 'semnatar identic cu o ancoră din listă: de încredere', r);
r = await evalChain([fakeCert], fake.privateKey, [eeCert]);
ok(r.trust !== 'trusted', 'certificat emis de o ancoră care nu este CA: fără încredere', r);
// 4. CA cu keyUsage fără keyCertSign
const nk = kp(), nkName = N('CA fara keyCertSign'); const nkCert = S.makeCert({ subject: nkName, issuer: rootName, pubKey: nk.publicKey, issuerKey: root.privateKey, ca: true, ku: ['digitalSignature'], eku: [], serial: 6 });
const l4 = kp(); const l4Cert = S.makeCert({ subject: N('Frunza 4'), issuer: nkName, pubKey: l4.publicKey, issuerKey: nk.privateKey, serial: 7 });
r = await evalChain([l4Cert, nkCert], l4.privateKey);
ok(r.chain === 'broken' && r.trust !== 'trusted', 'emitent cu keyUsage fără keyCertSign: fără încredere', r);
// 5. pathLenConstraint depășit: CA(pathLen 0) emite alt CA, care emite semnatarul
const sub = kp(), subName = N('Sub-CA peste pathLen'); const subCert = S.makeCert({ subject: subName, issuer: intName, pubKey: sub.publicKey, issuerKey: int.privateKey, ca: true, ku: ['keyCertSign'], eku: [], serial: 8 });
const l5 = kp(); const l5Cert = S.makeCert({ subject: N('Frunza 5'), issuer: subName, pubKey: l5.publicKey, issuerKey: sub.privateKey, serial: 9 });
r = await evalChain([l5Cert, subCert, intCert], l5.privateKey);
ok(r.chain === 'broken' && r.trust !== 'trusted', 'pathLenConstraint depășit: fără încredere', r);
// 6. ancoră cu pathLen 0 și un intermediar sub ea
const rootPl0 = mkRoot({ pathLen: 0 });
r = await evalChain([goodCert, intCert], good.privateKey, [rootPl0]);
ok(r.trust !== 'trusted', 'ancoră cu pathLen 0 nu acoperă un lanț cu intermediar', r);
const direct = kp(); const directCert = S.makeCert({ subject: N('Frunza directa'), issuer: rootName, pubKey: direct.publicKey, issuerKey: root.privateKey, serial: 10 });
r = await evalChain([directCert], direct.privateKey, [rootPl0]);
ok(r.trust === 'trusted', 'ancoră cu pathLen 0: semnatarul emis direct rămâne de încredere', r);
console.log('\n' + pass + ' reușite, ' + fail + ' eșuate'); process.exit(fail ? 1 : 0);
