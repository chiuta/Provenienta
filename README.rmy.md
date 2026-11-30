# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Ultimo aktualizarimos:** 2026-11-22

**Statuso:** eksperimentalo · **Offline:** kompleto

Čhiba e interfaceske: **rumunikani, angliyakani, frankitika, italyakani, spaniyakani, portugalikani (PT), nemcikani, ungrikani**

Proveniență si jekh **lokalo, eksperimentalo** kontrolisaripen le manifestongo C2PA / Content Credentials. Del-peske duma le manifestoske kaj si ando fajlo (vaj jekh alaq manifesto `.c2pa`), sikavel les ando saralo lav (ko le podpisisaja, save editisarimata si phenade, te si phendo kaj kerdino AI), ando kronologiya thaj sar technikano kašt, pale kontrolil ando browser, le Web Crypto-sa, e COSE podpisi, o lanco le certifikatengo kaj si ando fajlo, le hash-a le assertion-engo thaj o **hard binding** le bajturenca le fajloski (arakhel o fajlo kaj ruslo palal o podpisisaripen). Si les ek mod te sikaves duj fajlurja thaj eksportil jekh raporto JSON/Markdown bi o kotor le fajloski.

![screenshot](screenshot.en.png)

**Aplikacia live:** https://chiuta.github.io/apps/Provenienta/

## Sar te xasnaldžares

1. Ladžar jekh fajlo upro than le ladžarimaske vaj mek "Alos fajlo" (vaj "Ladžar o misal", jekh sintetikano fajlo kaj si ando aplikacia).
2. Genav "Kontrolime statusurja" (podpisi, binding le fajlosa, emitenti) thaj "Dikhimos jekhe dikhiboske".
3. Putar e kronologiya, le hash-a, le certifikatura thaj o technikano kašt vaš detalji.
4. "Paruvipen": alos duj fajlurja; le diferentsi si sikade.
5. Genav "Strikto kontrola (lista le kondicienghi)" (nevo ando 2.1.0): oxto kondicie save e aplikacia šaj kontrolil lokalo (valido podpisi, o fajlo si sar o binding, sa le hash-a le assertion-engo si jekhe, o lanco agorisarel pe jekh pesko-podpisime certifikato le kontrolime podpisurenca, o emitenti si ando **ćiro** importime lista, o certifikato si valido avdive, o algoritmo le certifikatosko naj slabo, naj ikhlipe vaš e struktura), sakone si sikado sar pherdo / napherdo. Phenel ajsi, numa vaš informacia, te si jekh timestamp thaj te leskoro (nekontrolime) ćaso peravel andre ando ćaso kana si valido o certifikato. **Kava naj verdikto vaš e C2PA konformitate**: lel numa o kotor so e aplikacia korkori kontrolil, thaj "sa pherdo" na sikavel kaj so dikhes khanduno ćaćipnaste ulo.
6. Eksportil o raporto (JSON/Markdown); sar si lo ustaripnaste, si les o nav le fajloskoro, ali na le assertion-engi valore, le miniaturi vaj o kotor. O raporto akana si les e isi lista le kondicienghi (`strictChecklist`).

## So NA kerel, thaj leske limiturja

