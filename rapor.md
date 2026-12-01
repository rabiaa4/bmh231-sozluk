# BMH231 Web Programlama Dersi Uygulama Ödevi Raporu

* **Öğrenci Adı Soyadı:** Rabia Koçyiğit
* **Öğrenci Numarası:** 16008125016
* **GitHub Depo Linki:** https://github.com/rabiaa4/bmh231-sozluk
* **Canlı Web Sitesi (GitHub Pages):** https://rabiaa4.github.io/bmh231-sozluk/

---

## 1. Web Sitesi Teknik ve Semantik HTML Analizi

Ödev kapsamında iki farklı web sitesinin HTTP yanıt başlıkları (DevTools Network sekmesi) ve kaynak kodları (Elements sekmesi) semantik HTML5 etiketleri açısından incelenmiştir:

| Kriter / Özellik | `bozok.edu.tr` | `developer.mozilla.org` (MDN) |
| :--- | :--- | :--- |
| **Sunucu / Altyapı** | Microsoft-IIS/10.0 | Google Frontend (GFE) |
| **HTTP Durum Kodu** | `200 OK` | `200 OK` |
| **Semantik Etiketler** | `<header>`, `<nav>`, `<footer>` kısmen mevcut; içerik bloklarında yoğun `<div>` kullanımı var. | `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>` tam uyumlu. |
| **Erişilebilirlik (ARIA)** | Temel düzeyde kullanılmış. | `aria-label`, `role` ve klavye gezinme standartlarına tam uyumlu. |

### Değerlendirme
* **`bozok.edu.tr`:** Kurumsal portal yapısında temel sayfa bölümleri için semantik etiketler yer alsa da alt bileşenler ve içerik kartları çoğunlukla anlamsal karşılığı olmayan `<div>` etiketleri ile sarmalanmıştır.
* **`developer.mozilla.org`:** Modern web standartlarına tam uyumlu olarak her içerik bloğu rolüne uygun semantik HTML5 etiketleriyle (`<main>`, `<article>`, `<nav>`) yapılandırılmıştır.

---

## 2. Geliştirilen Sözlük Uygulaması Özellikleri

* **`index.html`:** Sayfa iskeleti tamamen semantik HTML5 etiketleri (`<header>`, `<main>`, `<section>`, `<footer>`) ile oluşturulmuştur.
* **`style.css`:** CSS Grid ve Flexbox kullanılarak masaüstü ve mobil cihazlara uyumlu (responsive) kart tasarımı uygulanmıştır.
* **`app.js` & `kavramlar.json`:** `fetch()` API kullanılarak 16 web programlama kavramı `kavramlar.json` dosyasından asenkron olarak çekilmekte ve anlık arama/filtreleme sağlanmaktadır.

---

## 3. Uygulama ve Analiz Ekran Görüntüleri

1. `bozok.edu.tr` DevTools Network ve Semantik Yapı İncelemesi
2. `developer.mozilla.org` DevTools Network ve Semantik Yapı İncelemesi
3. `bmh231-sozluk` GitHub Deposu ve Dosya Yapısı
4. GitHub Pages Canlı Sözlük Arayüzü Çıktısı
