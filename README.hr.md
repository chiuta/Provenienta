# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** eksperimentalno · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență je **lokalni, eksperimentalni** alat za provjeru C2PA manifesta / Content Credentials. Čita manifest ugrađen u datoteku (ili zasebni manifest `.c2pa`), prikazuje ga jednostavnim jezikom (tko ga je potpisao, koje su izmjene prijavljene, je li prijavljeno generiranje umjetnom inteligencijom), na vremenskoj crti i kao tehničko stablo, a zatim u pregledniku, pomoću Web Cryptoa, provjerava COSE potpis, lanac certifikata sadržan u datoteci, hasheve tvrdnji (assertions) i **čvrstu vezu** (hard binding) s bajtovima datoteke (otkriva datoteku izmijenjenu nakon potpisivanja). Ima i način usporedbe dviju datoteka te izvozi izvješće JSON/Markdown bez sadržaja datoteke.

![snimka zaslona](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Provenienta/

## Kako se koristi

1. Povucite datoteku na područje za ispuštanje ili pritisnite „Odaberi datoteku“ (ili „Učitaj primjer“, ugrađenu sintetičku datoteku).
2. Pročitajte „Provjerena stanja“ (potpis, veza s datotekom, izdavatelj) i „Ukratko“.
3. Otvorite vremensku crtu, hasheve, certifikate i tehničko stablo za pojedinosti.
4. „Usporedi“: odaberite dvije datoteke; razlike se ističu.
5. Pročitajte „Strogu provjeru (popis uvjeta)“ (novo u 2.1.0): osam uvjeta koje aplikacija može lokalno procijeniti (valjan potpis, datoteka odgovara vezi, svi hashevi tvrdnji se podudaraju, lanac završava samopotpisanim certifikatom s provjerljivim potpisima, izdavatelj je na **vašem** uvezenom popisu, certifikat je danas valjan, algoritam certifikata nije slab, nema upozorenja o strukturi), a svaki je prikazan kao ispunjen / neispunjen. Samo informativno bilježi i postoji li vremenski žig te pada li njegovo (neovjereno) vrijeme unutar razdoblja valjanosti certifikata. **Ovo nije presuda o sukladnosti s C2PA**: samo sažima ono što aplikacija sama provjerava, a „sve ispunjeno“ ne dokazuje da se ono što vidite doista dogodilo.
6. Izvezite izvješće (JSON/Markdown); prema zadanim postavkama uključuje naziv datoteke, ali ne i vrijednosti tvrdnji, sličice ni sadržaj. Izvješće sada sadrži isti kontrolni popis (`strictChecklist`).

## Što NE radi i njegova ograničenja

- **Ne uključuje nikakav popis pouzdanih izdavatelja (ni onaj od C2PA).** Certifikate možete sami uvesti (PEM/DER) u odjeljku „Vaš popis pouzdanih“ (neobavezno); bez njih se valjan potpis prikazuje kao „Potpisano, ali nepoznatim izdavateljem“ i ostaje napomena „Izdavatelj NIJE provjeren prema popisu pouzdanih C2PA“. „Pouzdan“ znači samo da se lanac certifikata kriptografski povezuje s certifikatom s vašeg popisa; opoziv se ne provjerava, a samopotpisani certifikat koji uvezete postaje sidro. Popis ostaje samo u ovom pregledniku.
- Ne provjerava opoziv (OCSP/CRL) niti potpis tijela za vremenske žigove; vremenski žig se samo čita i prikazuje kao neovjeren.
- Odsutnost manifesta **ne** znači da je slika lažna ili autentična: metapodaci se mogu ukloniti (snimka zaslona, promjena veličine, prijenos na platforme).
- Valjan manifest govori što je potpisnik prijavio i da se podaci od potpisivanja nisu promijenili; ne dokazuje da se ono što vidite doista dogodilo. Sustavi umjetne inteligencije mogu potpisivati sadržaj; potpisnik može prijaviti bilo što (na primjer `digitalSourceType`).
- **Eksperimentalno, nije testirano na stvarnim datotekama.** Testovi koriste samo **sintetičke** C2PA datoteke, **koje je napisao autor** prema opisu u specifikaciji (nisu službeni uzorci); nije testirano na datotekama koje proizvode stvarni uređaji ili usluge (vidi „Stanje testiranja“ u nastavku). Mogu postojati razlike u odnosu na referentne implementacije.
- Za ISO BMFF (MP4/MOV/AVIF/HEIC) čvrsta se veza računa samo za isključenja najviše razine; fragmentirane datoteke, datoteke s Merkleovim stablima ili s ugniježđenim isključenjima označavaju se kao „neocijenjeno“. Nepodudaranje kod BMFF-a može biti i ograničenje aplikacije.
- PDF: samo površno otkrivanje naznake manifesta; ne parsira se niti provjerava. GIF, TIFF, MP3, FLAC itd. nisu podržani. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (samo se prikazuje) i provjerljive vjerodajnice (verifiable credentials) ne procjenjuju se.
- Provjeravaju se bajtovi, a ne značenje slike. Stanje „potpis“ i stanje „datoteka“ neovisni su.
- Ograničenje veličine: 400 MB (datoteka se čita u memoriju).

## Stanje testiranja (iskrena napomena)

- **Učinjeno:** automatizirani testovi sa sintetičkim datotekama koje je generirao autor (`tests/synth.mjs`): samopotpisani testni certifikati, ručno napisan JUMBF manifest sa stvarnim COSE potpisom, umetnut u JPEG/PNG/WebP/SVG/MP4.
- **Također učinjeno (od 2.1.x):** `tests/real-c2pa.test.mjs` pokreće aplikaciju na datotekama potpisanima **stvarnim C2PA alatom** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) i uspoređuje presude s presudama samog c2pa-rs-a; samo JPEG i PNG, jedan lanac ES256, bez vremenskog žiga. Datoteke su i dalje **sintetičke**: testni certifikati generirani lokalno (vidi `tests/fixtures/README.md`), a ne proizvedeni kamerom, uslugom ili stvarnim izdavateljem.
- **NIJE učinjeno:** nema testa na stvarnim datotekama iz Adobeovih alata, Leica kamere, telefona Google Pixel ili bilo kojeg drugog uređaja ili usluge. Ništa ovdje ne tvrdi kompatibilnost s njima. Razlike u odnosu na referentne implementacije su moguće.
- **Planirano:** pokrenuti aplikaciju na stvarnim datotekama (s uređaja i usluga) i usporediti s referentnim alatom. Javna zbirka C2PA testnih datoteka postoji na https://c2pa.org/public-testfiles (datoteke nazvane prema dobavljaču; Creative Commons CC BY-SA prema stranici; koje dobavljače i formate sadrži: treba provjeriti). Ako imate stvarne potpisane datoteke (Adobe, Leica, Pixel...) i možete ih podijeliti, ili vidite presudu koja se razlikuje od referentnog alata, otvorite issue.
- **Neobavezni popis pouzdanih:** uvoz vlastitih certifikata (PEM/DER, do 300, najviše 2 MB po datoteci) postoji od 2.0.0; to nije službeni popis pouzdanih C2PA, koji aplikacija ne uključuje. Provjera prema službenom popisu: planirano, nije implementirano.

