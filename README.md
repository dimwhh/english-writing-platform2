# English Writing & Learning Platform

Tamamen tarayıcıda çalışan, **ücretsiz**, **çevrimdışı** İngilizce yazma ve öğrenme platformu.
Sunucu, veritabanı, hesap, API anahtarı veya yapay zekâ API’si **yoktur**. Tüm veriler tarayıcının LocalStorage alanında saklanır.

> **Dürüst not:** Analiz motoru bir yapay zekâ değildir. Kural tabanlı ve heuristik çalışır (hata kalıpları, kelime listeleri, metin istatistikleri). Puanlar ve tahmini seviye yol gösterici niteliktedir; resmî sınav puanı veya CEFR sertifikası değildir.

---

## Kurulum gerektirmeden kullanım

1. Klasörü indir.
2. `index.html` dosyasını Chrome, Edge, Firefox veya Safari ile aç (çift tıklamak yeterli).
3. İlk açılışta kısa tanıtım gösterilir; demo görev hazırdır.

İsteğe bağlı yerel sunucu: `python3 -m http.server 8000` → `http://localhost:8000`

## GitHub Pages’te yayınlama

1. GitHub’da yeni bir repository oluştur (ör. `english-writing-platform`).
2. Bu klasörün **içeriğini** (index.html, assets/, README.md, .nojekyll) repository köküne yükle:
   ```bash
   git init
   git add .
   git commit -m "English Writing & Learning Platform"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADIN/english-writing-platform.git
   git push -u origin main
   ```
3. Repository → **Settings → Pages** → *Source: Deploy from a branch* → Branch: `main`, klasör: `/ (root)` → **Save**.
4. 1–2 dakika sonra site `https://KULLANICI_ADIN.github.io/english-writing-platform/` adresinde yayında olur.

Tüm yollar görelidir; sayfa yenilense de hash yönlendirme (`#/essay`) sayesinde 404 oluşmaz. `.nojekyll` dosyası Jekyll işlemesini kapatır.

## Klasör yapısı

```
english-writing-platform/
├── index.html
├── manifest.webmanifest # telefona/masaüstüne uygulama olarak yükleme
├── sw.js                # ilk ziyaretten sonra internetsiz açılma
├── README.md
├── .nojekyll
└── assets/
    ├── css/style.css
    ├── icons/           # favicon ve uygulama simgeleri
    └── js/
        ├── data/            # içerik bankaları (konular, örnek essay'ler, kelimeler, ifadeler, dersler, e-posta senaryoları)
        ├── storage.js       # güvenli LocalStorage, yedek/geri yükleme
        ├── grammar.js       # 95 kurallı gramer motoru
        ├── analyzer.js      # puanlama, kelime/bağlaç/cümle analizi, Before & After
        ├── vocabulary.js    # kelime defteri ve aralıklı tekrar
        ├── learning.js      # arşiv, hata takibi, XP, rozet, seri, raporlar
        ├── ui.js            # bileşenler: editör, modal, bildirim, grafikler, zamanlayıcı
        ├── studio.js        # Essay Studio
        ├── tasks.js         # Email Studio, Paragraph Lab, Exam Simulator, Before & After
        ├── centers.js       # Vocabulary, Phrase Library, Grammar Center, Learning Center, Writing Guide
        ├── focus.js         # Sana Özel Ders (en sık yapılan hataya göre kişisel konu anlatımı)
        └── app.js           # yönlendirici, Dashboard, Arşiv, Ayarlar, tanıtım
```

## Modüller

