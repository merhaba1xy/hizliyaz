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
- Aynı tarayıcıda tekrar girince önceki isim hatırlanır; devam et veya hesabı sil seçeneği sunulur.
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
- `robots.txt`, `sitemap.xml` — SEO dosyaları
