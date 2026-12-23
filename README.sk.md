# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Naposledy aktualizované:** 2026-11-22

**Stav:** experimentálny · **Offline:** úplný

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență je **lokálny, experimentálny** nástroj na kontrolu manifestov C2PA / Content Credentials. Číta manifest vložený v súbore (alebo samostatný manifest `.c2pa`), zobrazí ho zrozumiteľným jazykom (kto ho podpísal, aké úpravy boli deklarované, či je deklarované generovanie umelou inteligenciou), v časovej osi a ako technický strom, potom v prehliadači pomocou Web Crypto overí podpis COSE, reťazec certifikátov obsiahnutý v súbore, hashe tvrdení (assertions) a **pevnú väzbu** (hard binding) na bajty súboru (zistí súbor zmenený po podpísaní). Má aj režim porovnania dvoch súborov a exportuje správu JSON/Markdown bez obsahu súboru.

![snímka obrazovky](screenshot.en.png)

**Živá aplikácia:** https://chiuta.github.io/apps/Provenienta/

## Ako ju používať

1. Presuňte súbor na oblasť na pustenie alebo stlačte „Vybrať súbor“ (alebo „Načítať príklad“, vstavaný syntetický súbor).
2. Prečítajte si „Overené stavy“ (podpis, väzba na súbor, vydavateľ) a „Na prvý pohľad“.
3. Otvorte časovú os, hashe, certifikáty a technický strom, ak chcete podrobnosti.
4. „Porovnať“: vyberte dva súbory; rozdiely sa zvýraznia.
5. Prečítajte si „Prísnu kontrolu (zoznam podmienok)“ (novinka v 2.1.0): osem podmienok, ktoré aplikácia dokáže vyhodnotiť lokálne (platný podpis, súbor zodpovedá väzbe, všetky hashe tvrdení sa zhodujú, reťazec končí samopodpísaným certifikátom s overiteľnými podpismi, vydavateľ je v **vašom** importovanom zozname, certifikát je dnes platný, algoritmus certifikátu nie je slabý, žiadne upozornenia na štruktúru), pričom každá je zobrazená ako splnená / nesplnená. Len pre informáciu tiež uvádza, či existuje časová pečiatka a či jej (neoverený) čas spadá do obdobia platnosti certifikátu. **Nejde o verdikt zhody s C2PA**: len zhŕňa to, čo si aplikácia sama kontroluje, a „všetko splnené“ nedokazuje, že to, čo vidíte, sa skutočne stalo.
6. Exportujte správu (JSON/Markdown); štandardne obsahuje názov súboru, ale nie hodnoty tvrdení, miniatúry ani obsah. Správa teraz obsahuje ten istý kontrolný zoznam (`strictChecklist`).

## Čo NErobí, a jej limity

- **Neobsahuje žiadny zoznam dôveryhodných subjektov (ani ten od C2PA).** Certifikáty si môžete importovať sami (PEM/DER) v sekcii „Váš zoznam dôveryhodných“ (voliteľné); bez nich sa platný podpis zobrazí ako „Podpísané, ale neznámym vydavateľom“ a zostane poznámka „Vydavateľ NIE JE overený voči zoznamu dôveryhodných subjektov C2PA“. „Dôveryhodný“ znamená iba to, že reťazec certifikátov sa kryptograficky napája na certifikát vo vašom zozname; zrušenie platnosti sa nekontroluje a samopodpísaný certifikát, ktorý importujete, sa stáva kotvou. Zoznam zostáva len v tomto prehliadači.
- Nekontroluje zrušenie platnosti (OCSP/CRL) ani podpis autority časových pečiatok; časová pečiatka sa iba číta a zobrazuje ako neoverená.
- Neprítomnosť manifestu **neznamená**, že obrázok je falošný alebo pravý: metadáta sa dajú odstrániť (snímka obrazovky, zmena veľkosti, nahratie na platformy).
- Platný manifest vám povie, čo podpisovateľ deklaroval a že sa údaje od podpísania nezmenili; nedokazuje, že to, čo vidíte, sa skutočne stalo. Systémy umelej inteligencie môžu obsah podpísať; podpisovateľ môže deklarovať čokoľvek (napríklad `digitalSourceType`).
- **Experimentálne, netestované na reálnych súboroch.** Testy používajú iba **syntetické** súbory C2PA, **napísané autorom** podľa popisu v špecifikácii (nie oficiálne vzorky); netestovalo sa na súboroch vytvorených reálnymi zariadeniami alebo službami (pozri „Stav testovania“ nižšie). Môžu existovať rozdiely oproti referenčným implementáciám.
- Pri ISO BMFF (MP4/MOV/AVIF/HEIC) sa pevná väzba počíta iba pre vylúčenia najvyššej úrovne; fragmentované súbory, súbory s Merkleho stromami alebo s vnorenými vylúčeniami sú označené ako „nevyhodnotené“. Nezhoda pri BMFF môže byť aj obmedzením aplikácie.
- PDF: iba povrchové zistenie náznaku manifestu; neanalyzuje sa ani neoveruje. GIF, TIFF, MP3, FLAC atď. nie sú podporované. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (iba zobrazené) a overiteľné poverenia (verifiable credentials) sa nevyhodnocujú.
- Overujú sa bajty, nie význam obrázka. Stav „podpis“ a stav „súbor“ sú nezávislé.
- Limit veľkosti: 400 MB (súbor sa číta do pamäte).

