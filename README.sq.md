# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** eksperimental · **Pa lidhje (offline):** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență është një kontrollues **lokal, eksperimental** i manifesteve C2PA / Content Credentials. Ai lexon manifestin e ngulitur në një skedar (ose një manifest të veçantë `.c2pa`), e paraqet në gjuhë të thjeshtë (kush e ka nënshkruar, cilat redaktime janë deklaruar, nëse deklarohet gjenerim nga IA), në një vijë kohore dhe si pemë teknike, pastaj verifikon në shfletues, duke përdorur Web Crypto, nënshkrimin COSE, zinxhirin e certifikatave të përfshirë në skedar, hash-et e pohimeve (assertions) dhe **lidhjen e fortë** (hard binding) me bajtet e skedarit (zbulon një skedar të modifikuar pas nënshkrimit). Ka edhe një mënyrë krahasimi të dy skedarëve dhe eksporton një raport JSON/Markdown pa përmbajtjen e skedarit.

![screenshot](screenshot.en.png)

**Aplikacioni në internet:** https://chiuta.github.io/apps/Provenienta/

## Si përdoret

1. Tërhiqeni një skedar mbi zonën e hedhjes ose shtypni "Zgjidh skedarin" (ose "Ngarko shembullin", një skedar sintetik i integruar).
2. Lexoni "Statuset e verifikuara" (nënshkrimi, lidhja me skedarin, lëshuesi) dhe "Me një shikim".
3. Hapni vijën kohore, hash-et, certifikatat dhe pemën teknike për detaje.
4. "Krahaso": zgjidhni dy skedarë; dallimet theksohen.
5. Lexoni "Kontrolli i rreptë (lista e kushteve)" (e re në 2.1.0): tetë kushte që aplikacioni mund t'i vlerësojë lokalisht (nënshkrim i vlefshëm, skedari përputhet me lidhjen, të gjitha hash-et e pohimeve përputhen, zinxhiri përfundon te një certifikatë e vetënënshkruar me nënshkrime që verifikohen, lëshuesi në listën **tuaj** të importuar, certifikata e vlefshme sot, algoritmi i certifikatës jo i dobët, pa paralajmërime strukture), secili i shfaqur si i plotësuar / i paplotësuar. Ai shënon edhe, vetëm për informim, nëse ekziston një vulë kohore dhe nëse koha e saj (e pavalidizuar) bie brenda periudhës së vlefshmërisë së certifikatës. **Ky nuk është një verdikt konformiteti C2PA**: ai përmbledh vetëm atë që kontrollon vetë aplikacioni dhe "të gjitha të plotësuara" nuk provon se ajo që shihni ka ndodhur vërtet.
6. Eksportoni raportin (JSON/Markdown); sipas parazgjedhjes ai përfshin emrin e skedarit, por jo vlerat e pohimeve, miniaturat apo përmbajtjen. Raporti tani përmban të njëjtën listë kontrolli (`strictChecklist`).

## Çfarë NUK bën, dhe kufijtë e tij

