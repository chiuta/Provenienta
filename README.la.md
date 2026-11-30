# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Novissime renovatum:** a. d. X Kal. Dec. 2026

**Status:** experimentalis · **Sine retiali nexu (offline):** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență est instrumentum **locale, experimentale** ad manifesta C2PA / Content Credentials examinanda. Manifestum in fasciculo insitum (vel manifestum separatum `.c2pa`) legit, sermone simplici exhibet (quis subscripserit, quae emendationes declaratae sint, num generatio per intellegentiam artificialem declaretur), in linea temporis et ut arborem technicam, deinde in navigatro, adhibito Web Crypto, subscriptionem COSE, catenam certificatorum in fasciculo contentam, notas (hash) assertionum et **nexum firmum** (hard binding) cum octetis fasciculi verificat (fasciculum post subscriptionem mutatum deprehendit). Praeterea modum comparationis duorum fasciculorum habet et relationem JSON/Markdown sine contentu fasciculi exportat.

![screenshot](screenshot.en.png)

**Applicatio in rete:** https://chiuta.github.io/apps/Provenienta/

## Quomodo utendum sit

1. Fasciculum in aream deponendi trahe vel preme "Elige fasciculum" (vel "Exemplum infer", fasciculum syntheticum insitum).
2. Lege "Status verificati" (subscriptio, nexus cum fasciculo, emissor) et "Uno aspectu".
3. Aperi lineam temporis, notas (hash), certificata et arborem technicam ad singula cognoscenda.
4. "Compara": duos fasciculos elige; differentiae illustrantur.
5. Lege "Probatio severa (index condicionum)" (nova in 2.1.0): octo condiciones quas applicatio localiter aestimare potest (subscriptio valida, fasciculus cum nexu congruit, omnes notae assertionum congruunt, catena in certificato sibi ipsi subscripto desinit cum subscriptionibus quae verificantur, emissor in indice **tuo** importato, certificatum hodie validum, algorithmus certificati non infirmus, nullae admonitiones structurae), singulae ut impletae / non impletae monstratae. Notat etiam, ad informationem tantum, num nota temporis exstet et num tempus eius (non validatum) intra tempus validitatis certificati cadat. **Hoc non est iudicium de conformitate C2PA**: tantum summatim refert quae ipsa applicatio examinat, et "omnia impleta" non probat id quod vides revera accidisse.
6. Relationem exporta (JSON/Markdown); ex condicione nomen fasciculi includit, non autem valores assertionum, imagines minores nec contentum. Relatio nunc eundem indicem probationis continet (`strictChecklist`).

## Quid NON faciat, et limites eius

- **Nullum indicem fiduciae (ne C2PA quidem) includit.** Ipse certificata (PEM/DER) in sectione "Index fiduciae tuus" (optionalis) importare potes; sine eis subscriptio valida apparet ut "Subscriptum, sed ab emissore ignoto" et nota "Emissor NON verificatur contra indicem fiduciae C2PA" manet. "Fidus" tantum significat catenam certificatorum cryptographice ad certificatum in indice tuo ligari; revocatio non examinatur, et certificatum sibi ipsi subscriptum quod importas fit ancora (anchor). Index in hoc navigatro tantum manet.
- Revocationem (OCSP/CRL) non examinat nec subscriptionem auctoritatis notae temporis; nota temporis tantum legitur et ut non validata exhibetur.
- Absentia manifesti **non** significat imaginem falsam vel veram esse: metadata removeri possunt (imago instrumenti conspectus, magnitudinis mutatio, in suggestus oneratio).
- Manifestum validum dicit quid subscriptor declaraverit et data post subscriptionem non esse mutata; non probat id quod vides revera accidisse. Systemata intellegentiae artificialis contentum subscribere possunt; subscriptor quidvis declarare potest (exempli gratia `digitalSourceType`).
- **Experimentale, in fasciculis veris non probatum.** Probationes fasciculis C2PA **syntheticis** tantum utuntur, **ab auctore scriptis** secundum descriptionem in specificatione (non exemplaribus officialibus); in fasciculis ab instrumentis vel servitiis veris editis non probatum est (vide "Status probationum" infra). Differentiae ab implementationibus exemplaribus esse possunt.
- Pro ISO BMFF (MP4/MOV/AVIF/HEIC) nexus firmus tantum pro exclusionibus summi gradus computatur; fasciculi fragmentati, fasciculi cum arboribus Merkle vel cum exclusionibus implicitis "non aestimati" notantur. Discrepantia BMFF etiam limitatio applicationis esse potest.
- PDF: tantum levis deprehensio indicii manifesti; non resolvitur nec verificatur. GIF, TIFF, MP3, FLAC et cetera non sustinentur. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (tantum exhibetur) et credentialia verificabilia non aestimantur.
- Octeti verificantur, non significatio imaginis. Status "subscriptionis" et status "fasciculi" independentes sunt.
- Limes magnitudinis: 400 MB (fasciculus in memoriam legitur).

## Status probationum (nota sincera)