## Stav testovania (úprimná poznámka)

- **Hotovo:** automatizované testy so syntetickými súbormi vygenerovanými autorom (`tests/synth.mjs`): samopodpísané testovacie certifikáty, ručne napísaný manifest JUMBF so skutočným podpisom COSE, vložený do JPEG/PNG/WebP/SVG/MP4.
- **Tiež hotovo (od 2.1.x):** `tests/real-c2pa.test.mjs` spúšťa aplikáciu na súboroch podpísaných **skutočným nástrojom C2PA** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) a porovnáva verdikty s verdiktmi samotného c2pa-rs; iba JPEG a PNG, jeden reťazec ES256, bez časovej pečiatky. Súbory sú stále **syntetické**: testovacie certifikáty vygenerované lokálne (pozri `tests/fixtures/README.md`), nie vytvorené žiadnym fotoaparátom, službou ani skutočným vydavateľom.
- **NIE JE hotovo:** žiadny test na reálnych súboroch z nástrojov Adobe, fotoaparátu Leica, telefónu Google Pixel ani iného zariadenia či služby. Nič tu netvrdí kompatibilitu s nimi. Rozdiely oproti referenčným implementáciám sú možné.
- **Plánované:** spustiť aplikáciu na reálnych súboroch (zo zariadení a služieb) a porovnať s referenčným nástrojom. Verejná zbierka testovacích súborov C2PA existuje na https://c2pa.org/public-testfiles (súbory pomenované podľa dodávateľa; podľa stránky Creative Commons CC BY-SA; ktorých dodávateľov a formáty obsahuje: treba overiť). Ak máte reálne podpísané súbory (Adobe, Leica, Pixel...) a môžete ich poskytnúť, alebo vidíte verdikt odlišný od referenčného nástroja, otvorte prosím issue.
- **Voliteľný zoznam dôveryhodných:** import vlastných certifikátov (PEM/DER, do 300, max. 2 MB na súbor) existuje od 2.0.0; nejde o oficiálny zoznam dôveryhodných subjektov C2PA, ktorý aplikácia nezahŕňa. Overenie voči oficiálnemu zoznamu: plánované, neimplementované.

## Súkromie

Beží lokálne a nič neodosiela: CSP s `connect-src 'none'`, žiadne externé skripty ani písma. V `localStorage` sa uchovávajú iba jazyk a vzhľad (`fff.provenienta.lang`, `fff.provenienta.theme`) a, ak ho importujete, váš zoznam dôveryhodných (iba verejné certifikáty, kľúč `fff.provenienta.trust`); tlačidlo „Odstrániť uložené predvoľby“ ich odstráni všetky. Neexistujú žiadne iné údaje používateľa, preto ani export/import `.fff.json`. CSP je štandardná z katalógu, bez úprav (`img-src blob:` sa používa pre miniatúry v manifeste).

## Podporované formáty

JPEG (segmenty APP11 `JP`, zložené z fragmentov), PNG (`caBX`), WebP a iné RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (box `uuid` C2PA alebo `c2pa`), SVG (`c2pa:manifest`, base64), samostatný manifest `.c2pa` (JUMBF); PDF iba zistené.

## Technické

Jediný `index.html` (vložený HTML, CSS, JS), bez knižníc. Napísané autorom: parser JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **dekodér CBOR** (typy 0–7, tagy, neurčená dĺžka, textové/celočíselné kľúče, limity hĺbky), parser **ASN.1/DER a X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519, ak ho prehliadač podporuje), overenie reťazca medzi certifikátmi v súbore, `c2pa.hash.data` (vylúčené rozsahy) a `c2pa.hash.bmff` (jednoduchý variant). Claims v1 a v2, tvrdenia `c2pa.actions`/`.v2` (so zvýraznením hodnôt IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, miniatúry. Rozhranie je v 8 jazykoch.

Testy: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generuje kľúče ES256/ES384/ES512/RSA/Ed25519, certifikáty X.509 ručne napísané pomocou `node:crypto`, manifest JUMBF so skutočným podpisom COSE, vložený do JPEG/PNG/WebP/SVG/MP4). Pokrytie: analýza, platný/neplatný podpis, zmena jediného bajtu pixela, expirovaný/ešte neplatný certifikát, úplný/porušený/chýbajúci reťazec, chýbajúci manifest, skrátený JUMBF, poškodený CBOR, 400 náhodných poškodení (bez výnimiek), porovnanie, export, 8 jazykov, axe 0, žiadne pretečenie pri 360 a 1280 px, 0 sieťových požiadaviek.

## Tretie strany

Žiadny kód tretích strán.

## Preklady

Preklady do fr, it, es, pt, hu a de sú strojové preklady a **neboli overené rodenými hovorcami**.

## Licencia

MIT — pozri súbor `LICENSE` v koreni repozitára.

## História

- 1.0.0 — 2026-10-14: prvé vydanie.
- 1.0.1 — 2026-10-22: nová výrazná poznámka v bloku stavu a v exportovanej správe: platný podpis nedokazuje, že obrázok je pravdivý, a neznámy podpisovateľ vyzerá rovnako platne; dotykové ciele s veľkosťou aspoň 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu v spoločnom rozhraní.
- 1.0.5 — 2026-10-23: záložná správa pri vypnutom JavaScripte (noscript).