## Privatnost

Radi lokalno i ništa ne šalje: CSP s `connect-src 'none'`, bez vanjskih skripti ili fontova. U `localStorage` pohranjuju se samo jezik i tema (`fff.provenienta.lang`, `fff.provenienta.theme`) i, ako ga uvezete, vaš popis pouzdanih (samo javni certifikati, ključ `fff.provenienta.trust`); gumb „Izbriši spremljene postavke“ uklanja sve to. Nema drugih korisničkih podataka, stoga ni izvoza/uvoza `.fff.json`. CSP je standardni iz kataloga, bez prilagodbi (`img-src blob:` koristi se za sličice u manifestu).

## Podržani formati

JPEG (segmenti APP11 `JP`, sastavljeni iz fragmenata), PNG (`caBX`), WebP i drugi RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (kutija `uuid` C2PA ili `c2pa`), SVG (`c2pa:manifest`, base64), zasebni manifest `.c2pa` (JUMBF); PDF samo otkriven.

## Tehnički podaci

Jedan `index.html` (ugrađeni HTML, CSS, JS), bez biblioteka. Napisao autor: JUMBF parser (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **CBOR dekoder** (tipovi 0–7, oznake, neodređena duljina, tekstualni/cjelobrojni ključevi, ograničenja dubine), parser **ASN.1/DER i X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 ako ga preglednik podržava), provjera lanca između certifikata u datoteci, `c2pa.hash.data` (isključeni rasponi) i `c2pa.hash.bmff` (jednostavna varijanta). Claims v1 i v2, tvrdnje `c2pa.actions`/`.v2` (s isticanjem IPTC vrijednosti `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, sličice. Sučelje je na 8 jezika.

Testovi: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generira ključeve ES256/ES384/ES512/RSA/Ed25519, X.509 certifikate ručno napisane pomoću `node:crypto`, JUMBF manifest sa stvarnim COSE potpisom, umetnut u JPEG/PNG/WebP/SVG/MP4). Pokrivenost: parsiranje, valjan/nevaljan potpis, izmjena jednog bajta piksela, istekao/još nevaljan certifikat, potpun/prekinut/nedostajući lanac, nedostajući manifest, skraćen JUMBF, neispravan CBOR, 400 nasumičnih oštećenja (bez iznimaka), usporedba, izvoz, 8 jezika, axe 0, bez preljeva pri 360 i 1280 px, 0 mrežnih zahtjeva.

## Treće strane

Nema koda trećih strana.

## Prijevodi

Prijevodi na fr, it, es, pt, hu i de strojni su prijevodi i **nisu ih provjerili izvorni govornici**.

## Licenca

MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 1.0.0 — 2026-10-14: prvo izdanje.
- 1.0.1 — 2026-10-22: nova istaknuta napomena u bloku statusa i u izvezenom izvješću: valjan potpis ne dokazuje da je slika istinita, a nepoznati potpisnik izgleda jednako valjano; dodirne mete od najmanje 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: dodirne mete i minimalna veličina teksta u zajedničkom sučelju.
- 1.0.5 — 2026-10-23: zamjenska poruka kada je JavaScript isključen (noscript).
