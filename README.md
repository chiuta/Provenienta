# Proveniență (Provenienta)

**English** · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

<!-- p0-notice -->
> **Limits:** Experimental. A valid signature shows who signed and that the file was not changed afterwards; it does not prove that the image is authentic. The app does not include the official C2PA trust list (you can import certificates manually), so a typical result is "signed, but by an unknown issuer". Revocation (OCSP/CRL) and timestamp signatures are not checked. The CBOR, ASN.1 and X.509 parsers are our own and were tested only on synthetic files and a few c2pa-rs test files, not on real-world files. Do not base legal or editorial decisions on it without a second tool (e.g. c2patool).

**Version:** 2.2.5 · **Last updated:** 2026-12-13

**Status:** experimental · **Offline:** complete

Interface languages: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Proveniență is a **local, experimental** checker for C2PA manifests / Content Credentials. It reads the manifest embedded in a file (or a separate `.c2pa` manifest), presents it in plain language (who signed it, which edits were declared, whether AI generation is declared), in a timeline and as a technical tree, then verifies in the browser, using Web Crypto, the COSE signature, the certificate chain contained in the file, the assertion hashes and the **hard binding** to the file's bytes (it detects a file modified after signing). It also has a two-file comparison mode and exports a JSON/Markdown report without the file's content.

![screenshot](screenshot.en.png)

**Live app:** https://chiuta.github.io/apps/Provenienta/

## How to use

1. Drag a file onto the drop area or press "Choose file" (or "Load example", a built-in synthetic file).
2. Read "Verified statuses" (signature, binding to the file, issuer) and "At a glance".
3. Open the timeline, the hashes, the certificates and the technical tree for details.
4. "Compare": choose two files; the differences are highlighted.
5. Read "Strict check (list of conditions)" (new in 2.1.0): eight conditions the app can evaluate locally (valid signature, file matches the binding, all assertion hashes match, chain ends at a self-signed certificate with verifying signatures, issuer in **your** imported list, certificate valid today, certificate algorithm not weak, no structure warnings), each shown as met / not met. It also notes, for information only, whether a timestamp exists and whether its (unvalidated) time falls inside the certificate validity period. **This is not a C2PA conformance verdict**: it only summarises what the app itself checks, and "all met" does not prove that what you see happened.
6. Export the report (JSON/Markdown); by default it includes the file name, but not the assertion values, thumbnails or content. The report now contains the same checklist (`strictChecklist`).

## What it does NOT do, and its limits

- **It does not include any trust list (not the C2PA one either).** You can import certificates yourself (PEM/DER) in the "Your trust list" section (optional); without them a valid signature appears as "Signed, but by an unknown issuer" and the note "The issuer is NOT verified against the C2PA trust list" stays. "Trusted" only means that the certificate chain links cryptographically to a certificate in your list; revocation is not checked, and a self-signed certificate that you import becomes an anchor. The list stays in this browser only.
- It does not check revocation (OCSP/CRL) nor the signature of the timestamping authority; the timestamp is only read and displayed as unvalidated.
- The absence of a manifest does **not** mean the image is fake or genuine: metadata can be stripped (screenshot, resizing, uploading to platforms).
- A valid manifest tells you what the signer declared and that the data has not changed since signing; it does not prove that what you see actually happened. AI systems can sign content; the signer can declare anything (for example `digitalSourceType`).
- **Experimental, not tested on real files.** The tests use only **synthetic** C2PA files, **written by the author** after the description in the specification (not official samples); it was not tested on files produced by real devices or services (see "Testing status" below). There may be differences from the reference implementations.
- For ISO BMFF (MP4/MOV/AVIF/HEIC) the hard binding is computed only for top-level exclusions; fragmented files, files with Merkle trees or with nested exclusions are marked "not evaluated". A BMFF mismatch may also be a limitation of the app.
- PDF: only a superficial detection of a manifest hint; it is not parsed or verified. GIF, TIFF, MP3, FLAC etc. are not supported. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (only displayed) and verifiable credentials are not evaluated.
- The bytes are verified, not the meaning of the image. The "signature" status and the "file" status are independent.
- Size limit: 400 MB (the file is read into memory).

## Testing status (honest note)

