# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** experimentální · **Offline:** úplný

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență je **lokální, experimentální** nástroj pro kontrolu manifestů C2PA / Content Credentials. Čte manifest vložený do souboru (nebo samostatný manifest `.c2pa`), zobrazí jej srozumitelným jazykem (kdo jej podepsal, jaké úpravy byly deklarovány, zda je deklarováno generování umělou inteligencí), na časové ose a jako technický strom, poté v prohlížeči pomocí Web Crypto ověří podpis COSE, řetězec certifikátů obsažený v souboru, hashe tvrzení (assertions) a **pevnou vazbu** (hard binding) na bajty souboru (zjistí soubor změněný po podpisu). Má také režim porovnání dvou souborů a exportuje zprávu JSON/Markdown bez obsahu souboru.

![snímek obrazovky](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Provenienta/

## Jak ji používat

1. Přetáhněte soubor do oblasti pro upuštění nebo stiskněte „Vybrat soubor“ (nebo „Načíst příklad“, vestavěný syntetický soubor).
2. Přečtěte si „Ověřené stavy“ (podpis, vazba na soubor, vydavatel) a „Na první pohled“.
3. Otevřete časovou osu, hashe, certifikáty a technický strom pro podrobnosti.
4. „Porovnat“: vyberte dva soubory; rozdíly se zvýrazní.
5. Přečtěte si „Přísnou kontrolu (seznam podmínek)“ (novinka ve verzi 2.1.0): osm podmínek, které aplikace dokáže vyhodnotit lokálně (platný podpis, soubor odpovídá vazbě, všechny hashe tvrzení souhlasí, řetězec končí samopodepsaným certifikátem s ověřitelnými podpisy, vydavatel je v **vašem** importovaném seznamu, certifikát je dnes platný, algoritmus certifikátu není slabý, žádná upozornění na strukturu), každá je zobrazena jako splněná / nesplněná. Pouze pro informaci také uvádí, zda existuje časové razítko a zda jeho (neověřený) čas spadá do doby platnosti certifikátu. **Nejde o verdikt shody s C2PA**: pouze shrnuje to, co si aplikace sama kontroluje, a „vše splněno“ nedokazuje, že se to, co vidíte, skutečně stalo.
6. Exportujte zprávu (JSON/Markdown); ve výchozím nastavení obsahuje název souboru, ale ne hodnoty tvrzení, náhledy ani obsah. Zpráva nyní obsahuje stejný kontrolní seznam (`strictChecklist`).

## Co NEDĚLÁ, a její omezení

- **Neobsahuje žádný seznam důvěryhodných subjektů (ani ten od C2PA).** Certifikáty si můžete importovat sami (PEM/DER) v sekci „Váš seznam důvěryhodných“ (volitelné); bez nich se platný podpis zobrazí jako „Podepsáno, ale neznámým vydavatelem“ a zůstane poznámka „Vydavatel NENÍ ověřen vůči seznamu důvěryhodných C2PA“. „Důvěryhodný“ znamená pouze to, že se řetězec certifikátů kryptograficky napojuje na certifikát ve vašem seznamu; odvolání se nekontroluje a samopodepsaný certifikát, který importujete, se stává kotvou. Seznam zůstává pouze v tomto prohlížeči.
- Nekontroluje odvolání (OCSP/CRL) ani podpis autority časových razítek; časové razítko se pouze čte a zobrazuje jako neověřené.
- Nepřítomnost manifestu **neznamená**, že je obrázek falešný nebo pravý: metadata lze odstranit (snímek obrazovky, změna velikosti, nahrání na platformy).
- Platný manifest říká, co podepisující deklaroval a že se data od podpisu nezměnila; nedokazuje, že se to, co vidíte, skutečně stalo. Systémy umělé inteligence mohou obsah podepisovat; podepisující může deklarovat cokoli (například `digitalSourceType`).
- **Experimentální, netestováno na skutečných souborech.** Testy používají pouze **syntetické** soubory C2PA, **napsané autorem** podle popisu ve specifikaci (nikoli oficiální vzorky); netestováno na souborech vytvořených skutečnými zařízeními nebo službami (viz „Stav testování“ níže). Mohou existovat rozdíly oproti referenčním implementacím.
- U ISO BMFF (MP4/MOV/AVIF/HEIC) se pevná vazba počítá pouze pro vyloučení nejvyšší úrovně; fragmentované soubory, soubory s Merkleovými stromy nebo s vnořenými vyloučeními jsou označeny jako „nevyhodnoceno“. Neshoda u BMFF může být také omezením aplikace.
- PDF: pouze povrchová detekce náznaku manifestu; neparsuje se ani neověřuje. GIF, TIFF, MP3, FLAC atd. nejsou podporovány. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (pouze zobrazeno) a ověřitelné doklady (verifiable credentials) se nevyhodnocují.
- Ověřují se bajty, nikoli význam obrázku. Stav „podpis“ a stav „soubor“ jsou nezávislé.
- Limit velikosti: 400 MB (soubor se čte do paměti).

## Stav testování (upřímná poznámka)

- **Hotovo:** automatizované testy se syntetickými soubory vygenerovanými autorem (`tests/synth.mjs`): samopodepsané testovací certifikáty, ručně napsaný manifest JUMBF se skutečným podpisem COSE, vložený do JPEG/PNG/WebP/SVG/MP4.
- **Také hotovo (od 2.1.x):** `tests/real-c2pa.test.mjs` spouští aplikaci na souborech podepsaných **skutečným nástrojem C2PA** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) a porovnává verdikty s verdikty samotného c2pa-rs; pouze JPEG a PNG, jeden řetězec ES256, bez časového razítka. Soubory jsou stále **syntetické**: testovací certifikáty vygenerované lokálně (viz `tests/fixtures/README.md`), nevytvořené žádným fotoaparátem, službou ani skutečným vydavatelem.
- **NENÍ hotovo:** žádný test na skutečných souborech z nástrojů Adobe, fotoaparátu Leica, telefonu Google Pixel ani jiného zařízení či služby. Nic zde netvrdí kompatibilitu s nimi. Rozdíly oproti referenčním implementacím jsou možné.
- **Plánováno:** spustit aplikaci na skutečných souborech (ze zařízení a služeb) a porovnat s referenčním nástrojem. Veřejná sbírka testovacích souborů C2PA existuje na https://c2pa.org/public-testfiles (soubory pojmenované podle dodavatele; podle stránky Creative Commons CC BY-SA; které dodavatele a formáty obsahuje: je třeba ověřit). Pokud máte skutečné podepsané soubory (Adobe, Leica, Pixel...) a můžete je sdílet, nebo vidíte verdikt odlišný od referenčního nástroje, otevřete prosím issue.
- **Volitelný seznam důvěryhodných:** import vlastních certifikátů (PEM/DER, až 300, max. 2 MB na soubor) existuje od 2.0.0; nejde o oficiální seznam důvěryhodných C2PA, který aplikace nezahrnuje. Ověření vůči oficiálnímu seznamu: plánováno, neimplementováno.