- **Nuk përfshin asnjë listë besimi (as atë të C2PA-së).** Mund të importoni vetë certifikata (PEM/DER) në seksionin "Lista juaj e besimit" (opsionale); pa to një nënshkrim i vlefshëm shfaqet si "I nënshkruar, por nga një lëshues i panjohur" dhe shënimi "Lëshuesi NUK verifikohet kundrejt listës së besimit C2PA" mbetet. "I besuar" do të thotë vetëm që zinxhiri i certifikatave lidhet kriptografikisht me një certifikatë në listën tuaj; shfuqizimi nuk kontrollohet dhe një certifikatë e vetënënshkruar që importoni bëhet një spirancë (anchor). Lista mbetet vetëm në këtë shfletues.
- Nuk kontrollon shfuqizimin (OCSP/CRL) as nënshkrimin e autoritetit të vulosjes kohore; vula kohore vetëm lexohet dhe shfaqet si e pavalidizuar.
- Mungesa e një manifesti **nuk** do të thotë që imazhi është i rremë ose i vërtetë: metadatat mund të hiqen (pamje ekrani, ndryshim përmasash, ngarkim në platforma).
- Një manifest i vlefshëm ju thotë çfarë ka deklaruar nënshkruesi dhe që të dhënat nuk kanë ndryshuar që nga nënshkrimi; nuk provon se ajo që shihni ka ndodhur vërtet. Sistemet e IA-së mund të nënshkruajnë përmbajtje; nënshkruesi mund të deklarojë çfarëdo (për shembull `digitalSourceType`).
- **Eksperimental, i patestuar në skedarë realë.** Testet përdorin vetëm skedarë C2PA **sintetikë**, **shkruar nga autori** sipas përshkrimit në specifikim (jo mostra zyrtare); nuk është testuar në skedarë të prodhuar nga pajisje ose shërbime reale (shihni "Gjendja e testimit" më poshtë). Mund të ketë dallime nga implementimet e referencës.
- Për ISO BMFF (MP4/MOV/AVIF/HEIC) lidhja e fortë llogaritet vetëm për përjashtimet e nivelit të lartë; skedarët e fragmentuar, skedarët me pemë Merkle ose me përjashtime të ndërthurura shënohen "të pavlerësuar". Një mospërputhje BMFF mund të jetë edhe kufizim i aplikacionit.
- PDF: vetëm një zbulim sipërfaqësor i një sinjalizimi manifesti; nuk analizohet dhe nuk verifikohet. GIF, TIFF, MP3, FLAC etj. nuk mbështeten. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (vetëm shfaqet) dhe kredencialet e verifikueshme nuk vlerësohen.
- Verifikohen bajtet, jo kuptimi i imazhit. Statusi i "nënshkrimit" dhe statusi i "skedarit" janë të pavarur.
- Kufiri i madhësisë: 400 MB (skedari lexohet në memorie).

## Gjendja e testimit (shënim i sinqertë)

- **Bërë:** teste të automatizuara me skedarë sintetikë të gjeneruar nga autori (`tests/synth.mjs`): certifikata testimi të vetënënshkruara, një manifest JUMBF i shkruar me dorë me një nënshkrim real COSE, i futur në JPEG/PNG/WebP/SVG/MP4.
- **Bërë gjithashtu (që nga 2.1.x):** `tests/real-c2pa.test.mjs` e ekzekuton aplikacionin mbi skedarë të nënshkruar me një **mjet real C2PA** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) dhe i krahason verdiktet me ato të vetë c2pa-rs; vetëm JPEG dhe PNG, një zinxhir ES256, pa vulë kohore. Skedarët janë përsëri **sintetikë**: certifikata testimi të gjeneruara lokalisht (shihni `tests/fixtures/README.md`), jo të prodhuara nga asnjë kamerë, shërbim apo lëshues real.
- **JO bërë:** nuk ka test mbi skedarë realë nga mjetet e Adobe-s, një kamerë Leica, një telefon Google Pixel apo ndonjë pajisje ose shërbim tjetër. Asgjë këtu nuk pretendon përputhshmëri me to. Dallime nga implementimet e referencës janë të mundshme.
- **Planifikuar:** ekzekutimi i aplikacionit mbi skedarë të botës reale (nga pajisje dhe shërbime) dhe krahasimi me një mjet reference. Ekziston një koleksion publik skedarësh testimi C2PA në https://c2pa.org/public-testfiles (skedarë të emërtuar sipas furnizuesit të tyre; Creative Commons CC BY-SA sipas faqes; cilët furnizues dhe formate përmban: për t'u verifikuar). Nëse keni skedarë realë të nënshkruar (Adobe, Leica, Pixel...) dhe mund t'i ndani, ose shihni një verdikt që ndryshon nga një mjet reference, ju lutemi hapni një issue.
- **Lista opsionale e besimit:** importi i certifikatave tuaja (PEM/DER, deri në 300, maksimumi 2 MB për skedar) ekziston që nga 2.0.0; nuk është lista zyrtare e besimit C2PA, të cilën aplikacioni nuk e përfshin. Verifikimi kundrejt listës zyrtare: planifikuar, i paimplementuar.