- **Naj les khanči lista le patjaimaski (na ni e C2PA).** Šaj korkori importis certifikatura (PEM/DER) ando kotor "Ćiri lista le patjaimaski" (opcionalo); bi lende jekh valido podpisi sikavel pe sar "Podpisime, ali katar jekh na prindžardo emitenti" thaj e nota "O emitenti NA si kontrolime pala e C2PA lista le patjaimaski" ačhel. "Patjavdo" sikavel numa kaj o lanco le certifikatengo si phandlo kriptografikanes jekhe certifikatosa ande ćiri lista; e revokacia na kontrolil pe, thaj jekh pesko-podpisime certifikato kaj importis ulavel ankora. E lista ačhel numa ande kava browser.
- Na kontrolil e revokacia (OCSP/CRL) ni o podpisi le autoritetosko le timestamp-oskoro; o timestamp si numa genado thaj sikado sar nekontrolime.
- O naj le manifestoskoro **na** sikavel kaj o chitro si falšo vaj ćaćo: o metadata šaj ikalen pe (screenshot, ćhinipen, uladžaripen pe platformi).
- Jekh valido manifesto phenel so o podpisitori phendia thaj kaj o data na rujle palal o podpisisaripen; na dokazil kaj so dikhes ćaćipnaste ulo. E AI sistemi šaj podpisin kontenti; o podpisitori šaj phenel sa so kamel (sar misal `digitalSourceType`).
- **Eksperimentalo, na testime pe ćaće fajlurja.** O testurja xasnaldžaren numa **sintetikane** C2PA fajlurja, **ćhindine le autoresa** pala o dešikaripen ando specifikacia (na oficialo misalurja); na si testime pe fajlurja kerde katar ćaće aparaturi vaj servisurja (dikh "Statuso le testengo" tele). Šaj si diferentsi katar e referentsa implementacie.
- Vaš ISO BMFF (MP4/MOV/AVIF/HEIC) o hard binding kalkulil pe numa vaš e exkluzie le dumutne nivelosko; le fajlurja fragmentime, le Merkle kašturenca vaj le exkluzienca ande avrende si phende "nevalutime". Jekh na-jekhipen ando BMFF šaj te si ni limita le aplikaciaki.
- PDF: numa jekh uzutno arakhipen le manifestoskere ikhlipnaste; na analizil pe ni kontrolil pe. GIF, TIFF, MP3, FLAC thaj aver na si sprijinime. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (numa sikado) thaj verifikabila credentials na valutil pe.
- Kontrolil pe le bajtura, na o inšes le chitroskoro. O statuso "podpisi" thaj o statuso "fajlo" si nezavisna.
- Limita le baripnaske: 400 MB (o fajlo genel pe ando memoria).

## Statuso le testengo (ćaćutni nota)

- **Kerdo:** automatikane testurja sintetikane fajlurjenca kerde le autoresa (`tests/synth.mjs`): pesko-podpisime testo certifikatura, jekh manifesto JUMBF ćhindo vasteça jekhe ćaće COSE podpisosa, čhudo ando JPEG/PNG/WebP/SVG/MP4.
- **Vi kerdo (katar 2.1.x):** `tests/real-c2pa.test.mjs` čalavel e aplikacia pe fajlurja podpisime **ćaće C2PA instrumentosa** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) thaj paruvel le verdiktura le verdiktenca le c2pa-rs korkoro; numa JPEG thaj PNG, jekh ES256 lanco, bi timestamp. O fajlurja ankora si **sintetikane**: testo certifikatura kerde lokalo (dikh `tests/fixtures/README.md`), na kerde katar khanči kamera, servisi vaj ćaćo emitenti.
- **NA kerdo:** khanči test pe ćaće fajlurja katar e Adobe instrumentura, jekh Leica kamera, jekh Google Pixel telefono vaj aver aparato vaj servisi. Kathe na phenel pe kompatibilitate lenca. Šaj si diferentsi katar e referentsa implementacie.
- **Planuime:** te čalavel e aplikacia pe fajlurja katar o ćaći lumia (katar aparaturi thaj servisurja) thaj te paruvel le jekh referentso instrumentosa. Si jekh publiko kolekcia le C2PA testo fajlurjengi pe https://c2pa.org/public-testfiles (fajlurja le nauenca le furnizoritorengere; Creative Commons CC BY-SA pala e pagina; save furnizoritora thaj formaturja si ande late: te kontrolisarel pe). Te si tut ćaće podpisime fajlurja (Adobe, Leica, Pixel...) thaj šaj ažutines len, vaj dikhes jekh verdikto kaj si alo avrisarde jekhe referentso instrumentosa, rodav te putares jekh issue.
- **Opcionalo lista le patjaimaski:** o importo le ćire certifikaturengo (PEM/DER, ji ko 300, max 2 MB pe fajlo) si katar 2.0.0; na si e oficialo C2PA lista le patjaimaski, kaj e aplikacia na ladžarel la. Kontrola pala e oficialo lista: planuimo, na kerdo.