| Modül | İçerik |
|---|---|
| Dashboard | Günün görevi (+XP), günlük hedefler, gerçek istatistikler, 7 beceri grafikleri, haftalık rapor, bekleyen kelime tekrarları, tekrarlayan hatalar |
| Essay Studio | 8 essay türü × 5 konu = 40 konu; B1/B2/C1 seviye geçişi; editör (sayaçlar, otomatik kayıt, geri al/yinele, kopyala, TXT, tam ekran); 8 bölümlü planlayıcı; paragraf rehberi; her konu için B1/B2/C1 örnek essay ve Türkçe açıklama |
| Email & Note Studio | 8 kategori × 3 senaryo; Alıcı/Konu/Hitap/Gövde/Kapanış/İmza; resmî/yarı resmî/samimi ton ve bağlama göre uyarılar; e-posta değerlendirmesi |
| Paragraph Lab | 7 kategori, 21 görev (tamamlama ve Türkçeden çeviri), B1/B2/C1 örnek paragraflar |
| Exam Simulator | 5/10/10/20/30 dakikalık 5 mod, uyarılar, isteğe bağlı otomatik teslim, ayrıntılı rapor |
| Before & After | Orijinal / B2 / C1 karşılaştırması; her değişiklik için önce-sonra, Türkçe açıklama, amaç, alternatifler |
| Sana Özel Ders | En sık yaptığın hataya göre hazırlanan konu anlatımı: kural, **kendi cümlelerin** (hatalı kısım ve düzeltilmiş hâli), yanlış/doğru örnekler, Türkçe çevirili örnek cümleler, örnek essay’lerden **bağlam içinde doğru kullanım**, kendi cümleni düzeltme alıştırması (motor kontrol eder), senin yazından da soru içeren mini test, “öğrendim” işareti |
| Sesli okuma ve dikte | Kelime, ifade, örnek cümle ve örnek essay’leri dinleme; editörde metni sesli okutma; Chrome/Edge’de sesle yazma. Tarayıcının kendi ses özelliği kullanılır (ücretsiz, anahtarsız); Ayarlar’dan Amerikan/İngiliz aksanı ve hız |
| Uygulama olarak yükleme | GitHub Pages’te açılınca telefonda “Ana ekrana ekle”, bilgisayarda adres çubuğundaki yükle simgesiyle uygulama gibi kurulur; ilk ziyaretten sonra internetsiz açılır |
| Vocabulary Center | 255 kelime (8 kategori), seviye yükseltme tablosu, kelime defteri (Yeni/Öğreniliyor/Tekrar/Öğrenildi), aralıklı tekrar (0-1-3-7-14-30 gün), flashcard |
| Phrase Library | 154 ifade, 11 kategori, tek tıkla taslağa ekleme |
| Grammar & Error Center | Hata istatistikleri, tekrar eden hatalar (“son 5 yazının 3’ünde”), kişisel hata defteri, kendi hatalarından mini test, kural kataloğu |
| Writing Guide | 15 gramer + 10 akademik yazma dersi; açıklama, örnek, yanlış/doğru, açıklamalı mini test |
| Personal Learning Center | XP/seviye, 8 rozet, seri, çalışma takvimi, haftalık rapor, beceri gelişimi |
| My Archive | Arama/filtre/sıralama, düzenleme, not, düzenleme geçmişi, sürüm karşılaştırma, TXT/JSON, silme |
| Settings | Tema, seviye, hedefler, zamanlayıcı, bildirim ve editör tercihleri; JSON yedek al/yükle, tüm yazıları TXT indir, verileri görüntüle, tümünü sil |

## Kısa kullanım rehberi

1. **Dashboard → Demo görevi başlat**: Opinion Essay, B1 seviyesi, hedef B2, 180–220 kelime, 20 dakika.
2. Yaz → **Analiz Et**: 5 kriter puanı ve her birinin nedeni. **Hatalar** sekmesinde “Öneriyi uygula” ile düzelt.
3. **Kaydet**: yazı arşive girer, XP kazanırsın. Tekrar kaydettiğinde eski sürüm geçmişte saklanır.
4. Beğendiğin kelimeleri **Vocabulary Center**’da deftere ekle; her gün **Tekrar** sekmesini çalış.
5. Düzenli olarak **Settings → JSON yedeği indir**.

### Puanlama ağırlıkları
- Essay: Görev 20, Organizasyon 20, Kelime 20, Gramer 25, Bağlaçlar/Akıcılık 15
- E-posta: Görev 30, Organizasyon 15, Kelime 15, Gramer 25, Bağlaçlar 15
- Paragraf: Görev 20, Organizasyon 10, Kelime 25, Gramer 30, Bağlaçlar 15

## Veri güvenliği

