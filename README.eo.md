# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta · **Senrete (offline):** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență estas **loka, eksperimenta** kontrolilo de C2PA-manifestoj / Content Credentials. Ĝi legas la manifeston enigitan en dosiero (aŭ apartan manifeston `.c2pa`), prezentas ĝin per simpla lingvo (kiu subskribis, kiuj redaktoj estis deklaritaj, ĉu estas deklarita generado far AI), per temposlinio kaj kiel teknika arbo, poste kontrolas en la foliumilo, per Web Crypto, la COSE-subskribon, la ĉenon de atestiloj enhavata en la dosiero, la haketojn de la asertoj (assertions) kaj la **fortan ligon** (hard binding) al la bajtoj de la dosiero (ĝi malkovras dosieron ŝanĝitan post la subskribo). Ĝi havas ankaŭ komparan reĝimon por du dosieroj kaj eksportas raporton JSON/Markdown sen la enhavo de la dosiero.

![screenshot](screenshot.en.png)

**Retaplikaĵo:** https://chiuta.github.io/apps/Provenienta/

## Kiel uzi

1. Trenu dosieron sur la faligan zonon aŭ premu "Elekti dosieron" (aŭ "Ŝargi ekzemplon", enkonstruita sinteza dosiero).
2. Legu "Kontrolitaj statoj" (subskribo, ligo al la dosiero, eldonanto) kaj "Unuavide".
3. Malfermu la temposlinion, la haketojn, la atestilojn kaj la teknikan arbon por detaloj.
4. "Kompari": elektu du dosierojn; la diferencoj estas markitaj.
5. Legu "Strikta kontrolo (listo de kondiĉoj)" (nova en 2.1.0): ok kondiĉoj, kiujn la aplikaĵo povas taksi loke (valida subskribo, la dosiero kongruas kun la ligo, ĉiuj haketoj de asertoj kongruas, la ĉeno finiĝas ĉe mem-subskribita atestilo kun kontroleblaj subskriboj, eldonanto en **via** importita listo, atestilo valida hodiaŭ, atestila algoritmo ne malforta, neniuj strukturaj avertoj), ĉiu montrata kiel plenumita / neplenumita. Ĝi notas ankaŭ, nur informe, ĉu ekzistas tempomarko kaj ĉu ĝia (nevalidigita) tempo kuŝas en la validperiodo de la atestilo. **Ĉi tio ne estas verdikto pri C2PA-konformeco**: ĝi nur resumas tion, kion la aplikaĵo mem kontrolas, kaj "ĉio plenumita" ne pruvas, ke tio, kion vi vidas, vere okazis.
6. Eksportu la raporton (JSON/Markdown); defaŭlte ĝi inkluzivas la dosiernomon, sed ne la valorojn de la asertoj, bildetojn aŭ enhavon. La raporto nun enhavas la saman kontrolliston (`strictChecklist`).

## Kion ĝi NE faras, kaj ĝiaj limoj

- **Ĝi ne inkluzivas ian fidoliston (ankaŭ ne tiun de C2PA).** Vi mem povas importi atestilojn (PEM/DER) en la sekcio "Via fidolisto" (laŭvola); sen ili valida subskribo aperas kiel "Subskribita, sed de nekonata eldonanto" kaj la noto "La eldonanto NE estas kontrolita kontraŭ la C2PA-fidolisto" restas. "Fidata" signifas nur, ke la atestila ĉeno kriptografie ligiĝas al atestilo en via listo; revoko ne estas kontrolata, kaj mem-subskribita atestilo, kiun vi importas, fariĝas ankro (anchor). La listo restas nur en ĉi tiu foliumilo.
- Ĝi ne kontrolas revokon (OCSP/CRL) nek la subskribon de la tempomarka aŭtoritato; la tempomarko estas nur legata kaj montrata kiel nevalidigita.
- La foresto de manifesto **ne** signifas, ke la bildo estas falsa aŭ aŭtentika: metadatenoj povas esti forigitaj (ekrankopio, regrandigo, alŝuto al platformoj).
- Valida manifesto diras al vi, kion la subskribinto deklaris kaj ke la datenoj ne ŝanĝiĝis ekde la subskribo; ĝi ne pruvas, ke tio, kion vi vidas, vere okazis. AI-sistemoj povas subskribi enhavon; la subskribinto povas deklari ion ajn (ekzemple `digitalSourceType`).
- **Eksperimenta, netestita je realaj dosieroj.** La testoj uzas nur **sintezajn** C2PA-dosierojn, **skribitajn de la aŭtoro** laŭ la priskribo en la specifo (ne oficialaj specimenoj); ĝi ne estis testita je dosieroj produktitaj de realaj aparatoj aŭ servoj (vidu "Testa stato" sube). Povas ekzisti diferencoj de la referencaj realigoj.
- Por ISO BMFF (MP4/MOV/AVIF/HEIC) la forta ligo estas kalkulata nur por superaj ekskludoj; fragmentitaj dosieroj, dosieroj kun Merkle-arboj aŭ kun nestitaj ekskludoj estas markitaj "ne taksita". BMFF-nekongruo povas esti ankaŭ limigo de la aplikaĵo.
- PDF: nur supraĵa detekto de manifesta indiko; ĝi ne estas analizata nek kontrolata. GIF, TIFF, MP3, FLAC ktp. ne estas subtenataj. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (nur montrata) kaj kontroleblaj akreditaĵoj ne estas taksataj.
- Oni kontrolas la bajtojn, ne la signifon de la bildo. La stato de la "subskribo" kaj la stato de la "dosiero" estas sendependaj.
- Grandeca limo: 400 MB (la dosiero estas legata en memoron).

## Testa stato (honesta noto)

