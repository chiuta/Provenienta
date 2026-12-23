# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** eksperymentalny · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență to **lokalne, eksperymentalne** narzędzie do sprawdzania manifestów C2PA / Content Credentials. Odczytuje manifest osadzony w pliku (lub osobny manifest `.c2pa`), przedstawia go prostym językiem (kto go podpisał, jakie edycje zadeklarowano, czy zadeklarowano generowanie przez sztuczną inteligencję), na osi czasu i jako drzewo techniczne, a następnie w przeglądarce, za pomocą Web Crypto, weryfikuje podpis COSE, łańcuch certyfikatów zawarty w pliku, skróty (hashe) asercji (assertions) oraz **silne powiązanie** (hard binding) z bajtami pliku (wykrywa plik zmieniony po podpisaniu). Ma także tryb porównania dwóch plików i eksportuje raport JSON/Markdown bez zawartości pliku.

![zrzut ekranu](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Provenienta/

## Jak używać

1. Przeciągnij plik na obszar upuszczania lub naciśnij „Wybierz plik” (albo „Wczytaj przykład”, wbudowany plik syntetyczny).
2. Przeczytaj „Zweryfikowane stany” (podpis, powiązanie z plikiem, wystawca) oraz „W skrócie”.
3. Otwórz oś czasu, hashe, certyfikaty i drzewo techniczne, aby poznać szczegóły.
4. „Porównaj”: wybierz dwa pliki; różnice są podświetlone.
5. Przeczytaj „Ścisłą kontrolę (lista warunków)” (nowość w 2.1.0): osiem warunków, które aplikacja potrafi ocenić lokalnie (prawidłowy podpis, plik zgadza się z powiązaniem, wszystkie hashe asercji się zgadzają, łańcuch kończy się certyfikatem z podpisem własnym o weryfikowalnych podpisach, wystawca znajduje się na **Twojej** zaimportowanej liście, certyfikat jest dziś ważny, algorytm certyfikatu nie jest słaby, brak ostrzeżeń o strukturze), każdy pokazany jako spełniony / niespełniony. Wyłącznie informacyjnie odnotowuje też, czy istnieje znacznik czasu i czy jego (niezwalidowany) czas mieści się w okresie ważności certyfikatu. **To nie jest werdykt zgodności z C2PA**: podsumowuje jedynie to, co sama aplikacja sprawdza, a „wszystko spełnione” nie dowodzi, że to, co widzisz, naprawdę się wydarzyło.
6. Wyeksportuj raport (JSON/Markdown); domyślnie zawiera nazwę pliku, ale nie wartości asercji, miniatur ani zawartości. Raport zawiera teraz tę samą listę kontrolną (`strictChecklist`).

## Czego NIE robi i jakie ma ograniczenia

- **Nie zawiera żadnej listy zaufanych (także tej od C2PA).** Certyfikaty możesz zaimportować samodzielnie (PEM/DER) w sekcji „Twoja lista zaufanych” (opcjonalnie); bez nich prawidłowy podpis jest pokazywany jako „Podpisane, ale przez nieznanego wystawcę”, a uwaga „Wystawca NIE jest zweryfikowany względem listy zaufanych C2PA” pozostaje. „Zaufany” oznacza tylko, że łańcuch certyfikatów łączy się kryptograficznie z certyfikatem z Twojej listy; unieważnienie nie jest sprawdzane, a certyfikat z podpisem własnym, który zaimportujesz, staje się kotwicą. Lista pozostaje tylko w tej przeglądarce.
- Nie sprawdza unieważnienia (OCSP/CRL) ani podpisu urzędu znakowania czasem; znacznik czasu jest tylko odczytywany i wyświetlany jako niezwalidowany.
- Brak manifestu **nie** oznacza, że obraz jest fałszywy lub prawdziwy: metadane można usunąć (zrzut ekranu, zmiana rozmiaru, przesłanie na platformy).
- Prawidłowy manifest mówi, co zadeklarował podpisujący i że dane nie zmieniły się od podpisania; nie dowodzi, że to, co widzisz, naprawdę się wydarzyło. Systemy sztucznej inteligencji mogą podpisywać treści; podpisujący może zadeklarować cokolwiek (na przykład `digitalSourceType`).
- **Eksperymentalne, nieprzetestowane na prawdziwych plikach.** Testy używają wyłącznie **syntetycznych** plików C2PA, **napisanych przez autora** według opisu w specyfikacji (nie oficjalnych próbek); nie testowano na plikach tworzonych przez prawdziwe urządzenia lub usługi (zob. „Stan testów” poniżej). Mogą występować różnice względem implementacji referencyjnych.
- Dla ISO BMFF (MP4/MOV/AVIF/HEIC) silne powiązanie jest obliczane tylko dla wyłączeń najwyższego poziomu; pliki fragmentowane, pliki z drzewami Merkle'a lub z zagnieżdżonymi wyłączeniami są oznaczane jako „nieocenione”. Niezgodność w BMFF może być także ograniczeniem aplikacji.
- PDF: tylko powierzchowne wykrywanie wskazówki manifestu; nie jest analizowany ani weryfikowany. GIF, TIFF, MP3, FLAC itd. nie są obsługiwane. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (tylko wyświetlane) i weryfikowalne poświadczenia (verifiable credentials) nie są oceniane.
- Weryfikowane są bajty, a nie znaczenie obrazu. Stan „podpis” i stan „plik” są niezależne.
- Limit rozmiaru: 400 MB (plik jest wczytywany do pamięci).

## Stan testów (szczera uwaga)

- **Zrobione:** zautomatyzowane testy z plikami syntetycznymi wygenerowanymi przez autora (`tests/synth.mjs`): testowe certyfikaty z podpisem własnym, ręcznie napisany manifest JUMBF z prawdziwym podpisem COSE, wstawiony do JPEG/PNG/WebP/SVG/MP4.
- **Zrobione także (od 2.1.x):** `tests/real-c2pa.test.mjs` uruchamia aplikację na plikach podpisanych **prawdziwym narzędziem C2PA** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) i porównuje werdykty z werdyktami samego c2pa-rs; tylko JPEG i PNG, jeden łańcuch ES256, bez znacznika czasu. Pliki nadal są **syntetyczne**: certyfikaty testowe wygenerowane lokalnie (zob. `tests/fixtures/README.md`), nieprodukowane przez żaden aparat, usługę ani prawdziwego wystawcę.
- **NIE zrobione:** brak testu na prawdziwych plikach z narzędzi Adobe, aparatu Leica, telefonu Google Pixel ani żadnego innego urządzenia czy usługi. Nic tu nie twierdzi zgodności z nimi. Różnice względem implementacji referencyjnych są możliwe.
- **Planowane:** uruchomić aplikację na prawdziwych plikach (z urządzeń i usług) i porównać z narzędziem referencyjnym. Publiczna kolekcja plików testowych C2PA istnieje pod adresem https://c2pa.org/public-testfiles (pliki nazwane od dostawcy; Creative Commons CC BY-SA według strony; jakich dostawców i formaty zawiera: do sprawdzenia). Jeśli masz prawdziwe podpisane pliki (Adobe, Leica, Pixel...) i możesz je udostępnić, albo widzisz werdykt różniący się od narzędzia referencyjnego, otwórz issue.
- **Opcjonalna lista zaufanych:** import własnych certyfikatów (PEM/DER, do 300, maks. 2 MB na plik) istnieje od 2.0.0; nie jest to oficjalna lista zaufanych C2PA, której aplikacja nie dołącza. Weryfikacja względem oficjalnej listy: planowana, niezaimplementowana.

