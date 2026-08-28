<div align="right">
  <a href="./README.md">
    <img src="https://img.shields.io/badge/English_EN-374151?style=for-the-badge" alt="English" />
  </a>
  <img src="https://img.shields.io/badge/Türkçe_TR-2563EB?style=for-the-badge" alt="Türkçe" />
</div>

# Dervişoğlu Mimarlık — Dijital Mimarlık Platformu & Headless CMS

İstanbul merkezli mimari tasarım, kentsel dönüşüm, ruhsat ve proje danışmanlığı ofisi **Dervişoğlu Mimarlık** için özel olarak geliştirilmiş, kurumsal ölçekte ve yüksek performanslı dijital mimarlık platformu.

Sistem; **Next.js 16 (App Router)**, **Sanity CMS v3**, **Tailwind CSS v4** ve **TypeScript** mimarisi üzerine inşa edilmiş olup; kurumsal kimlik sunumu, dinamik proje portfolyosu, anlık ön fizibilite teklif motoru ve etiket tabanlı Anında Statik Yenileme (On-Demand ISR) mekanizması sunar.

---

## 🏛️ Mimari Yapı ve Teknoloji Yığını

Platform, içerik yönetimini istemci render süreçlerinden tamamen ayıran, sıfır kümülatif yerleşim kayması (Zero CLS) ve milisaniyelik sayfa yüklemeleri sağlayan sunucu öncelikli (Server-First) bir mimariyle tasarlanmıştır.

| Katman | Teknoloji | Sürüm / Standart | Görev & Mühendislik Detayı |
| :--- | :--- | :--- | :--- |
| **Ana Framework** | Next.js | `16.1.7` (App Router) | React Server Components (RSC), İstemci Sınır İzolasyonu, Streaming SSR |
| **Çekirdek & UI** | React | `19.2.3` | Eşzamanlı render, sunucu taraflı veri akışı, modern reaktif kancalar |
| **Headless CMS** | Sanity CMS | `v3 (v5.16.0)` | Yapılandırılmış içerik modelleme, `/studio` gömülü panel, Türkçe yerelleştirilmiş desk |
| **Tip Güvenliği** | TypeScript | `5.x` | Şemalar, GROQ sorguları ve UI bileşenleri arasında uçtan uca sıkı tip kontrolü (sıfır `any`) |
| **Ortam Yönetimi** | `@t3-oss/env-nextjs` + Zod | `v0.13.10` / `v4.3.6` | Derleme ve çalışma zamanında kesin tip doğrulamalı `.env` denetimi |
| **Stil & Tasarım** | Tailwind CSS | `v4` | Modern `@theme` CSS değişken motoru, tipografi eklentisi, atomik mimari tasarım token'ları |
| **Hareket & Mikro-UX**| Framer Motion | `v12.37.0` | Akıcı akordeon yükseklik geçişleri, modal animasyonları, layout geçişleri |
| **Önbellek & ISR** | Next.js Cache & `@sanity/webhook`| Etiket Tabanlı ISR | Etiketli GROQ sorguları, kriptografik HMAC-SHA256 imza doğrulaması |
| **Yapısal SEO** | Özel JSON-LD Motoru | Schema.org Standartları | Otomatik `Organization`, `WebSite`, `Article`, `Service`, `CreativeWork`, `FAQPage` |
| **E-posta Altyapısı**| Nodemailer | `v8.0.2` | İşlemsel SMTP e-posta dağıtımı, müşteri otomatik yanıtlayıcısı, rate-limit koruması |
| **Medya Dağıtımı** | Sanity CDN + `<SanityImage>` | Özel Görsel Yükleyici | Hotspot/crop koruması, LQIP bulanık önizleme, harici optimizasyon kotasız CDN aktarımı |

---

## 💎 Temel Modüller ve Fonksiyonel Yetenekler

### 1. Ön Fizibilite & Müşteri Talep Motoru (`QuickQuoteModal`)
- **İnteraktif Proje Kapsam Analizi**: Arsa sahipleri, müteahhitler ve bina sakinlerinin; imar durumu, ada/parsel verisi, yapı durumu (yeni yapı, kentsel dönüşüm, tadilat) ve yaklaşık alan bilgilerini iletebilmesini sağlar.
- **Dönüşüm Odaklı Modal Deneyimi**: Arka plan kaydırma kilidi, `Escape` tuş desteği ve çok durumlu işlem bildirimi (boşta, yükleniyor, başarılı, hatalı) barındıran erişilebilir arayüz.
- **Çift Yönlü E-posta Bildirimi**: Talebi yapılandırılmış HTML şablonu ile stüdyo ekibine iletirken, başvuru sahibine anında kurumsal onay e-postası ulaştırır.