- **Farita:** aŭtomataj testoj per sintezaj dosieroj generitaj de la aŭtoro (`tests/synth.mjs`): mem-subskribitaj testaj atestiloj, mane skribita JUMBF-manifesto kun reala COSE-subskribo, enmetita en JPEG/PNG/WebP/SVG/MP4.
- **Ankaŭ farita (ekde 2.1.x):** `tests/real-c2pa.test.mjs` ruligas la aplikaĵon je dosieroj subskribitaj per **reala C2PA-ilo** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) kaj komparas la verdiktojn kun tiuj de c2pa-rs mem; nur JPEG kaj PNG, unu ES256-ĉeno, sen tempomarko. La dosieroj estas ankoraŭ **sintezaj**: testaj atestiloj generitaj loke (vidu `tests/fixtures/README.md`), ne produktitaj de iu kamerao, servo aŭ reala eldonanto.
- **NE farita:** neniu testo je realaj dosieroj de iloj de Adobe, kamerao Leica, telefono Google Pixel aŭ iu alia aparato aŭ servo. Nenio ĉi tie asertas kongruon kun ili. Diferencoj de la referencaj realigoj eblas.
- **Planita:** ruligi la aplikaĵon je dosieroj el la reala mondo (de aparatoj kaj servoj) kaj kompari kun referenca ilo. Publika kolekto de C2PA-testaj dosieroj ekzistas ĉe https://c2pa.org/public-testfiles (dosieroj nomitaj laŭ sia liveranto; Creative Commons CC BY-SA laŭ la paĝo; kiujn liverantojn kaj formatojn ĝi enhavas: kontrolenda). Se vi havas realajn subskribitajn dosierojn (Adobe, Leica, Pixel...) kaj povas dividi ilin, aŭ vi vidas verdikton diferencan de referenca ilo, bonvolu malfermi issue.
- **Laŭvola fidolisto:** la importo de viaj propraj atestiloj (PEM/DER, ĝis 300, maksimume 2 MB po dosiero) ekzistas ekde 2.0.0; ĝi ne estas la oficiala C2PA-fidolisto, kiun la aplikaĵo ne enhavas. Kontrolo kontraŭ la oficiala listo: planita, ne realigita.

## Privateco

Ĝi funkcias loke kaj nenion sendas: CSP kun `connect-src 'none'`, neniuj eksteraj skriptoj aŭ tiparoj. Nur la lingvo kaj la temo (`fff.provenienta.lang`, `fff.provenienta.theme`) kaj, se vi importas ĝin, via fidolisto (nur publikaj atestiloj, ŝlosilo `fff.provenienta.trust`) estas konservataj en `localStorage`; la butono "Forigi konservitajn preferojn" forigas ĉiujn. Ne ekzistas aliaj uzantaj datenoj, do ankaŭ neniu eksporto/importo `.fff.json`. La CSP estas la norma de la katalogo, sen adaptoj (`img-src blob:` estas uzata por la bildetoj en la manifesto).

## Subtenataj formatoj

JPEG (APP11 `JP`-segmentoj, remuntitaj el fragmentoj), PNG (`caBX`), WebP kaj aliaj RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (skatolo `uuid` C2PA aŭ `c2pa`), SVG (`c2pa:manifest`, base64), aparta manifesto `.c2pa` (JUMBF); PDF nur detektata.

## Teknika

Unu sola `index.html` (enliniaj HTML, CSS, JS), sen bibliotekoj. Skribita de la aŭtoro: JUMBF-analizilo (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **CBOR-malkodilo** (tipoj 0–7, etikedoj, nedefinita longo, tekstaj/entjeraj ŝlosiloj, profundaj limoj), **ASN.1/DER kaj X.509** analizilo, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 se la foliumilo subtenas), kontrolo de la ĉeno inter la atestiloj en la dosiero, `c2pa.hash.data` (ekskluditaj intervaloj) kaj `c2pa.hash.bmff` (simpla varianto). Claims v1 kaj v2, asertoj `c2pa.actions`/`.v2` (kun elstarigo de la IPTC-valoroj `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, bildetoj. La interfaco estas en 8 lingvoj.

Testoj: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generas ŝlosilojn ES256/ES384/ES512/RSA/Ed25519, X.509-atestilojn mane skribitajn per `node:crypto`, JUMBF-manifeston kun reala COSE-subskribo, enmetitan en JPEG/PNG/WebP/SVG/MP4). Kovro: analizo, valida/nevalida subskribo, modifo de unu pikselbajto, eksvalidiĝinta/ankoraŭ nevalida atestilo, plena/rompita/mankanta ĉeno, mankanta manifesto, detranĉita JUMBF, misformita CBOR, 400 hazardaj difektoj (neniuj esceptoj), komparo, eksporto, 8 lingvoj, axe 0, neniu superfluo ĉe 360 kaj 1280 px, 0 retaj petoj.

## Triaj partioj

Neniu kodo de triaj partioj.

## Tradukoj

La tradukoj al fr, it, es, pt, hu kaj de estas maŝintradukoj kaj **ne estis kontrolitaj de denaskaj parolantoj**.

## Licenco

MIT — vidu la dosieron `LICENSE` ĉe la radiko de la deponejo.

## Historio

- 1.0.0 — 2026-10-14: unua eldono.
- 1.0.1 — 2026-10-22: nova elstara noto en la stata bloko kaj en la eksportita raporto: valida subskribo ne pruvas, ke la bildo estas vera, kaj nekonata subskribinto aspektas same valida; tuŝceloj de almenaŭ 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco en la komuna interfaco.
- 1.0.5 — 2026-10-23: rezerva mesaĝo kiam JavaScript estas malŝaltita (noscript).