- Tüm okuma/yazma işlemleri `try/catch` içindedir; depolama dolarsa uyarı gösterilir.
- Bozuk veri **silinmez**: ham hâli güvenlik yedeği anahtarına kopyalanır, kullanıcı bilgilendirilir.
- İçe aktarma şema doğrulamasından geçer; “Birleştir” veya “Üzerine yaz” seçilir, üzerine yazmadan önce onay istenir ve otomatik güvenlik yedeği alınır.
- Taslaklar otomatik kaydedilir; tekrar açınca “geri yükle / arşive taşı / sil” seçeneği sunulur. Yeni yazmaya başlarsan eski taslak otomatik olarak arşive taşınır.
- Aynı yazı tekrar kaydedildiğinde yeni kayıt oluşmaz (kimliğe göre güncellenir).

## Test edilen işlevler

Tarayıcı otomasyonu (Playwright/Chromium, masaüstü ve iPhone 13 görünümü) ile doğrulandı:

- Menü geçişleri (13 sayfa), konsol hatası yok
- Konu değiştirme (metin korunur), seviye değiştirme (hedefler/kelimeler/kalıplar güncellenir, metin değişmez)
- Kelime/karakter/cümle/paragraf sayacı, hedef çubuğu
- Otomatik taslak kaydı, sayfa yenileme sonrası geri yükleme
- Geri al / yinele, öneriyi uygulama
- Analiz ve tüm analiz sekmeleri, e-posta ton uyarıları
- Kaydetme, aynı yazıyı tekrar kaydetmede çift kayıt oluşmaması, düzenleme geçmişi, sürüm karşılaştırma
- Arşivde arama/filtre, TXT ve JSON indirme, silme
- Günün görevi tamamlama, XP (tekrar kaydetmede XP verilmemesi), rozetler, seri
- Kelime defterine ekleme, aralıklı tekrar (hatırladım → 1 gün, unuttum → yarın ve unutma sayısı)
- Hata testi ve ders testi, ders tamamlama
- Koyu tema
- JSON dışa aktarma; bozuk JSON ve yanlış şemalı dosyanın reddedilmesi; birleştirmede çift kayıt oluşmaması; üzerine yazma ile geri yükleme
- LocalStorage’daki bozuk verinin yedeklenip uygulamanın çökmemesi
- Tüm verileri silme ve boş depolamayla açılış (demo görev görünür)
- Sınav zamanlayıcısının süre bitince otomatik teslim etmesi
- Mobil görünüm ve açılır menü

## Bilinen sınırlamalar

- **Gramer motoru kural tabanlıdır** (95 kalıp + noktalama, büyük harf, üslup ve cümle kontrolleri). Türk öğrencilerin sık yaptığı hatalara odaklanır; tanımlı olmayan hataları yakalayamaz. Anlam, mantık ve argüman kalitesini gerçekten “anlayamaz”.
- “Kontrol et” uyarıları bağlama göre doğru olabilir; kesin hata gibi değerlendirilmemelidir.
- Konuyla ilgililik anahtar kelimelere göre ölçülür; konu dışı ama aynı kelimeleri kullanan bir metin yüksek görev puanı alabilir.
- CEFR tahmini; kelime çeşitliliği, cümle uzunluğu, gelişmiş kelime oranı ve hata yoğunluğu gibi göstergelere dayanır. Resmî bir seviye değildir.
- Before & After yalnızca tanımlı dönüşümleri uygular; metni baştan yazmaz ve her öneri bağlama uymayabilir.
- Veriler yalnızca o tarayıcıda durur; cihazlar arası senkronizasyon yoktur (JSON yedeğiyle taşınabilir). Tarayıcı verisini temizlemek her şeyi siler.
- LocalStorage kapasitesi tarayıcıya göre yaklaşık 5 MB’tır.
- Sesli okumanın kalitesi cihazdaki seslere bağlıdır. Sesle yazma (dikte) yalnızca Chrome/Edge’de çalışır ve tarayıcının konuşma tanıma servisi için internet ister; Firefox’ta yoktur.
- İnternetsiz açılma (service worker) yalnızca site http/https üzerinden (ör. GitHub Pages) açıldığında çalışır; `index.html` dosyaya çift tıklanarak açıldığında uygulama zaten internetsiz çalışır.
