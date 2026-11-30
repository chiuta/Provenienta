# Proveniență (Provenienta)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** deneysel · **Çevrimdışı:** tam

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Proveniență, C2PA manifestolarını / Content Credentials'ı denetleyen **yerel, deneysel** bir denetleyicidir. Bir dosyaya gömülü manifestoyu (veya ayrı bir `.c2pa` manifestosunu) okur, sade bir dille (kimin imzaladığı, hangi düzenlemelerin beyan edildiği, yapay zekâ üretiminin beyan edilip edilmediği), bir zaman çizelgesi ve teknik bir ağaç olarak sunar; ardından tarayıcıda Web Crypto kullanarak COSE imzasını, dosyada bulunan sertifika zincirini, iddia (assertion) karmalarını ve dosyanın baytlarına **sıkı bağlamayı** (hard binding) doğrular (imzalandıktan sonra değiştirilmiş bir dosyayı saptar). Ayrıca iki dosya karşılaştırma moduna sahiptir ve dosyanın içeriği olmadan bir JSON/Markdown raporu dışa aktarır.

![ekran görüntüsü](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Provenienta/

## Nasıl kullanılır

1. Bir dosyayı bırakma alanına sürükleyin veya "Dosya seç"e (ya da yerleşik bir sentetik dosya olan "Örneği yükle"ye) basın.
2. "Doğrulanan durumlar"ı (imza, dosyaya bağlama, düzenleyen) ve "Bir bakışta"yı okuyun.
3. Ayrıntılar için zaman çizelgesini, karmaları, sertifikaları ve teknik ağacı açın.
4. "Karşılaştır": iki dosya seçin; farklar vurgulanır.
5. "Sıkı denetim (koşul listesi)"ni okuyun (2.1.0'da yeni): uygulamanın yerel olarak değerlendirebildiği sekiz koşul (geçerli imza, dosya bağlamayla eşleşiyor, tüm iddia karmaları eşleşiyor, zincir imzaları doğrulanan kendinden imzalı bir sertifikayla bitiyor, düzenleyen **sizin** içe aktardığınız listede, sertifika bugün geçerli, sertifika algoritması zayıf değil, yapı uyarısı yok); her biri karşılandı / karşılanmadı olarak gösterilir. Ayrıca yalnızca bilgi olarak, bir zaman damgasının bulunup bulunmadığını ve (doğrulanmamış) zamanının sertifikanın geçerlilik süresi içine düşüp düşmediğini belirtir. **Bu bir C2PA uyumluluk hükmü değildir**: yalnızca uygulamanın kendisinin denetlediklerini özetler ve "hepsi karşılandı" gördüğünüz şeyin gerçekten yaşandığını kanıtlamaz.
6. Raporu dışa aktarın (JSON/Markdown); varsayılan olarak dosya adını içerir, ancak iddia değerlerini, küçük resimleri veya içeriği içermez. Rapor artık aynı kontrol listesini (`strictChecklist`) içerir.

## Ne YAPMAZ ve sınırlamaları

- **Hiçbir güven listesi içermez (C2PA'ninki de dahil).** "Sizin güven listeniz" bölümünde sertifikaları (PEM/DER) kendiniz içe aktarabilirsiniz (isteğe bağlı); bunlar olmadan geçerli bir imza "İmzalı, ancak bilinmeyen bir düzenleyen tarafından" olarak görünür ve "Düzenleyen C2PA güven listesine karşı doğrulanmış DEĞİLDİR" notu kalır. "Güvenilir" yalnızca sertifika zincirinin kriptografik olarak listenizdeki bir sertifikaya bağlandığı anlamına gelir; iptal denetlenmez ve içe aktardığınız kendinden imzalı bir sertifika bir çapa olur. Liste yalnızca bu tarayıcıda kalır.
- İptali (OCSP/CRL) ya da zaman damgası otoritesinin imzasını denetlemez; zaman damgası yalnızca okunur ve doğrulanmamış olarak gösterilir.
- Manifestonun bulunmaması görüntünün sahte ya da gerçek olduğu anlamına **gelmez**: üst veriler silinebilir (ekran görüntüsü, yeniden boyutlandırma, platformlara yükleme).
- Geçerli bir manifesto size imzalayanın ne beyan ettiğini ve verinin imzadan beri değişmediğini söyler; gördüğünüz şeyin gerçekten yaşandığını kanıtlamaz. Yapay zekâ sistemleri içerik imzalayabilir; imzalayan her şeyi beyan edebilir (örneğin `digitalSourceType`).
- **Deneysel, gerçek dosyalarda sınanmadı.** Testler yalnızca **sentetik** C2PA dosyaları kullanır; bunlar belirtimdeki açıklamaya göre **yazar tarafından yazılmıştır** (resmî örnekler değildir); gerçek cihazların veya hizmetlerin ürettiği dosyalarda sınanmamıştır (aşağıdaki "Test durumu"na bakın). Başvuru uygulamalarından farklılıklar olabilir.
- ISO BMFF (MP4/MOV/AVIF/HEIC) için sıkı bağlama yalnızca üst düzey dışlamalar için hesaplanır; parçalı dosyalar, Merkle ağaçlı veya iç içe dışlamalı dosyalar "değerlendirilmedi" olarak işaretlenir. Bir BMFF uyuşmazlığı uygulamanın bir sınırlaması da olabilir.
- PDF: yalnızca bir manifesto ipucunun yüzeysel saptanması; ayrıştırılmaz ya da doğrulanmaz. GIF, TIFF, MP3, FLAC vb. desteklenmez. `c2pa.hash.collection.data`, `c2pa.hash.boxes`, CAWG (yalnızca gösterilir) ve doğrulanabilir kimlik bilgileri (verifiable credentials) değerlendirilmez.
- Görüntünün anlamı değil, baytlar doğrulanır. "İmza" durumu ile "dosya" durumu birbirinden bağımsızdır.
- Boyut sınırı: 400 MB (dosya belleğe okunur).

## Test durumu (dürüst not)

- **Yapıldı:** yazar tarafından üretilen sentetik dosyalarla otomatik testler (`tests/synth.mjs`): kendinden imzalı test sertifikaları, gerçek bir COSE imzasıyla elle yazılmış bir JUMBF manifestosu, JPEG/PNG/WebP/SVG/MP4 içine eklenmiş.
- **Ayrıca yapıldı (2.1.x'ten beri):** `tests/real-c2pa.test.mjs`, uygulamayı **gerçek bir C2PA aracıyla** (c2pa-python 0.38.1 / c2pa-rs 0.91.3) imzalanmış dosyalarda çalıştırır ve hükümleri c2pa-rs'in kendi hükümleriyle karşılaştırır; yalnızca JPEG ve PNG, tek bir ES256 zinciri, zaman damgası yok. Dosyalar yine de **sentetiktir**: yerel olarak üretilmiş test sertifikaları (bkz. `tests/fixtures/README.md`), hiçbir kamera, hizmet ya da gerçek düzenleyen tarafından üretilmemiştir.
- **YAPILMADI:** Adobe araçlarından, bir Leica kameradan, bir Google Pixel telefondan veya başka herhangi bir cihaz ya da hizmetten gerçek dosyalarla test yok. Burada bunlarla uyumluluk iddia edilmez. Başvuru uygulamalarından farklılıklar olabilir.
- **Planlandı:** uygulamayı gerçek dünya dosyalarında (cihazlardan ve hizmetlerden) çalıştırmak ve bir başvuru aracıyla karşılaştırmak. https://c2pa.org/public-testfiles adresinde C2PA test dosyalarından oluşan herkese açık bir koleksiyon vardır (dosyalar tedarikçilerinin adını taşır; sayfaya göre Creative Commons CC BY-SA; hangi tedarikçileri ve biçimleri içerdiği: doğrulanacak). Gerçek imzalı dosyalarınız (Adobe, Leica, Pixel...) varsa ve paylaşabiliyorsanız ya da bir başvuru aracından farklı bir hüküm görüyorsanız, lütfen bir issue açın.
- **İsteğe bağlı güven listesi:** kendi sertifikalarınızı içe aktarma (PEM/DER, en fazla 300, dosya başına en çok 2 MB) 2.0.0'dan beri vardır; uygulamanın pakete dahil etmediği resmî C2PA güven listesi değildir. Resmî listeye karşı doğrulama: planlandı, uygulanmadı.

## Gizlilik

Yerel çalışır ve hiçbir şey göndermez: `connect-src 'none'` içeren CSP, harici betik ya da yazı tipi yok. `localStorage` içinde yalnızca dil ve tema (`fff.provenienta.lang`, `fff.provenienta.theme`) ve, içe aktarırsanız, güven listeniz (yalnızca genel sertifikalar, anahtar `fff.provenienta.trust`) tutulur; "Kayıtlı tercihleri sil" düğmesi hepsini kaldırır. Başka kullanıcı verisi yoktur, dolayısıyla `.fff.json` dışa/içe aktarma da yoktur. CSP, uyarlama yapılmamış, kataloğun standart olanıdır (`img-src blob:` manifestodaki küçük resimler için kullanılır).

## Desteklenen biçimler

JPEG (parçalardan yeniden birleştirilen APP11 `JP` segmentleri), PNG (`caBX`), WebP ve diğer RIFF (`C2PA`), ISO BMFF: MP4/MOV/M4A/AVIF/HEIC (`uuid` C2PA kutusu ya da `c2pa`), SVG (`c2pa:manifest`, base64), ayrı `.c2pa` manifestosu (JUMBF); PDF yalnızca saptanır.

## Teknik

Tek bir `index.html` (satır içi HTML, CSS, JS), kitaplık yok. Yazar tarafından yazılmıştır: bir JUMBF ayrıştırıcısı (`jumb`/`jumd`/`cbor`/`json`/`bidb`/`bfdb`/`uuid`), bir **CBOR kod çözücü** (tür 0–7, etiketler, belirsiz uzunluk, metin/tamsayı anahtarlar, derinlik sınırları), bir **ASN.1/DER ve X.509** ayrıştırıcısı, COSE_Sign1 (ES256/384/512, PS256/384/512, tarayıcı destekliyorsa Ed25519), dosyadaki sertifikalar arasında zincir doğrulaması, `c2pa.hash.data` (dışlanan aralıklar) ve `c2pa.hash.bmff` (basit değişken). Claims v1 ve v2, `c2pa.actions`/`.v2` iddiaları (IPTC `digitalSourceType` değerlerinin vurgulanmasıyla), `c2pa.ingredient`, `stds.exif`, küçük resimler. Arayüz 8 dildedir.

Testler: `node tests/test.mjs` (Playwright; `tests/synth.mjs`, ES256/ES384/ES512/RSA/Ed25519 anahtarlarını, `node:crypto` ile elle yazılmış X.509 sertifikalarını, gerçek bir COSE imzalı JUMBF manifestosunu üretir ve JPEG/PNG/WebP/SVG/MP4 içine ekler). Kapsam: ayrıştırma, geçerli/geçersiz imza, tek bir piksel baytının değiştirilmesi, süresi dolmuş/henüz geçerli olmayan sertifika, tam/bozuk/eksik zincir, eksik manifesto, kesilmiş JUMBF, bozuk CBOR, 400 rastgele bozulma (istisna yok), karşılaştırma, dışa aktarma, 8 dil, axe 0, 360 ve 1280 px'te taşma yok, 0 ağ isteği.

## Üçüncü taraflar

Üçüncü taraf kodu yok.

## Çeviriler

fr, it, es, pt, hu ve de çevirileri makine çevirileridir ve **anadili konuşanlar tarafından doğrulanmamıştır**.

## Lisans

MIT — depo kökündeki `LICENSE` dosyasına bakın.

## Geçmiş

- 1.0.0 — 2026-10-14: ilk sürüm.
- 1.0.1 — 2026-10-22: durum bloğunda ve dışa aktarılan raporda yeni belirgin not: geçerli bir imza görüntünün gerçek olduğunu kanıtlamaz ve bilinmeyen bir imzalayan da aynı derecede geçerli görünür; en az 24 px dokunma hedefleri.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking koruması.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: ortak arayüzde dokunma hedefleri ve en küçük metin boyutu.
- 1.0.5 — 2026-10-23: JavaScript devre dışıyken yedek ileti (noscript).
