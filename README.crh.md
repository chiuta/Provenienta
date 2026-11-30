# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** tecribe · **Oflayn:** tam

Interfeys tilleri: **rumence, inglizce, fransuzca, italyanca, ispanca, portugalca (PT), almanca, macarca**

Proveniență — C2PA manifestlerini / Content Credentials'ni teşkerüv içün **yerli, tecribe** bir teşkergiçtir. Dosyağa kömülgen manifestni (yaki ayrı `.c2pa` manifestni) oquy, onı añlaşıqlı til ile (kim imzalağan, qaysı tüzetmeler beyan etilgen, yapay zekâ ile yaratuv beyan etilgenmi) bir vaqıt çizgisi ve teknik bir ağaç kibi körsete, soñra brauzerde Web Crypto ile COSE imzasını, dosyada olğan sertifikat zincirini, iddia (assertion) hashlerini ve dosyanıñ baytlarına **qattı bağlavnı** (hard binding) tasdıqlay (imzalanğanından soñ deñiştirilgen dosyanı kösterir). Ayrıca eki dosyanı mıqayese etüv rejimi bar ve dosyanıñ mündericesi olmadan JSON/Markdown raportnı çıqara.

![ekran suret](screenshot.en.png)

**Canlı ilova:** https://chiuta.github.io/apps/Provenienta/

## Nasıl qullanılır