## Privatësia

Funksionon lokalisht dhe nuk dërgon asgjë: CSP me `connect-src 'none'`, pa skripte apo shkronja të jashtme. Në `localStorage` ruhen vetëm gjuha dhe tema (`fff.provenienta.lang`, `fff.provenienta.theme`) dhe, nëse e importoni, lista juaj e besimit (vetëm certifikata publike, çelësi `fff.provenienta.trust`); butoni "Fshi preferencat e ruajtura" i heq të gjitha. Nuk ka të dhëna të tjera përdoruesi, prandaj nuk ka as eksport/import `.fff.json`. CSP është ajo standarde e katalogut, pa përshtatje (`img-src blob:` përdoret për miniaturat në manifest).

## Formatet e mbështetura

JPEG (segmente APP11 `JP`, të ribashkuara nga fragmentet), PNG (`caBX`), WebP dhe RIFF të tjerë (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (kutia `uuid` C2PA ose `c2pa`), SVG (`c2pa:manifest`, base64), manifest i veçantë `.c2pa` (JUMBF); PDF vetëm zbulohet.

## Teknike

Një `index.html` i vetëm (HTML, CSS, JS brenda skedarit), pa biblioteka. Shkruar nga autori: një analizues JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), një **dekoder CBOR** (llojet 0–7, tag-e, gjatësi e pacaktuar, çelësa tekst/numër të plotë, kufij thellësie), një analizues **ASN.1/DER dhe X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 nëse shfletuesi e mbështet), verifikimi i zinxhirit midis certifikatave në skedar, `c2pa.hash.data` (intervale të përjashtuara) dhe `c2pa.hash.bmff` (varianti i thjeshtë). Claims v1 dhe v2, pohimet `c2pa.actions`/`.v2` (me theksimin e vlerave IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, miniaturat. Ndërfaqja është në 8 gjuhë.

Testet: `node tests/test.mjs` (Playwright; `tests/synth.mjs` gjeneron çelësa ES256/ES384/ES512/RSA/Ed25519, certifikata X.509 të shkruara me dorë me `node:crypto`, një manifest JUMBF me një nënshkrim real COSE, të futur në JPEG/PNG/WebP/SVG/MP4). Mbulimi: analizimi, nënshkrim i vlefshëm/i pavlefshëm, modifikimi i një bajti të vetëm pikseli, certifikatë e skaduar/ende e pavlefshme, zinxhir i plotë/i prishur/që mungon, manifest që mungon, JUMBF i cunguar, CBOR i keqformuar, 400 prishje të rastësishme (pa përjashtime), krahasimi, eksporti, 8 gjuhë, axe 0, pa tejkalim të gjerësisë në 360 dhe 1280 px, 0 kërkesa rrjeti.

## Palë të treta

Pa kod nga palë të treta.

## Përkthimet

Përkthimet në fr, it, es, pt, hu dhe de janë përkthime makinerike dhe **nuk janë verifikuar nga folës amtare**.

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Historiku

- 1.0.0 — 2026-10-14: botimi i parë.
- 1.0.1 — 2026-10-22: shënim i ri i dukshëm në bllokun e statusit dhe në raportin e eksportuar: një nënshkrim i vlefshëm nuk provon që imazhi është i vërtetë, dhe një nënshkrues i panjohur duket po aq i vlefshëm; objektiva prekjeje prej të paktën 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti në ndërfaqen e përbashkët.
- 1.0.5 — 2026-10-23: mesazh zëvendësues kur JavaScript është i çaktivizuar (noscript).