### 2. Mimari Proje Portfolyosu (`/projeler`, `/projeler/[slug]`)
- **Detaylı Mimari Parametreler**: Proje konumu, tamamlanma yılı, toplam inşaat alanı ($m^2$), proje kategorisi ve kapsam verilerini yapılandırılmış şekilde sunar.
- **Etkileşimli Görsel Galerisi**: Sayfa ilk yükleme paketini (bundle size) şişirmemek adına yalnızca etkileşim anında dinamik yüklenen (`next/dynamic`) duyarlı lightbox modülü.
- **İlişkili Projeler Motoru**: Kategori eşleşmesine göre dinamik olarak ilgili diğer mimari çalışmaları listeleyen akıllı sorgu yapısı.

### 3. Hizmetler & Kentsel Dönüşüm Danışmanlığı (`/hizmetler`, `/hizmetler/[slug]`)
- **Kategorize Hizmet Mimarisi**: Mimari proje tasarımı, ruhsat ve imar takibi, statik-mekanik koordinasyon, kentsel dönüşüm danışmanlığı ve iç mimarlık uzmanlıkları.
- **Zengin Taşınabilir Metin (Portable Text)**: Özel vurgu kutuları, süreç adımları ve responsive mimari görseller içeren tipografik içerik motoru.

### 4. Şeffaf 6 Adımlı Mimari Çalışma Süreci (`/surec`)
- **Uçtan Uca Süreç Rehberi**: Müşterilere mimari projenin tüm aşamalarını adım adım açıklar:
  1. *Keşif ve İhtiyaç Analizi*
  2. *İmar ve Ruhsat Araştırması*
  3. *Konsept ve Mimari Tasarım*
  4. *Ruhsat ve Uygulama Projeleri*
  5. *Şantiye ve İmalat Takibi*
  6. *Teslim ve İskan*
- **Arama Motoru Dostu SSS (FAQ)**: Googlebot gibi arama motoru botlarının kapalı cevapları da eksiksiz indeksleyebilmesi için içerikleri DOM'da tutan ve yüksekliği Framer Motion ile kontrol edilen akordeon yapısı.

### 5. Blog & Mimari Makale Merkezi (`/blog`, `/blog/[slug]`)
- **URL Senkronize Kategori Filtresi**: Sayfa yenilenmeksizin tarayıcı geçmişi ve URL parametreleriyle (`/blog?category=slug`) senkronize çalışan istemci taraflı filtreleme.
- **Zengin İçerik Metrikleri**: Dinamik okuma süresi, yayınlanma tarihi, kategori eşleşmesi ve otomatik `Article` JSON-LD şeması.

### 6. Sıfır Yerleşim Kaymalı Açılış Perdesi (`SplashScreen`)
- **Kurumsal Karşılama Deneyimi**: Sayfa ayrıştırılmadan (parse edilmeden) önce çalışan satır içi betik ile `<html data-splash="active">` özniteliği üzerinden yönetilen açılış animasyonu.
- **Oturum Bilinçli Gösterim**: `sessionStorage` mekanizması ile kullanıcının aynı oturumdaki sonraki gezintilerinde perdeyi devre dışı bırakır; hareket azaltma (reduced-motion) tercihlerine tam uyum sağlar.

---

## 🔀 Yönlendirme ve CMS Mimarisi

```
Kullanıcı Trafiği           API Uç Noktaları             Headless Studio
     │                            │                            │
     ▼                            ▼                            ▼
src/app/(site)/              src/app/api/               src/app/studio/
 ├── / (Ana Sayfa)            ├── /contact (Nodemailer)   └── [[...tool]]
 ├── /hakkimizda              └── /revalidate (Webhook)        (Sanity Studio v3)
 ├── /hizmetler
 ├── /projeler
 ├── /surec
 ├── /blog
 └── /iletisim
```

- **Route Group İzolasyonu**: `(site)` dizin grubu, kullanıcıya dönük sayfaları ortak layout ve bileşenlerle sarmalarken, gömülü Sanity Studio panelini (`/studio/[[...tool]]`) bağımsız tutar.
- **Singleton Dokümanlar**: Genel ayarlar (`siteSettings`, `navigation`) ve sabit sayfalar (`homePage`, `aboutPage`, `servicesPage` vb.) tekil doküman olarak tanımlanarak içerik karmaşası önlenmiştir.
- **Koleksiyon Dokümanları**: Projeler, hizmetler, blog yazıları, kategoriler ve SSS kayıtları; Türkçe karakter duyarlı otomatik slug desteğiyle yapılandırılmıştır.

