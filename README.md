# Hızlı Yaz

Hızlı yazma oyunu. Kalıcı ve herkese açık adres: **https://merhaba1xy.github.io/hizliyaz/**

## Modlar

- **Normal:** sabit süre, uzun metin. Mevcut oyun.
- **Reflex:** tek kelime, tüm kelimeler farklı, seçili süre (30/60/120 sn).
- **Zaman:** 5 saniye ile başla, doğru yazdıkça +3 sn, yanlış yapınca süre eklemez, 20 saniyede bir zaman hızlanır.

Her modun ayrı sıralaması ve genel durum özeti vardır.

## Nasıl açılır?

- Masaüstündeki **Hızlı Yaz** kısayolu siteyi uygulama penceresinde açar (adres çubuğu görünmez).
- `Site\index.html` dosyasına çift tıklarsan yerel adres algılanıp otomatik olarak kalıcı siteye yönlendirilir.
- Yayındaki kopyada bu yönlendirme çalışmaz; döngü oluşmaz.

## Zorluklar

- **Kolay:** kısa ve günlük kelimeler, yaklaşık 320 karakter.
- **Orta:** uzun kelimeler ve daha fazla metin, yaklaşık 520 karakter.
- **Zor:** karmaşık uzun kelimeler, yaklaşık 800 karakter.

Açıklama, zorluk düğmelerinin altında ve fareyle üzerine gelindiğinde görünür.

## İsim ve rekorlar

- Siteye girerken oyuncu adı istenir (en fazla 16 karakter); isim girmeden devam edilemez.
- Aynı isim birden fazla hesapta kullanılamaz.
- Rekorlar "En iyi sonuçlar" tablosunda isim ve mod ile görünür.
- Kişisel en iyiler ve site sıralaması (genel ortalama) ayrı gösterilir.
- Detay penceresinde oyuncunun tüm oyunları listelenir.
- Aynı tarayıcıda tekrar girince önceki isimle otomatik devam edilir; her sayfa geçişinde isim sorulmaz.
- "İsim değiştir" ile isim güncellenebilir, "Hesabı sil" ile isim ve kayıtlar temizlenebilir.
- Hesap silinirse o isme ait sıralama kayıtları sıfırlanır.

## Giriş logları (yöneticiye özel)

- Loglar herkese açık değildir; yalnızca yönetici panelinde görünür.
- Paneli açmak için Ctrl+Shift+L veya alt köşedeki noktaya 3 kez tıkla.
- İlk açılışta yönetici şifresi belirlenir; şifre yalnızca bu tarayıcıda saklanır.
- İsteğe bağlı Webhook URL girilerek girişler harici bir adrese de gönderilebilir.
- "Son girişler" bölümünde bu tarayıcıdaki son 20 giriş listelenir.
- Yönetici panelinde hesap listesi görünür ve isimler değiştirilebilir.

## Oyun

1. Mod, zorluk ve süre (Normal ve Reflex modunda) seç.
2. **Başla** düğmesine bas; ilk tuşla süre başlar.
3. Metin kutu içinde satır satır sarılır; yazdıkça renk değişir.
4. Yanlış tuşu `Backspace` ile silip düzeltebilirsin.
5. Oyunu durdurmak için `Esc` tuşuna bas.
6. Süre bitince WPM, doğruluk, hata sayısı ve kelime sayısı gösterilir.

Rekorlar tarayıcının yerel depolamasında saklanır.

## Kişisel hata haritası

- `hata-haritasi.html`, her oyun sonunda tuş bazlı hata verilerini `hizliyaz.keyErrors` anahtarında biriktirir.
- Klavye ısı haritası, en çok zorlanılan tuşları ve kişisel egzersiz kelimelerini gösterir.
- Veri yoksa "Örnek haritayı göster" düğmesi özelliğin nasıl göründüğünü gösterir.
- Veriler yalnızca bu tarayıcıda tutulur; sayfadaki sıfırlama düğmesiyle silinebilir.

## Yarış