## Prywatność

Działa lokalnie i niczego nie wysyła: CSP z `connect-src 'none'`, brak zewnętrznych skryptów i czcionek. W `localStorage` przechowywane są tylko język i motyw (`fff.provenienta.lang`, `fff.provenienta.theme`) oraz, jeśli go zaimportujesz, Twoja lista zaufanych (tylko certyfikaty publiczne, klucz `fff.provenienta.trust`); przycisk „Usuń zapisane preferencje” usuwa je wszystkie. Nie ma innych danych użytkownika, stąd także brak eksportu/importu `.fff.json`. CSP jest standardowa z katalogu, bez dostosowań (`img-src blob:` służy do miniatur w manifeście).

## Obsługiwane formaty

JPEG (segmenty APP11 `JP`, złożone z fragmentów), PNG (`caBX`), WebP i inne RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (box `uuid` C2PA lub `c2pa`), SVG (`c2pa:manifest`, base64), osobny manifest `.c2pa` (JUMBF); PDF tylko wykrywany.

## Informacje techniczne

Pojedynczy `index.html` (osadzone HTML, CSS, JS), bez bibliotek. Napisane przez autora: parser JUMBF (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **dekoder CBOR** (typy 0–7, tagi, długość nieokreślona, klucze tekstowe/całkowitoliczbowe, limity głębokości), parser **ASN.1/DER i X.509**, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519, jeśli przeglądarka go obsługuje), weryfikacja łańcucha między certyfikatami w pliku, `c2pa.hash.data` (wykluczone zakresy) oraz `c2pa.hash.bmff` (wariant prosty). Claims v1 i v2, asercje `c2pa.actions`/`.v2` (z wyróżnianiem wartości IPTC `digitalSourceType`), `c2pa.ingredient`, `stds.exif`, miniatury. Interfejs jest w 8 językach.

Testy: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generuje klucze ES256/ES384/ES512/RSA/Ed25519, certyfikaty X.509 napisane ręcznie za pomocą `node:crypto`, manifest JUMBF z prawdziwym podpisem COSE, wstawiony do JPEG/PNG/WebP/SVG/MP4). Pokrycie: parsowanie, prawidłowy/nieprawidłowy podpis, zmiana pojedynczego bajtu piksela, certyfikat wygasły/jeszcze nieważny, łańcuch kompletny/zerwany/brakujący, brak manifestu, obcięty JUMBF, uszkodzony CBOR, 400 losowych uszkodzeń (bez wyjątków), porównanie, eksport, 8 języków, axe 0, brak przepełnienia przy 360 i 1280 px, 0 żądań sieciowych.

## Strony trzecie

Brak kodu stron trzecich.

## Tłumaczenia

Tłumaczenia na fr, it, es, pt, hu i de są tłumaczeniami maszynowymi i **nie zostały zweryfikowane przez rodzimych użytkowników języka**.

## Licencja

MIT — zob. plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 1.0.0 — 2026-10-14: pierwsze wydanie.
- 1.0.1 — 2026-10-22: nowa wyraźna uwaga w bloku statusu i w wyeksportowanym raporcie: prawidłowy podpis nie dowodzi, że obraz jest prawdziwy, a nieznany podpisujący wygląda równie prawidłowo; cele dotykowe o rozmiarze co najmniej 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu we wspólnym interfejsie.
- 1.0.5 — 2026-10-23: komunikat zastępczy przy wyłączonym JavaScripcie (noscript).