---

## ⚡ Önbellek, ISR ve Anında İçerik Yenileme

Sistem, Sanity Webhook'ları ve Next.js Etiketli Önbellek (Tagged Cache) altyapısını kullanarak içerik güncellendiği anda ilgili sayfaları milisaniyeler içinde yeniden oluşturur:

```mermaid
sequenceDiagram
    autonumber
    actor Editor as İçerik Yöneticisi
    participant Sanity as Sanity Webhook
    participant Route as /api/revalidate
    participant Cache as Next.js Etiket Önbelleği

    Editor->>Sanity: Dokümanı Yayınlar / Günceller
    Sanity->>Route: POST İstek + HMAC İmzası
    Route->>Route: Kriptografik İmza Doğrulama (HMAC-SHA256)
    Route->>Route: Değişen Alanları ve İşlem Tipini Analiz Et
    Route->>Cache: revalidateTag("project:detail:slug")
    Route->>Cache: revalidateTag("project:list")
    Route->>Cache: revalidateTag("sitemap")
    Cache-->>Route: Önbellek Temizlendi
    Route-->>Sanity: 200 OK (revalidated: true)
```

### Dinamik Etiket Eşleştirme Tablosu
| İçerik Türü | Tetikleyici Durum | Temizlenen Önbellek Etiketleri |
| :--- | :--- | :--- |
| **`project`** | Ekleme / Güncelleme / Silme | `project:detail:[slug]`, `project:list`, `home:featured`, `sitemap` |
| **`service`** | Ekleme / Güncelleme / Silme | `service:detail:[slug]`, `service:list`, `home:featured`, `sitemap` |
| **`blogPost`** | Ekleme / Güncelleme / Silme | `blog:detail:[slug]`, `blog:list`, `blog:related:[categoryId]`, `home:featured`, `sitemap` |
| **`siteSettings` / `navigation`** | Herhangi bir değişiklik | `layout` |
| **`homePage` / `aboutPage` / `surecPage`** | Herhangi bir değişiklik | `home`, `about`, `surec`, `sitemap` |

---

## 🎯 Arama Motoru Optimizasyonu (SEO) ve Yapılandırılmış Veri

1. **Dinamik Meta Veri Üreticisi (`buildMetadata`)**:
   - Sayfa bazlı özel başlık hiyerarşisi: `[Sayfa Başlığı] | [Ofis Adı]` ve `[Ofis Adı] | [Slogan]`.
   - Protokol veya eksik slash hatalarını düzelten güvenli canonical URL mimarisi (`getSiteUrl()`).
   - Sosyal ağ paylaşımları için CDN üzerinden otomatik ölçeklenen $1200\times630\text{px}$ OpenGraph ve Twitter Card görselleri.
2. **Schema.org Yapılandırılmış Verileri (`JsonLd`)**:
   - `Organization` & `WebSite`: İletişim, coğrafi konum ve kurumsal sosyal medya bağlantılarıyla root layout'ta yer alır.
   - `Service` & `CreativeWork`: İlgili hizmet ve proje detay sayfalarında dinamik olarak sayfaya gömülür.
   - `Article`: Blog yazılarında yazar, yayıncı ve görsel verileriyle yer alır.
   - `BreadcrumbList`: Tüm iç sayfalarda URL hiyerarşisine uygun ekmek kırıntısı şeması enjekte edilir.
   - `FAQPage`: Süreç ve hizmet sayfalarındaki soru-cevap blokları için tam şema basılır.
3. **Dinamik Sitemap (`sitemap.ts`) & Robots**:
   - Yayınlanmış tüm projeleri, hizmetleri ve makaleleri `noIndex` tercihlerine saygı duyarak dinamik olarak haritalar.
   - Edge CDN üzerinde 24 saat önbelleklenir (`revalidate = 86400`) ve içerik eklendiğinde/silindiğinde otomatik yenilenir.

---

## 🛡️ Güvenlik ve Mühendislik Standartları

