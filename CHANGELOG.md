# Jurnal de modificări — Provenienta

## Nepublicat

- Un fișier lăsat în afara zonelor de încărcare nu mai deschide fișierul în browser (cu pierderea rezultatelor); se analizează în slotul A. Test: `tests/window-drop.test.mjs`

## 2.2.5 — 2026-12-13

- **Securitate, lanțul de certificate:** un certificat care nu este autoritate de certificare nu mai poate emite alte certificate. Înainte, oricine avea un certificat obișnuit de semnatar emis de o ancoră din lista de încredere își putea emite singur un certificat cu orice nume, iar aplicația afișa semnătura ca venind de la un emitent de încredere. Acum se verifică `basicConstraints` (cA), `keyUsage` (keyCertSign, dacă există) și `pathLenConstraint`, atât între certificatele din fișier, cât și la ancora din listă; un astfel de lanț apare ca rupt, cu motivul afișat
- o ancoră care este certificat de semnatar (nu CA) rămâne de încredere doar pentru ea însăși
- test nou, fără browser: `tests/chain-ca.test.mjs` (11 verificări)

## 2.2.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.2.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.1.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.3 — 2026-11-08
Doar documentare: «Starea testării» (README EN/RO) menționează acum `tests/real-c2pa.test.mjs` (fișiere semnate cu c2pa-python/c2pa-rs, dar tot sintetice, cu certificate de test); codul nu s-a schimbat.

## 2.1.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.0 — 2026-10-27 (anterior: 2.0.1)
- NOU: secțiunea „Verificare strictă (listă de condiții)” în rezultat și în raportul JSON (`strictChecklist`) / Markdown: 8 condiții evaluate local din rezultatele existente (semnătură, legare la fișier, hash-uri de afirmații, lanț până la certificat autosemnat, emitent în lista importată de utilizator, certificat valabil azi, algoritm nu slab, fără avertismente de structură) + notă informativă despre marcajul temporal (prezent/absent; în/în afara valabilității certificatului; nevalidat, nu intră în verdict). Verdictul spune explicit că NU este conformitate C2PA.
- Nu s-a schimbat nicio verificare existentă și nu s-au adăugat reguli noi despre specificația C2PA (nu am putut verifica textul specificației din sandbox).
- Texte noi în toate cele 8 limbi (17 chei); traducerile fr/it/es/pt/hu/de sunt automate, neverificate de vorbitori nativi.
- Teste noi: `tests/strict.test.mjs` (fișiere sintetice: fără listă, cu rădăcină importată, fișier modificat, certificat expirat, raport JSON, fără manifest, engleză). `tests/test.mjs` 27/29 și `tests/trust.mjs` 10/11: singurele eșecuri sunt de mediu (axe-core și fff-kit lipsesc din sandbox).
- Tot nefăcut: testare pe fișiere reale Adobe/Leica/Google Pixel (nu există fișiere în sandbox) și verificarea față de lista oficială C2PA (aplicația nu o include).

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)
Doar texte/documentare; codul de verificare nu s-a schimbat.
- README (EN, RO): secțiune nouă „Starea testării”: ce s-a testat (doar fișiere sintetice scrise de autor), ce NU s-a testat (nicio verificare pe fișiere reale Adobe, Leica, Google Pixel sau alte aparate/servicii; nu se pretinde compatibilitate), ce este planificat (testare pe fișiere reale; colecția publică de la c2pa.org/public-testfiles indicată ca sursă posibilă, conținut de verificat).
- README EN adus la zi: importul opțional al listei proprii de încredere (existent din 2.0.0 în aplicație) era documentat doar în RO; confidențialitatea menționează acum și cheia `fff.provenienta.trust` din `localStorage`.
- „Stare: experimental” și „Offline: complet” în toate cele 8 README.
- Neimplementat: verificarea față de lista oficială C2PA (aplicația nu o include; planificat).