## Soukromí

Běží lokálně a nic neodesílá: CSP s `connect-src 'none'`, žádné externí skripty ani písma. V `localStorage` se uchovávají pouze jazyk a motiv (`fff.provenienta.lang`, `fff.provenienta.theme`) a, pokud jej importujete, váš seznam důvěryhodných (pouze veřejné certifikáty, klíč `fff.provenienta.trust`); tlačítko „Smazat uložená nastavení“ je odstraní všechna. Žádná další uživatelská data neexistují, proto ani export/import `.fff.json`. CSP je standardní z katalogu, bez úprav (`img-src blob:` se používá pro náhledy v manifestu).

## Podporované formáty

JPEG (segmenty APP11 `JP`, složené z fragmentů), PNG (`caBX`), WebP a další RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (box `uuid` C2PA nebo `c2pa`), SVG (`c2pa:manifest`, base64), samostatný manifest `.c2pa` (JUMBF); PDF pouze detekováno.

## Technické informace

Jediný `index.html` (vložený HTML, CSS, JS), bez knihoven. Napsal autor: parser JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **dekodér CBOR** (typy 0–7, tagy, neurčená délka, textové/celočíselné klíče, limity hloubky), parser **ASN.1/DER a X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519, pokud jej prohlížeč podporuje), ověření řetězce mezi certifikáty v souboru, `c2pa.hash.data` (vyloučené rozsahy) a `c2pa.hash.bmff` (jednoduchá varianta). Claims v1 a v2, tvrzení `c2pa.actions`/`.v2` (se zvýrazněním hodnot IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, náhledy. Rozhraní je v 8 jazycích.

Testy: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generuje klíče ES256/ES384/ES512/RSA/Ed25519, certifikáty X.509 ručně napsané pomocí `node:crypto`, manifest JUMBF se skutečným podpisem COSE, vložený do JPEG/PNG/WebP/SVG/MP4). Pokrytí: parsování, platný/neplatný podpis, změna jediného bajtu pixelu, prošlý/dosud neplatný certifikát, úplný/přerušený/chybějící řetězec, chybějící manifest, zkrácený JUMBF, poškozený CBOR, 400 náhodných poškození (bez výjimek), porovnání, export, 8 jazyků, axe 0, žádné přetečení při 360 a 1280 px, 0 síťových požadavků.

## Třetí strany

Žádný kód třetích stran.

## Překlady

Překlady do fr, it, es, pt, hu a de jsou strojové překlady a **nebyly ověřeny rodilými mluvčími**.

## Licence

MIT — viz soubor `LICENSE` v kořeni repozitáře.

## Historie

- 1.0.0 — 2026-10-14: první vydání.
- 1.0.1 — 2026-10-22: nová výrazná poznámka v bloku stavu a v exportované zprávě: platný podpis nedokazuje, že je obrázek pravdivý, a neznámý podepisující vypadá stejně platně; dotykové cíle o velikosti alespoň 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: dotykové cíle a minimální velikost textu ve sdíleném rozhraní.
- 1.0.5 — 2026-10-23: záložní zpráva při vypnutém JavaScriptu (noscript).