- **Sıfır `any` TypeScript Politikası**: Tüm veri modelleri, bileşen propları ve API payload'ları kesin tiplendirilmiştir.
- **Tip Güvenli Çevre Değişkenleri**: `@t3-oss/env-nextjs` ve `zod` ile hem sunucu hem istemci değişkenleri derleme anında doğrulanır.
- **API ve Form Güvenliği**:
  - **Bellek İçi IP Rate Limiting**: İletişim ve ön fizibilite formlarına $10\text{ dakikada en fazla } 5\text{ istek}$ sınırı uygulanır.
  - **Honeypot Spam Tuzağı**: Kullanıcıyı yormayan, botları yakalayan gizli form alanı denetimi.
  - **Boyut ve İçerik Kontrolü**: $50\text{KB}$ üzeri gövdeler ve `application/json` dışı istekler anında reddedilir.
  - **XSS ve HTML Kaçırma**: E-posta şablonlarına aktarılan tüm kullanıcı girdileri XSS saldırılarına karşı escape edilir.
- **Görsel Performansı ve Web Vitals**: `<SanityImage>` bileşeni doğrudan Sanity CDN dönüşümlerini kullanarak LCP sürelerini optimize eder ve LQIP önizlemeleriyle CLS'i sıfırlar.
- **SEO Dostu DOM Koruma İlkesi**: SSS akordeon içerikleri DOM'dan asla koşullu olarak sökülmez; arama motoru indekslemesi için daima DOM'da korunur.

---

## 📂 Proje Dizin Yapısı

```
dervisoglu-mimarlik/
├── src/
│   ├── app/
│   │   ├── (site)/                       # Kullanıcıya dönük dinamik rotalar
│   │   │   ├── blog/                     # Blog listesi ve [slug] detayları
│   │   │   ├── hakkimizda/               # Kurumsal kimlik ve ofis felsefesi
│   │   │   ├── hizmetler/                # Hizmet hub'ı ve [slug] detayları
│   │   │   ├── iletisim/                 # İletişim sayfası ve form entegrasyonu
│   │   │   ├── projeler/                 # Proje portfolyosu ve [slug] detayları
│   │   │   ├── surec/                    # 6 adımlı süreç akışı ve SSS sayfası
│   │   │   ├── layout.tsx                # Site kabuğu (Header, Footer, Splash)
│   │   │   └── page.tsx                  # Ana sayfa
│   │   ├── api/
│   │   │   ├── contact/route.ts          # İletişim ve teklif formu SMTP yöneticisi
│   │   │   └── revalidate/route.ts       # Sanity webhook ISR yöneticisi
│   │   ├── studio/[[...tool]]/           # Gömülü Sanity Studio CMS
│   │   ├── globals.css                   # Tailwind v4 tema token'ları ve stiller
│   │   ├── layout.tsx                    # Kök layout, fontlar ve global JSON-LD
│   │   ├── not-found.tsx                 # Özel 404 sayfası
│   │   ├── robots.ts                     # Arama motoru tarama direktifleri
│   │   └── sitemap.ts                    # Dinamik sitemap oluşturucu
│   ├── components/
│   │   ├── blog/                         # BlogFilter ve makale kartları
│   │   ├── forms/                        # ContactForm ve QuickQuoteModal
│   │   ├── home/                         # Ana sayfa modüler bölümleri
│   │   ├── layout/                       # Header, Footer, Splash, WhatsAppButton
│   │   ├── seo/                          # JsonLd yardımcısı ve Schema oluşturucuları
│   │   └── ui/                           # SanityImage, RichText, FAQ, Lightbox vb.
│   ├── lib/
│   │   ├── env.ts                        # Tip güvenli ortam değişkenleri
│   │   ├── home-fallback.ts              # Sıfır kesinti için yedek veri setleri
│   │   ├── seo.ts                        # buildMetadata ve SEO yardımcıları
│   │   ├── services.ts                   # Hizmet yardımcı tanımları
│   │   ├── social-icons.ts               # Marka ikon eşleştirmeleri
│   │   └── utils.ts                      # cn(), getSiteUrl(), formatDate()
│   ├── sanity/
│   │   ├── components/                   # Özel studio girdi bileşenleri
│   │   ├── lib/                          # Sanity istemcisi, görsel motoru, GROQ sorguları
│   │   ├── plugins/                      # Singleton desk eklentisi
│   │   ├── schemaTypes/                  # Doküman, singleton ve obje şemaları
│   │   └── structure.ts                  # Sanity Studio navigasyon hiyerarşisi
│   └── types/
│       └── index.ts                      # Merkezi TypeScript tip tanımları
├── .gitignore                            # Kapsamlı ortam ve derleme yoksayma kuralları
├── package.json                          # Proje bağımlılıkları ve komutları
└── tsconfig.json                         # Sıkı TypeScript yapılandırması
```

---

## 📄 Lisans ve Mülkiyet

**Dervişoğlu Mimarlık** için özel olarak geliştirilmiştir. Tüm hakları saklıdır. Ticari özel mülk projedir.
