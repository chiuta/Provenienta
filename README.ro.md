# Proveniență (Provenienta)

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

<!-- p0-notice -->
> **Limite:** Experimental. O semnătură validă arată cine a semnat și că fișierul nu a fost modificat ulterior; nu dovedește că imaginea este autentică. Aplicația nu include lista oficială de încredere C2PA (poți importa manual certificate), deci un rezultat tipic este „semnat, dar de un emitent necunoscut". Revocarea (OCSP/CRL) și semnătura de timestamp nu sunt verificate. Parserele CBOR, ASN.1 și X.509 sunt scrise de noi și au fost testate doar pe fișiere sintetice și pe câteva fișiere de test c2pa-rs, nu pe fișiere reale. Nu lua decizii juridice sau editoriale pe baza ei fără un al doilea instrument (de ex. c2patool).

**Versiune:** 2.2.5 · **Ultima actualizare:** 2026-12-13

**Stare:** experimental · **Offline:** complet

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență este un verificator **local și experimental** de manifeste C2PA / Content Credentials. Citește manifestul încorporat într-un fișier (sau un manifest `.c2pa` separat), îl afișează în limbaj simplu (cine a semnat, ce editări a declarat, dacă declară generare cu AI), în cronologie și ca arbore tehnic, apoi verifică în browser, cu Web Crypto, semnătura COSE, lanțul de certificate din fișier, hash-urile afirmațiilor și **legătura dură** cu octeții fișierului (detectează un fișier modificat după semnare). Are și mod de comparare între două fișiere și export de raport JSON/Markdown fără conținutul fișierului.

![captură](screenshot.ro.png)

**Live:** https://chiuta.github.io/apps/Provenienta/

## Cum se folosește

1. Trage un fișier pe zonă sau apasă „Alege fișier” (ori „Încarcă exemplu”, un fișier sintetic încorporat).
2. Citește „Stări verificate” (semnătură, legătura cu fișierul, emitent) și „Pe scurt”.
3. Deschide cronologia, hash-urile, certificatele și arborele tehnic pentru detalii.
4. „Comparare”: alege două fișiere; diferențele sunt evidențiate.
5. Citește „Verificare strictă (listă de condiții)” (nou în 2.1.0): opt condiții pe care aplicația le poate evalua local (semnătură validă, fișierul se potrivește cu legarea, toate hash-urile afirmațiilor se potrivesc, lanțul se încheie la un certificat autosemnat cu semnături care se verifică, emitentul este în lista **ta** importată, certificatul este valabil azi, algoritmul certificatului nu este slab, fără avertismente de structură), fiecare marcată îndeplinită / neîndeplinită. Notează, doar informativ, dacă există un marcaj temporal și dacă momentul lui (nevalidat) cade în perioada de valabilitate a certificatului. **Nu este un verdict de conformitate C2PA**: rezumă doar ce verifică aplicația însăși, iar „toate îndeplinite” nu dovedește că ceea ce vezi s-a petrecut.
6. Exportă raportul (JSON/Markdown); implicit include numele fișierului, nu include valorile afirmațiilor, miniaturile sau conținutul. Raportul conține acum aceeași listă (`strictChecklist`).

## Listă de încredere și axa timpului (v2.0.0)

- „Lista ta de încredere” acceptă fișiere PEM (și pachete cu mai multe certificate) sau DER. Pentru fiecare manifest se arată una dintre: *semnat de un emitent din lista ta*, *semnat, dar de un emitent necunoscut* (inclusiv când nu ai încărcat nicio listă), *lanț rupt* sau *neevaluat* (semnătura nu e validă). Rezultatele deja afișate se reevaluează imediat la orice import sau eliminare.
- Cronologia editărilor declarate este acum o axă: fiecare manifest are dată, semnatar, starea semnăturii și starea de încredere; la comparare apare și rândul „Încredere în emitent”. Raportul JSON/Markdown include starea de încredere și amprentele SHA-256 ale listei (nu certificatele).
- Nu există fișiere reale în teste: tot ce s-a verificat folosește certificate și fișiere C2PA sintetice.

## Ce NU face și limitele