1. Dosyanı taşlav sahasına sürükleñiz yaki "Dosya saylañ"nı (yaki ilovağa kömülgen sintetik dosya olğan "Misalni yükle"ni) basıñız.
2. "Tasdıqlanğan vaziyetler"ni (imza, dosyağa bağlav, bergen) ve "Bir bakışta"nı oquñız.
3. Tafsilât içün vaqıt çizgisini, hashlerni, sertifikatlarnı ve teknik ağaçnı açıñız.
4. "Mıqayese et": eki dosya saylañ; farqlar işaretlene.
5. "Qattı teşkerüv (şart cedveli)"ni oquñız (2.1.0'de yañı): ilovanıñ yerli olaraq añlap olğan sekiz şart (yaraqlı imza, dosya bağlavğa uyğun, bütün iddia hashleri uyğun, zincir imzaları tasdıqlanğan öz-özüne imzalanğan sertifikatta tamamlana, bergen **siziñ** ithal etkeniñiz cedvelde, sertifikat bugün yaraqlı, sertifikat algoritması zayıf degil, yapı añdırmaları yoq); er biri yerine keldi / yerine kelmedi olaraq köstere. Ayrıca, faqat malümat içün, vaqıt damğası bar olğanını ve onıñ (tasdıqlanmağan) vaqtı sertifikatnıñ yaraqlılıq devri içinde olğanını añdıra. **Bu C2PA uyğunlıq hükmü degil**: ilovanıñ ozü teşkergenini toplay, ve "er şey yerine keldi" körgeniñiz şeyniñ aqiqatan oldığını isbat etmey.
6. Raportnı çıqarıñız (JSON/Markdown); kendiliginden dosya adını ihtiva ete, amma iddia añlamlarını, kiçik suretlerni yaki mündericeni degil. Raport endi aynı kontrol cedvelini (`strictChecklist`) ihtiva ete.

## Neni ETMEY ve onıñ sıñırları

- **Hiç bir ışanç cedveli ihtiva etmey (C2PA cedveli de).** "Siziñ ışanç cedveliñiz" bölümünde sertifikatlarnı (PEM/DER) kendiñiz ithal ete bilesiñiz (ihtiyariy); olarsız yaraqlı imza "İmzalanğan, amma namälüm bergen tarafından" olaraq körüne ve "Bergen C2PA ışanç cedveline qarşı tasdıqlanMAĞAN" notası qala. "Işançlı" faqat sertifikat zinciriniñ kriptografik olaraq cedvelińizdeki sertifikatqa bağlanğanını añlata; keri çağırıv teşkerilmey, ve siz ithal etken öz-özüne imzalanğan sertifikat bir tayanç ola. Cedvel faqat bu brauzerde qala.
- Keri çağırıvnı (OCSP/CRL) ne de vaqıt damğası idaresiniñ imzasını teşkermey; vaqıt damğası faqat oqula ve tasdıqlanmağan olaraq köstere.
- Manifestniñ yoqluğı suretniñ saxta yaki aqiqiy olğanını **añlatmay**: üst malümat silinip ola (ekran suret, ölçüsini deñiştirüv, platformalarğa yüklev).
- Yaraqlı manifest imzalağan kişiniñ neni beyan etkenini ve malümatnıñ imzadan berli deñişmegenini aytır; körgeniñiz şeyniñ aqiqatan oldığını isbat etmey. Yapay zekâ sistemleri mündericeni imzalay bile; imzalağan er şeyni beyan ete bile (meselâ `digitalSourceType`).
- **Tecribe, aqiqiy dosyalarda sınanmağan.** Testler faqat **sintetik** C2PA dosyalarını qullana; olar şartnamedeki tasvirge köre **müellif tarafından yazılğan** (resmiy nümuneler degil); aqiqiy cihazlar yaki hızmetler yaratqan dosyalarda sınanmağan (aşağıdaki "Test vaziyeti"ne baqıñız). Esas tatbiqlerden farqlar ola bilir.
- ISO BMFF (MP4/MOV/AVIF/HEIC) içün qattı bağlav faqat üst seviye istisnalar içün esaplana; parçalanğan dosyalar, Merkle ağaçlı yaki iç-içe istisnalı dosyalar "bahalanmadı" olaraq işaretlene. BMFF uyğunsızlığı ilovanıñ sıñırı da ola bilir.
- PDF: manifest işaretiniñ faqat yüzeysel kösterilüvi; ayrıştırılmay ve tasdıqlanmay. GIF, TIFF, MP3, FLAC ve ob. desteklenmey. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (faqat köstere) ve tasdıqlanabilir ışanç vesiqaları (verifiable credentials) bahalanmay.
- Baytlar tasdıqlana, suretniñ manası degil. "İmza" vaziyeti ve "dosya" vaziyeti biri-birinden bağımsızdır.
- Ölçü sıñırı: 400 MB (dosya hafızağa oqula).

## Test vaziyeti (dürüst not)

- **Yapıldı:** müellif tarafından yaratılğan sintetik dosyalarnen avtomatik testler (`tests/synth.mjs`): öz-özüne imzalanğan test sertifikatları, aqiqiy COSE imzalı qol ile yazılğan bir JUMBF manifesti, JPEG/PNG/WebP/SVG/MP4 içine kirsetilgen.
- **Ayrıca yapıldı (2.1.x'ten berli):** `tests/real-c2pa.test.mjs` ilovanı **aqiqiy bir C2PA aracı ile** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) imzalanğan dosyalarda çalıştıra ve hükümlerni c2pa-rs'niñ öz hükümlerinen mıqayese ete; faqat JPEG ve PNG, bir ES256 zinciri, vaqıt damğası yoq. Dosyalar yine de **sintetiktir**: yerli yaratılğan test sertifikatları (baqıñız `tests/fixtures/README.md`), hiç bir kamera, hızmet yaki aqiqiy bergen tarafından yaratılmağan.
- **YAPILMADI:** Adobe araçlarından, Leica kamerasından, Google Pixel telefonından yaki ber başqa cihaz ya hızmetten aqiqiy dosyalarda test yoq. Bu yerde olarnen uyğunlıq iddia etilmey. Esas tatbiqlerden farqlar ola bilir.
- **Planlaştırılğan:** ilovanı aqiqiy dünya dosyalarında (cihazlardan ve hızmetlerden) çalıştırmaq ve esas bir araçnen mıqayese etmek. https://c2pa.org/public-testfiles adresinde C2PA test dosyalarınıñ ammeviy bir kolleksiyası bar (dosyalar yetiştirgenleriniñ adını taşıy; saifege köre Creative Commons CC BY-SA; qaysı yetiştirgenlerni ve formatlarnı ihtiva etkeni: tasdıqlanır). Aqiqiy imzalanğan dosyalarıñız (Adobe, Leica, Pixel...) bar ise ve bölüşe bilseñiz, yaki esas bir araçtan farqlı bir hüküm körseñiz, lütfen issue açıñız.
- **İhtiyariy ışanç cedveli:** öz sertifikatlarıñıznı ithal etüv (PEM/DER, 300'ge qadar, er dosya içün azamiy 2 MB) 2.0.0'den berli bar; bu resmiy C2PA ışanç cedveli degil, ilova onı özüne qoşmay. Resmiy cedvelge qarşı tasdıqlav: planlaştırılğan, yapılmağan.

## Mahremiylik

Yerli çalışa ve hiç bir şey yibermey: `connect-src 'none'` ile CSP, haricî skriptler yaki şriftler yoq. `localStorage`'de faqat til ve tema (`fff.provenienta.lang`, `fff.provenienta.theme`) ve, ithal etseñiz, ışanç cedveliñiz (faqat ammeviy sertifikatlar, açqıç `fff.provenienta.trust`) saqlana; "Saqlanğan tercihlerni sil" tuğmesi olarnıñ er birini kete. Başqa qullanıcı malümatı yoq, onıñ içün `.fff.json` çıqarıv/ithal da yoq. CSP — kataloğnıñ adaptatsiyasız standart olğanıdır (`img-src blob:` manifestteki kiçik suretler içün qullanıla).

## Desteklenüvçi formatlar

JPEG (parçalardan qayta yığılğan APP11 `JP` segmentleri), PNG (`caBX`), WebP ve diger RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (`uuid` C2PA qutusı yaki `c2pa`), SVG (`c2pa:manifest`, base64), ayrı `.c2pa` manifest (JUMBF); PDF faqat kösterile.

## Teknik

Bir `index.html` (satır içi HTML, CSS, JS), kitaplıqsız. Müellif tarafından yazılğan: JUMBF ayrıştırıcı (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), **CBOR çözücisi** (0–7 türleri, etiketler, belgisiz uzunlıq, metin/tam san açqıçları, derinlik sıñırları), **ASN.1/DER ve X.509** ayrıştırıcı, COSE_Sign1 (ES256/384/512, PS256/384/512, brauzer desteklese Ed25519), dosyadaki sertifikatlar arasında zincir tasdıqı, `c2pa.hash.data` (istisna etilgen aralıqlar) ve `c2pa.hash.bmff` (basit variant). Claims v1 ve v2, `c2pa.actions`/`.v2` iddiaları (IPTC `digitalSourceType` añlamlarınıñ işaretlenüvi ile), `c2pa.ingredient`, `stds.exif`, kiçik suretler. Interfeys 8 tilde.

Testler: `node tests/test.mjs` (Playwright; `tests/synth.mjs` ES256/ES384/ES512/RSA/Ed25519 açqıçlarını, `node:crypto` ile qol ile yazılğan X.509 sertifikatlarını, aqiqiy COSE imzalı JUMBF manifestni yarata ve JPEG/PNG/WebP/SVG/MP4 içine kirsete). Qaplav: ayrıştırma, yaraqlı/yaraqsız imza, bir piksel baytınıñ deñişüvi, müddeti bitken/daa yaraqlı olmağan sertifikat, tam/bozuq/yoq zincir, yoq manifest, kesilgen JUMBF, bozuq CBOR, 400 tesadüfiy bozulma (istisnasız), mıqayese, çıqarıv, 8 til, axe 0, 360 ve 1280 px'te taşmasız, 0 ağ soruvı.

## Üçünci taraflar

Üçünci taraf kodu yoq.

## Tercimeler

fr, it, es, pt, hu ve de tercimeleri maşina tercimeleridir ve **ana tilini bilgenler tarafından tasdıqlanmağan**.

## Lisenziya

MIT — deposıñ kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 1.0.0 — 2026-10-14: ilk neşir.
- 1.0.1 — 2026-10-22: vaziyet blokında ve çıqarılğan raportta yañı añlaşıqlı not: yaraqlı imza suretniñ aqiqiy olğanını isbat etmey ve namälüm imzalağan da aynı derecede yaraqlı körüne; eñ az 24 px temas maqsatları.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: 600 000 tekrarlı PBKDF2, clickjacking qorçalavı.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: ortaq interfeyste temas maqsatları ve eñ kiçik metin ölçüsi.
- 1.0.5 — 2026-10-23: JavaScript ayırılğanda yedek mesaj (noscript).