## Privatnost

Xasnaldžarel pe lokalo thaj khanči na bičhalel: CSP `connect-src 'none'`-sa, bi avrutne skripturja vaj fontura. Ande `localStorage` ačhen numa e čhib thaj e tema (`fff.provenienta.lang`, `fff.provenienta.theme`) thaj, te importis, ćiri lista le patjaimaski (numa publika certifikatura, čabo `fff.provenienta.trust`); o buton "Šusar le ikhardine opcie" ikalel len sa. Naj aver data le xasnaldžarnaskere, kodolese naj ni eksport/import `.fff.json`. E CSP si e standardno le katalogosko, bi adaptacie (`img-src blob:` xasnaldžarel pe vaš le miniaturi andar o manifesto).

## Sprijinime formaturja

JPEG (APP11 `JP` segmentura, ikhrade palpale katar fragmenturja), PNG (`caBX`), WebP thaj aver RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (`uuid` C2PA box vaj `c2pa`), SVG (`c2pa:manifest`, base64), alaq manifesto `.c2pa` (JUMBF); PDF numa arakhlo.

## Technikano

Jekh `index.html` (inline HTML, CSS, JS), bi bibliotekenge. Ćhindo le autoresa: jekh JUMBF parseri (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), jekh **CBOR dekoderi** (tipurja 0–7, tagurja, nedefinime lungimos, tekstualo/intregi čabi, limiti le dubnimaske), jekh **ASN.1/DER thaj X.509** parseri, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 te o browser sprijinil les), kontrola le lancosko maškar le certifikatura ando fajlo, `c2pa.hash.data` (exkluzime intervalurja) thaj `c2pa.hash.bmff` (sasto variyanto). Claims v1 thaj v2, assertion-a `c2pa.actions`/`.v2` (le sikaviposa le IPTC `digitalSourceType` valorenge), `c2pa.ingredient`, `stds.exif`, miniaturi. O interface si ande 8 čhiba.

Testurja: `node tests/test.mjs` (Playwright; `tests/synth.mjs` kerel ES256/ES384/ES512/RSA/Ed25519 čabi, X.509 certifikatura ćhinde vasteça le `node:crypto`-sa, jekh JUMBF manifesto jekhe ćaće COSE podpisosa, čhudo ando JPEG/PNG/WebP/SVG/MP4). Acoperiripen: parsing, valido/nevalido podpisi, ruslipen jekhe pixel bajtoskoro, certifikato naresto/na valido ankora, kompleto/phagado/naj lanco, naj manifesto, JUMBF ćhindo, CBOR phagado, 400 bi-kamle phagipena (bi eksepcie), paruvipen, eksport, 8 čhiba, axe 0, bi overflow pe 360 thaj 1280 px, 0 rrjetake rodimata.

## Trećo

Naj kod katar trećo.

## Prevodurja

O prevodurja ande fr, it, es, pt, hu thaj de si mašinake thaj **na si kontrolime le manušenca kaj duman kodole čhibenca**.

## Licenca

MIT — dikh o fajlo `LICENSE` ando koren le repozitoriosko.

## Istoria

- 1.0.0 — 2026-10-14: angluno publikaripen.
- 1.0.1 — 2026-10-22: nevi bari nota ando blok le statusosko thaj ando eksportime raporto: jekh valido podpisi na dokazil kaj o chitro si ćaćo, thaj jekh na prindžardo podpisitori dikhel pe sar valido; atingeriske kotora ji ko 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteraciensa, aramipen anglal clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: atingeriske kotora thaj minimalo baripen le tekstosko ando jekhetano interface.
- 1.0.5 — 2026-10-23: mesaj-palpale kana o JavaScript si bandime (noscript).