- Yarış modu, ana oyun alanındaki mod seçicisinde **Normal / Reflex / Zaman / Yarış** seçeneklerinden biridir; tıklayınca oyun kartının içinde görünür. `pixel-yaris.html` doğrudan erişim ve SEO için korunur.
- Ekranda tek satır akan metni doğru yazdıkça araba hız kazanır; her doğru harf 4 km/sa kazandırır, yanlış harf 3 km/s düşer ve geçilir. `Backspace` ile silip düzeltebilirsin. Metin, rastgele bölümden başlayan bir yolculuk hikâyesidir; noktalama işareti yazman gerekmez ve metin sağdan yenilenir.
- Botlar oyuncunun hızına bağlı değildir: ortalama bir insanın yazma temposunda (≈40 kelime/dk, bu pistte ~0,046 ilerleme/sn) sabit hızla ilerlerler. Hızlı yazan öne geçer, geride kalanı botlar geçer.
- Her doğru harf göstergede 4 km/sa artış, her yanlış harf 3 km/sa düşüş sağlar; boşluklar için ekstra hız yoktur.
- Şapkalı harfler (`â`, `î`, `û`) düz harf olarak (`a`, `i`, `u`) yazıldığında da doğru sayılır.
- Pist uzatıldı (`WORLD_FINISH = 1900`); mesafe tabelaları finişe göre konumlanır.
- Araçların üstünde oyuncu adları görünür; alttaki yuvarlak hız göstergesi anlık hızı ve oda kodunu gösterir.
- **Araç Modifiye (Garaj):** 23 gövde modeli (sedan, SUV, crossover, hatchback, station wagon, spor coupe, pickup, minivan/MPV, kabriolet, van, coupe SUV, kompakt, muscle + süper spor, formula, ralli, klasik, taksi, polis, ambulans, limuzin, kamyon, buggy) ve 6 kategoride (Boya, Gövde/Tampon, Tekerlek/Jant, Cam/Aydınlatma, Etiket/Detay, Aksesuar) ücretsiz kozmetik modifiye: birincil renk ve ikincil/şerit/etiket renkleri, boya deseni (düz, iki ton, çapraz, damalı, karbon, krom), kaplama, 9 şerit deseni, cam rengi ve filmi, 11 jant rengi ve 8 jant stili, 6 lastik, teker boyu, süspansiyon, gövde kiti, ön/arka tampon, yan etek, kaput, 7 spoiler, far/stop stili, 11 alt neon, etiket, tavan aksesuarı, ışık çubuğu, egzoz, fren kaliperi ve anten. Değişiklikler yarış pistine ve garaj önizlemesine anında yansır; sadece görünümü etkiler (hız/puan/bot temposu değişmez) ve online odada paylaşılır.
- Yatay pistte kullanılan 2D araç spritesları `arabalar/` klasöründe yerel olarak sunulur: 13 model **CC0 lisanslı Kenney Pixel Vehicle Pack** (https://opengameart.org/content/pixel-vehicle-pack, lisans: `arabalar/LICENSE.txt`), 10 özel model (süper spor, formula, ralli, klasik, taksi, polis, ambulans, limuzin, kamyon, buggy) site için piksel sanatı olarak üretilmiştir. Gövde pikselleri seçilen boya desenine ve iki renk geçişine göre boyanır; cam, jant, lastik ve far/stop pikselleri seçilen stillere uyarlanır, ek parçalar (spoyler, tavan bagajı, ışık çubuğu, anten, egzoz, kaliper, alt neon) sprite üzerine çizilir.
- 360° showroom ve yarış ekranını kaplayan "Hazır?" / "YARIŞ" yazıları kaldırıldı. **Başla düğmesi yok:** yazma alanına tıkla ve ilk tuşa bas, 3 saniyelik geri sayımla yarış otomatik başlar. Pist uzunluğu (400–5000 m) ve canlı süre sayacı pist üstünde gösterilir; garajdaki **Sıfırla** modifiyeleri varsayılana döndürür.
- Üç bota karşı veya 4 karakterlik oda koduyla online yarışılabilir. Online modda yalnızca **odayı oluşturan kişi** ilk tuşu yazarak yarışı başlatabilir; diğer oyuncular başlatamaz ve yabancı başlatma mesajları yok sayılır. Online mod, ücretsiz genel MQTT aktarıcıları (`broker.emqx.io`, `broker.hivemq.com`) üzerinden çalışır; yalnızca oda kodu, görünen ad, yarış konumu ve araba görünümü (model, birincil/ikincil/cam/jant renkleri) paylaşılır, kalıcı kayıt tutulmaz.
- En iyi süre, galibiyet (yalnızca 1. olunan yarışlar) ve kelime/hata toplamları `hizliyaz.pixelRace` anahtarında yalnızca bu tarayıcıda saklanır. Galibiyet kartındaki **Detay** düğmesi en iyi galibiyeti (tek sonuç) ve son 7 yarışın bitiş sırasını gösterir; daha hızlı bir galibiyet gelince en iyi sonuç güncellenir.
- Ana oyun kartı, `araclar.html`, ana sayfa promosu, site menüsü ve sitemap üzerinden bağlantılıdır.

## Premium

- Premium paket sayfası: `rehber-metin-ornekleri.html`.
- Ödeme sonrası alıcıya iletilen erişim kodu: `HYAZ-PR7M-4K9Q`.
- Kod girildiğinde `hizliyaz.premium` anahtarı etkinleşir; oyuncunun mevcut rekorları da premium olarak işaretlenir.
- Genel sıralamada premium satırlar altın rozet, parıltı ve vurgulu arka planla gösterilir.
- Doğrulama tarayıcı tarafında olduğu için bu sistem güvenlik değil, gönüllülük (honor system) temellidir.

## Dosyalar

- `index.html` — site, oyun arayüzü ve yerel yönlendirme
- `styles.css` — tasarım, metin sarma ve mobil uyum
- `script.js` — oyun mantığı, modlar, zorluk açıklamaları, isim ve yönetici logları
- `server.vbs`, `launch.vbs` — eski yerel sunucu betikleri
- `pixel-yaris.html` - akan metni yazdıran, bot ve online odalı yatay araba yarışı; garaj pist uzunluğu ve süre göstergesiyle (dosya adı eski bağlantılar için korunur)
- `arabalar/` — pistte kullanılan 23 2D araç spritesı (13 CC0 Kenney + 10 özel) ve lisans metni
- `og-image.png`, `favicon.png` — Google arama sonucu / paylaşım önizleme görseli (1200×630) ve site simgesi; tüm sayfalarda `og:image`, `twitter:image` ve JSON-LD `image` ile tanımlı
- `robots.txt`, `sitemap.xml` — SEO dosyaları