- **Factum:** probationes automaticae cum fasciculis syntheticis ab auctore genitis (`tests/synth.mjs`): certificata probationis sibi ipsis subscripta, manifestum JUMBF manu scriptum cum vera subscriptione COSE, in JPEG/PNG/WebP/SVG/MP4 insertum.
- **Etiam factum (ab 2.1.x):** `tests/real-c2pa.test.mjs` applicationem in fasciculis **instrumento C2PA vero** subscriptis (c2pa-python 0.38.1 / c2pa-rs 0.91.3) exercet et iudicia cum iudiciis ipsius c2pa-rs comparat; JPEG et PNG tantum, una catena ES256, sine nota temporis. Fasciculi adhuc **synthetici** sunt: certificata probationis localiter genita (vide `tests/fixtures/README.md`), non a camera, servitio vel emissore vero edita.
- **NON factum:** nulla probatio in fasciculis veris ex instrumentis Adobe, camera Leica, telephono Google Pixel vel alio instrumento aut servitio. Nihil hic cum eis congruentiam asserit. Differentiae ab implementationibus exemplaribus possibiles sunt.
- **Consilium:** applicationem in fasciculis mundi veri (ex instrumentis et servitiis) exercere et cum instrumento exemplari comparare. Collectio publica fasciculorum probationis C2PA exstat apud https://c2pa.org/public-testfiles (fasciculi nomine suppeditatoris appellati; Creative Commons CC BY-SA secundum paginam; quos suppeditatores et formas contineat: verificandum). Si fasciculos veros subscriptos habes (Adobe, Leica, Pixel...) eosque communicare potes, vel iudicium vides quod ab instrumento exemplari differt, quaeso issue aperi.
- **Index fiduciae optionalis:** importatio certificatorum tuorum (PEM/DER, usque ad 300, maximum 2 MB per fasciculum) ab 2.0.0 exstat; non est index fiduciae C2PA officialis, quem applicatio non includit. Verificatio contra indicem officialem: consilium, non effectum.

## Secretum

Localiter operatur et nihil mittit: CSP cum `connect-src 'none'`, nulla scripta vel fontes externi. In `localStorage` tantum lingua et thema (`fff.provenienta.lang`, `fff.provenienta.theme`) et, si importas, index fiduciae tuus (certificata publica tantum, clavis `fff.provenienta.trust`) servantur; clavis "Dele praeferentias servatas" omnia removet. Nulla sunt alia data usoris, ergo nec exportatio/importatio `.fff.json`. CSP est ea communis catalogi, sine accommodationibus (`img-src blob:` pro imaginibus minoribus in manifesto adhibetur).

## Formae sustentae

JPEG (segmenta APP11 `JP`, ex fragmentis reconstructa), PNG (`caBX`), WebP et aliae RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (arca `uuid` C2PA vel `c2pa`), SVG (`c2pa:manifest`, base64), manifestum separatum `.c2pa` (JUMBF); PDF tantum deprehenditur.

## Technica

Unum `index.html` (HTML, CSS, JS insita), sine bibliothecis. Ab auctore scripta: resolutor JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **decodificator CBOR** (genera 0–7, tituli, longitudo indefinita, claves textuales/integrales, limites profunditatis), resolutor **ASN.1/DER et X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 si navigatrum sustinet), verificatio catenae inter certificata in fasciculo, `c2pa.hash.data` (intervalla exclusa) et `c2pa.hash.bmff` (varians simplex). Claims v1 et v2, assertiones `c2pa.actions`/`.v2` (cum illustratione valorum IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, imagines minores. Interfacies in 8 linguis est.

Probationes: `node tests/test.mjs` (Playwright; `tests/synth.mjs` claves ES256/ES384/ES512/RSA/Ed25519 gignit, certificata X.509 manu cum `node:crypto` scripta, manifestum JUMBF cum vera subscriptione COSE, in JPEG/PNG/WebP/SVG/MP4 insertum). Ambitus: resolutio, subscriptio valida/invalida, mutatio unius octeti pixelli, certificatum exspiratum/nondum validum, catena integra/fracta/deficiens, manifestum deficiens, JUMBF truncatum, CBOR malformatum, 400 corruptiones fortuitae (nullae exceptiones), comparatio, exportatio, 8 linguae, axe 0, nullum excessus latitudinis ad 360 et 1280 px, 0 petitiones retis.

## Tertiae partes

Nullus codex tertiarum partium.

## Translationes

Translationes in fr, it, es, pt, hu et de sunt translationes machinales et **a locutoribus nativis non verificatae sunt**.

## Licentia

MIT — vide fasciculum `LICENSE` in radice repositorii.

## Historia

- 1.0.0 — 2026-10-14: prima editio.
- 1.0.1 — 2026-10-22: nota nova conspicua in tabula status et in relatione exportata: subscriptio valida non probat imaginem veram esse, et subscriptor ignotus aeque validus videtur; scopi tactus saltem 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: scopi tactus et magnitudo textus minima in interfacie communi.
- 1.0.5 — 2026-10-23: nuntius subsidiarius cum JavaScript deactivatum est (noscript).