- **Done:** automated tests with synthetic files generated by the author (`tests/synth.mjs`): self-signed test certificates, a hand-written JUMBF manifest with a real COSE signature, inserted into JPEG/PNG/WebP/SVG/MP4.
- **Also done (since 2.1.x):** `tests/real-c2pa.test.mjs` runs the app on files signed with a **real C2PA tool** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) and compares the verdicts with c2pa-rs's own; JPEG and PNG only, one ES256 chain, no timestamp. The files are still **synthetic**: test certificates generated locally (see `tests/fixtures/README.md`), not produced by any camera, service or real issuer.
- **NOT done:** no test on real files from Adobe tools, a Leica camera, a Google Pixel phone or any other device or service. Nothing here claims compatibility with them. Differences from the reference implementations are possible.
- **Planned:** run the app on real-world files (from devices and services) and compare with a reference tool. A public collection of C2PA test files exists at https://c2pa.org/public-testfiles (files named after their supplier; Creative Commons CC BY-SA according to the page; which suppliers and formats it contains: to be verified). If you have real signed files (Adobe, Leica, Pixel...) and can share them, or you see a verdict that differs from a reference tool, please open an issue.
- **Optional trust list:** the import of your own certificates (PEM/DER, up to 300, max 2 MB per file) exists since 2.0.0; it is not the official C2PA trust list, which the app does not bundle. Verification against the official list: planned, not implemented.

## Privacy

It runs locally and sends nothing: CSP with `connect-src 'none'`, no external scripts or fonts. Only the language and theme (`fff.provenienta.lang`, `fff.provenienta.theme`) and, if you import one, your trust list (public certificates only, key `fff.provenienta.trust`) are kept in `localStorage`; the "Delete saved preferences" button removes all of them. There is no other user data, hence no `.fff.json` export/import either. The CSP is the catalogue's standard one, without adaptations (`img-src blob:` is used for the thumbnails in the manifest).

## Supported formats

JPEG (APP11 `JP` segments, reassembled from fragments), PNG (`caBX`), WebP and other RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (`uuid` C2PA box or `c2pa`), SVG (`c2pa:manifest`, base64), separate `.c2pa` manifest (JUMBF); PDF only detected.

## Technical

A single `index.html` (inline HTML, CSS, JS), no libraries. Written by the author: a JUMBF parser (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), a **CBOR decoder** (types 0–7, tags, indefinite length, text/integer keys, depth limits), an **ASN.1/DER and X.509** parser, COSE_Sign1 (ES256/384/512, PS256/384/512, Ed25519 if the browser supports it), chain verification between the certificates in the file, `c2pa.hash.data` (excluded ranges) and `c2pa.hash.bmff` (simple variant). Claims v1 and v2, `c2pa.actions`/`.v2` assertions (with highlighting of the IPTC `digitalSourceType` values), `c2pa.ingredient`, `stds.exif`, thumbnails. The interface is in 8 languages.

Tests: `node tests/test.mjs` (Playwright; `tests/synth.mjs` generates ES256/ES384/ES512/RSA/Ed25519 keys, X.509 certificates hand-written with `node:crypto`, a JUMBF manifest with a real COSE signature, inserted into JPEG/PNG/WebP/SVG/MP4). Coverage: parsing, valid/invalid signature, modification of a single pixel byte, expired/not-yet-valid certificate, complete/broken/missing chain, missing manifest, truncated JUMBF, malformed CBOR, 400 random corruptions (no exceptions), comparison, export, 8 languages, axe 0, no overflow at 360 and 1280 px, 0 network requests.

## Third parties

No third-party code.

## Translations

The translations into fr, it, es, pt, hu and de are machine translations and **have not been verified by native speakers**.

## License

Apache-2.0 — see the `LICENSE` file at the repository root.

## History

- 1.0.0 — 2026-10-14: first release.
- 1.0.1 — 2026-10-22: new prominent note in the status block and in the exported report: a valid signature does not prove the image is true, and an unknown signer looks just as valid; touch targets of at least 24 px.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 with 600,000 iterations, anti-clickjacking protection.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: touch targets and minimum text size in the shared interface.
- 1.0.5 — 2026-10-23: fallback message when JavaScript is disabled (noscript).