- **Nu include nicio listă de încredere (nici cea C2PA).** Poți importa tu certificate (PEM/DER) în secțiunea „Lista ta de încredere”; fără ele, o semnătură validă apare ca „Semnat, dar de un emitent necunoscut”, iar nota „Emitentul NU este verificat față de lista de încredere C2PA” rămâne. „De încredere” înseamnă doar că lanțul de certificate se leagă criptografic de un certificat din lista ta; revocarea nu se verifică, iar un certificat autosemnat importat de tine devine ancoră. Lista rămâne doar în acest browser.
- Nu verifică revocarea (OCSP/CRL) și nici semnătura autorității de marcare temporală; marcajul temporal este doar citit și afișat ca nevalidat.
- Absența unui manifest **nu** înseamnă că imaginea e falsă sau reală: metadatele se pot elimina (captură de ecran, redimensionare, încărcare pe platforme).
- Un manifest valid spune ce a declarat semnatarul și că datele nu s-au schimbat de la semnare; nu dovedește că ce se vede s-a întâmplat. Sisteme AI pot semna conținut; semnatarul poate declara orice (de exemplu `digitalSourceType`).
- **Experimental, netestat pe fișiere reale.** Testele folosesc exclusiv fișiere C2PA **sintetice, scrise de autor** după descrierea specificației (nu eșantioane oficiale); nu s-a testat pe fișiere produse de aparate sau servicii reale. (vezi „Starea testării” mai jos). Pot exista diferențe față de implementările de referință.
- Pentru ISO BMFF (MP4/MOV/AVIF/HEIC) legătura dură se calculează doar pentru excluderi de nivel superior; fișierele fragmentate, cu Merkle sau cu excluderi imbricate sunt marcate „neevaluat”. O nepotrivire BMFF poate fi și o limită a aplicației.
- PDF: doar detectare superficială a unui indiciu de manifest; nu se parsează și nu se verifică. GIF, TIFF, MP3, FLAC etc. nu sunt acceptate. Nu se evaluează `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (doar afișat), credențiale verificabile.
- Se verifică octeții, nu sensul imaginii. Starea „semnătură” și starea „fișier” sunt independente.
- Limită de dimensiune: 400 MB (fișierul se citește în memorie).

## Starea testării (notă sinceră)

- **Făcut:** teste automate cu fișiere sintetice generate de autor (`tests/synth.mjs`): certificate de test autosemnate, un manifest JUMBF scris de mână cu semnătură COSE reală, inserat în JPEG/PNG/WebP/SVG/MP4.
- **Făcut și (din 2.1.x):** `tests/real-c2pa.test.mjs` rulează aplicația pe fișiere semnate cu o **unealtă C2PA reală** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) și compară verdictele cu cele ale lui c2pa-rs; doar JPEG și PNG, un singur lanț ES256, fără ștampilă de timp. Fișierele rămân **sintetice**: certificate de test generate local (vezi `tests/fixtures/README.md`), nu provin de la aparate, servicii sau emitenți reali.
- **NEFĂCUT:** nicio testare pe fișiere reale produse de instrumente Adobe, de un aparat Leica, de un telefon Google Pixel sau de orice alt aparat ori serviciu. Nu se pretinde compatibilitate cu ele. Pot exista diferențe față de implementările de referință.
- **Planificat:** rularea aplicației pe fișiere din lumea reală (aparate, servicii) și compararea cu un instrument de referință. Există o colecție publică de fișiere de test C2PA la https://c2pa.org/public-testfiles (fișiere denumite după furnizor; licență Creative Commons CC BY-SA, conform paginii; ce furnizori și formate conține: de verificat). Dacă ai fișiere reale semnate (Adobe, Leica, Pixel...) pe care le poți partaja, sau vezi un verdict diferit de cel al unui instrument de referință, deschide un issue.
- **Lista de încredere opțională:** importul propriilor certificate (PEM/DER, până la 300, maximum 2 MB per fișier) există din 2.0.0; nu este lista oficială C2PA, pe care aplicația nu o include. Verificarea față de lista oficială: planificată, neimplementată.

## Confidențialitate

Rulează local, nu trimite nimic: CSP cu `connect-src 'none'`, fără scripturi sau fonturi externe. Se păstrează în `localStorage` limba și tema (`fff.provenienta.lang`, `fff.provenienta.theme`) și, dacă o imporți, lista ta de încredere (doar certificate publice, cheia `fff.provenienta.trust`); butonul „Șterge preferințele salvate” le elimină pe toate. Nu există alte date ale utilizatorului, deci nici export/import `.fff.json`. CSP-ul este cel standard al catalogului, fără adaptări (`img-src blob:` este folosit pentru miniaturile din manifest).

## Formate acceptate

JPEG (segmente APP11 `JP`, reasamblare pe fragmente), PNG (`caBX`), WebP și alte RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (cutia `uuid` C2PA sau `c2pa`), SVG (`c2pa:manifest`, base64), manifest `.c2pa` separat (JUMBF); PDF doar detectat.

## Tehnic

Un singur `index.html` (HTML, CSS, JS inline), fără biblioteci. Scris de autor: parser JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **decodor CBOR** (tipuri 0–7, taguri, lungime nedefinită, chei text/întregi, limite de adâncime), parser **ASN.1/DER și X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 dacă browserul o suportă), verificarea lanțului între certificatele din fișier, `c2pa.hash.data` (intervale excluse) și `c2pa.hash.bmff` (variantă simplă). Revendicări v1 și v2, afirmații `c2pa.actions`/`.v2` (cu evidențierea valorilor IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, miniaturi. Interfața e în 8 limbi.

Teste: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generează cheie ES256/ES384/ES512/RSA/Ed25519, certificate X.509 scrise de mână cu `node:crypto`, manifest JUMBF cu semnătură COSE reală, inserat în JPEG/PNG/WebP/SVG/MP4). Acoperă: parsare, semnătură validă/invalidă, modificarea unui octet de pixel, certificat expirat/nevalabil, lanț complet/rupt/lipsă, manifest lipsit, JUMBF trunchiat, CBOR malformat, 400 de corupții aleatoare (fără excepții), comparare, export, 8 limbi, axe 0, fără depășire la 360 și 1280 px, 0 cereri de rețea.

## Terți

Niciun cod terț.

## Traduceri

Traducerile în fr, it, es, pt, hu și de sunt automate și **neverificate de vorbitori nativi**.

## Licență

Apache-2.0 — vezi fișierul `LICENSE` din rădăcina depozitului.

## Istoric

- 1.0.0 — 2026-10-14: prima versiune.
- 1.0.1 — 2026-10-22: notă vizibilă nouă în blocul de stare și în raportul exportat: o semnătură validă nu dovedește că imaginea e adevărată, iar un semnatar necunoscut arată la fel de valid; ținte tactile de cel puțin 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cu 600.000 de iterații, protecție anti-clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: ținte tactile și text minim în interfața comună.
- 1.0.5 — 2026-10-23: mesaj de rezervă când JavaScript este dezactivat (noscript).
