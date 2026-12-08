# ÇADER · Yazılım Teslim Dosyası

**Proje:** Çaykara ve Dernekpazarı Kültür Yardımlaşma Derneği (ÇADER) web sitesi ve yönetim paneli
**Hazırlayan:** Gavia Works · **Tarih:** 6 Aralık 2026 (Revizyon 25)
**Kapsam:** Onaylanmış arayüzün çalışan HTML/CSS/JS prototipi. Sunucu tarafı, veritabanı ve gerçek içerik bu pakette yoktur; yazılım ekibi bu dosyaya göre kuracaktır.

## 1. Paket içeriği

| Klasör / dosya | İçerik |
|---|---|
| `cader-site/` | Site: 44 sayfa, `assets/style.css`, `assets/site.js`, logolar. `index.html`'den açılır. |
| `cader-panel/` | Yönetim paneli: 70 sayfa, `assets/panel.css`, `assets/panel.js`. `index.html`'den açılır; giriş ekranı `giris.html`. |
| `dokuman/EK-1-sayfa-envanteri.md` | Bütün sayfaların dosya adı, başlığı ve şablon türü. |
| `dokuman/EK-2-site-formlari.md` | Sitedeki 7 formun alanları, zorunlulukları. |
| `dokuman/EK-3-panel-alanlari.md` | Paneldeki 29 düzenleme ekranının sekmeleri ve alanları (veri modelinin kaynağı). |

İki klasör yan yana durmalıdır; paneldeki "Siteyi Görüntüle" bağlantıları `../cader-site/` yolunu kullanır.
Sayfalar düz HTML'dir, derleme adımı yoktur. Sunucu gerektirmez; çift tıklayarak açılır.

## 2. Kesinleşmiş kapsam kararları

- Üye alanı ve aidat takibi **yok**. Burs **yok**. **Bağış bölümü tamamen kaldırıldı:** bağış sayfası, menü ve footer düğmeleri, ana sayfa bağış bandı, panelde banka hesabı ayarı **yok**. Çevrim içi ödeme **yok**.
- Hemşehri iş rehberi ve kariyer bölümü **var**; ikisi birbirinden bağımsızdır (İş Rehberi = firmalar, Kariyer = ilanlar ve iş arayanlar).
- Menü: ÇADER · Bölgemiz · Faaliyetler · Güncel · İş & Kariyer · Multimedya · İletişim. Logo ortadadır; menünün sağ ucunda (eski Bağış Yap düğmesinin yerinde) arama düğmesi durur.
- Yemek/mutfak bölümü **yok**. "Galeri" yerine "Multimedya" (Fotoğraf, Video, Hafıza Arşivi).
- Etkinlik katılımı: "yalnız" ya da "birden fazla kişiyle" (yetişkin ve çocuk sayısı). Form açılır pencerededir ve yalnız sayfadaki “Yerinizi ayırtın” kutusundan açılır (başlıktaki “Katılmak istiyorum / Sorum var” düğmeleri kaldırıldı). Formda yalnız ad soyad, telefon, katılım şekli ve not sorulur; **mahalle / köy ve e-posta sorulmaz**. Etkinlik "iletişimle katılım" olarak da işaretlenebilir.
- İş arayanların kişisel bilgileri sitede yayımlanmaz; yalnız kişinin onayıyla firmaya iletilir.
- Vefat bildirimi siteden yapılır, aile teyidinden sonra yayımlanır; taziye mesajları onaydan sonra görünür. Taziye bölümünün en üstünde dernek adına sabit bir taziye mesajı durur (panelden değiştirilir / kapatılır); hiç mesaj yoksa “Henüz taziye mesajı yazılmadı…” satırı görünür (`vefat-detay-mesajsiz.html`).
- Bütün formlarda KVKK aydınlatma onayı zorunludur.
- Sağ altta `</> Gavia Works` imzası her sayfada durur.

## 3. Tasarım sistemi

### Site
| Öğe | Değer |
|---|---|
| Mavi | `#00ADEF` (koyu `#0087BD`) |
| Bordo | `#B01016` |
| Mürekkep | `#24272E` |
| Yazı tipi | Manrope (Google Fonts) |
| Köşe | kart 14 px, küçük öğe 10 px |
| İkon | tek set, tamamı dolu; `assets/style.css` ile gelen satır içi SVG |

Kurallar (bütün sayfalarda geçerli):
- Geçişli (gradient) zemin yok; düz renk.
- Görsel üstüne doğrudan yazı binmez; yazı beyaz ya da yarı saydam beyaz zemin üstündedir.
- Kişi görselleri, ok düğmeleri ve ikon rozetleri yuvarlak değil, köşeli karedir. Yuvarlak kalan yalnız dernek amblemi, harita iğnesi ve zaman çizgisi noktasıdır.
- Sekme menüleri ortalıdır. Akordeonlarda biri açılınca diğeri kapanır.
- Ana sayfa bölümleri zebra düzenindedir: beyaz ve açık zemin sırayla.
- İlçeler sayfasında bloklar sırayla ters dizilir: Çaykara'da yazı solda görsel sağda, Dernekpazarı'nda görsel solda yazı sağda (900 px altında tek sütun, görsel üstte).
- Firma logoları (İş Rehberi listesi, firma detayı, ana sayfa logo şeridi) sade beyaz kutudadır; logo dosyası varsa logo, yoksa baş harfler görünür.
- Kariyer ilan kartı sadedir: başlık + firma, altında ince çizgi, altında konum ve tarih.
- Üst bar bordo; sayfa kaydırılınca sabit menünün altına yumuşak gölge gelir.
- Footer sayfanın altından "perde" gibi açılır; içerik sabittir.

### Panel
| Öğe | Değer |
|---|---|
| Yazı tipi | Gilroy (Medium; kalınlar tarayıcı kalınlaştırması, satır içi vurgu ExtraBold) |
| Yan menü | 264 px, bordo; kalem 44 px, köşe 12 px |
| Üst bar | 64 px |
| Düğme | 42 px, köşe 8 px, 13 px / 700 |
| Kart | köşe 16 px, ince gölge |
| Nötrler | metin `#121212` / `#494949` / `#6B6B6B`, çizgi `#ECECEC`, zemin `#F7F7F7` |

Panel, Dada Haber yönetim paneli prototipinin ölçülerine göre kurulmuştur (yan menü, üst bar, liste kartı, satır ikonları, ⋯ menüsü, toplu seçim, Filtreler, Çöp, kategori çekmecesi, ikonlu sekmeler, alt kaydet çubuğu).

### Duyarlı tasarım
- Site: 320 px'den 1920 px'e; bölünmüş menü 1200 px ve üstünde, altında çekmece menü.
- Panel: sabit yan menü 1280 px ve üstünde, altında çekmece; tablolar 900 px altında karta döner.

## 4. Site: sayfa grupları

| Grup | Sayfalar |
|---|---|
| Ana sayfa | `index.html`: sağda kartlı manşet, son gelişmeler + kısayollar, haberler, başkanın mesajı, bölgemiz, işletme logoları (tek satır slider), kaybettiklerimiz / hikâyeler, multimedya |
| ÇADER | hakkimizda, baskanin-mesaji, tarihce, kurullar, kurucular-baskanlar, tuzuk |
| Bölgemiz | ilceler, mahalleler, bolge-tarihi, kultur-gelenek, sozluk, taninmis-kisiler, kisi-detay |
| Faaliyetler | faaliyetler, faaliyet-detay |
| Güncel | haberler, haber-detay, duyurular, etkinlikler, etkinlik-detay, vefat, vefat-detay, vefat-detay-mesajsiz (boş durum örneği), vefat-bildir, hikayeler, hikaye-detay |
| İş & Kariyer | is-rehberi, firma-detay, firma-ekle, kariyer, ilan-detay, ilan-ver, is-ariyorum |
| Multimedya | fotograf-galerisi, video-galerisi, video-detay, roportaj-detay, hafiza-arsivi |
| Diğer | iletisim, arama, yasal, 404, bakim |

Tam liste: `dokuman/EK-1-sayfa-envanteri.md`. Form alanları: `dokuman/EK-2-site-formlari.md`.

## 5. Panel: modüller ve sitedeki karşılıkları

| Panel modülü | Yönettiği site sayfaları |
|---|---|
| Haberler (+ Kategoriler) | haberler, haber-detay, ana sayfa haber bloğu |
| Manşet ve Öne Çıkanlar | ana sayfa manşeti, kısayollar, blok sırası |
| Duyurular | duyurular, ana sayfa "son gelişmeler" |
| Faaliyetler | faaliyetler, faaliyet-detay |
| Hemşehri Hikâyeleri | hikayeler, hikaye-detay |
| Etkinlikler (+ Katılım Kayıtları) | etkinlikler, etkinlik-detay, katılım formu |
| Vefat ve Taziye (+ Taziye Mesajları, ilan bazında Dernek Taziye Mesajı) | vefat, vefat-detay, vefat-bildir |
| İlçeler, Mahalleler, Bölge Tarihi, Kültür ve Gelenek, Yöresel Sözlük, Tanınmış Kişiler | Bölgemiz sayfaları |
| Firmalar (+ Sektörler, Talepler) | is-rehberi, firma-detay (firmanın açık ilanları bloğu dahil), firma-ekle, ana sayfa logo şeridi |
| İlanlar (+ Başvurular), İş Arayanlar | kariyer, ilan-detay, ilan-ver, is-ariyorum |
| Fotoğraf Galerisi, Video Galerisi, Hafıza Arşivi, Medya Havuzu | Multimedya sayfaları |
| Kurullar, Kurucular ve Başkanlar, Tarihçe | ÇADER sayfaları |
| Sayfalar | hakkimizda, baskanin-mesaji, tuzuk, iletisim metinleri |
| Gönderi Oluştur, Yayın Takvimi, Hesaplar | sosyal medya paylaşımı (site dışı) |
| Gelen Mesajlar | iletisim formu ve diğer formlardan gelenler |
| Site Ayarları | kimlik, iletişim, footer, vefat (varsayılan dernek taziye mesajı), bakım modu, özellik anahtarları |
| Yasal Metinler | yasal, formlardaki KVKK onayı |
| Kullanıcılar, Roller ve Yetki, Entegrasyonlar, Sistem Raporu, Site İstatistikleri, Denetim İzi, Sistem Sağlığı | panel içi |

Alan listeleri: `dokuman/EK-3-panel-alanlari.md`.

## 6. Veri modeli (ekranlardan çıkan varlıklar)

| Varlık | Bağlı olduğu | Not |
|---|---|---|
| Haber | Kategori (ana + alt konular + ek kategoriler), Yazar, Medya | Durum: yayında / taslak / zamanlanmış / çöp. SEO alanları, sürüm geçmişi. |
| Kategori | — | Üç katman: ana kategori › sütun › alt konu. Renk, ikon, adres, SEO. Dolu kategori silinirken kayıtlar başka kategoriye taşınır. Aynı yapı duyuru, faaliyet, etkinlik türü, sektör, albüm, video, arşiv türünde de kullanılır. |
| Duyuru | Kategori | Bitiş tarihi, "yeni" etiketi. |
| Faaliyet | Alan | Süreç: devam ediyor / tamamlandı. |
| Hikâye | Kişi bilgisi, Firma (isteğe bağlı) | Tür: söyleşi / başarı hikâyesi. |
| Etkinlik | Tür, Program satırları, İletişim noktası | Katılım şekli: çevrim içi kayıt / iletişimle / kayıt gerekmez. Kontenjan, son kayıt. |
| Katılım kaydı | Etkinlik | Ad, telefon, yalnız / birden fazla, yetişkin ve çocuk sayısı, not, KVKK onayı. Mahalle ve e-posta alanı **yok**. |
| Vefat ilanı | Mahalle, Yakınlar | Durum: onay bekliyor / yayında / taslak. Yakın telefonu yalnız aile onayıyla görünür. Alanlar: dernek taziye mesajı göster (evet/hayır), mesaj metni (boşsa Site Ayarları'ndaki varsayılan). |
| Taziye mesajı | Vefat ilanı | Moderasyon: onay bekliyor / yayında / gizli / spam. |
| İlçe, Mahalle | Mahalle → İlçe | Eski ad, muhtar, yaylalar. Nüfus ve rakam alanları kaynak ister. |
| Tarih dönemi, Kültür yazısı | Kaynaklar | Kaynağı girilmemiş dönem yayımlanamaz. |
| Sözlük kelimesi | — | Okur önerisi akışı (onay bekliyor). |
| Tanınmış kişi | Alan, Mahalle | Hayattaki kişiler için yayın onayı zorunlu. |
| Firma | Sektör, Yetkili | Logo, onay akışı, "öne çıkan", ana sayfa logo şeridi. |
| Firma talebi | Firma | Personel / stajyer; ilana dönüştürülebilir. |
| İlan | Firma | Tür, son başvuru; süresi dolunca kendiliğinden kapanır. Yayındaki ilanlar firma detay sayfasında “Açık ilanlar” başlığıyla listelenir; ilan yoksa blok gizlenir. |
| İlan başvurusu | İlan | Özgeçmiş dosyası, KVKK onayı. |
| İş arayan | — | Kişisel veri; saklama süresi dolunca silinir (3 / 6 / 12 ay). |
| Albüm, Fotoğraf | Etkinlik (isteğe bağlı) | Kapak, sıra, altyazı. |
| Video | Tür | Röportaj sayfası seçeneği (metin + bölümler). |
| Arşiv kaydı | Tür, Mahalle | Envanter no, katkı veren, yazılı yayın izni zorunlu. |
| Medya | Klasör, Etiket | Kırpım ve odak; kullanıldığı içerikler. |
| Kurul üyesi, Başkan dönemi, Kurucu, Tarihçe olayı | Kurul | Sıra alanı. |
| Sosyal gönderi | İçerik (isteğe bağlı) | Her platform için ayrı kayıt: metin, oran, zaman, durum, deneme sayısı. |
| Sosyal hesap | Platform | Durum: bağlı / süresi doldu / bağlı değil. |
| Mesaj | Konu | Durum: yeni / yanıtlandı / arşiv / spam. |
| Kullanıcı, Rol, İzin grubu | — | Rol seviyesi; modül × (gör, oluştur, düzenle, yayımla, sil) matrisi; iki adımlı doğrulama. |
| Yasal metin | Sürümler, Onay kayıtları | Yürürlükteki sürüm değişmez; yeni sürüm açılır. |
| Site ayarı, Entegrasyon, Denetim kaydı, Bildirim | — | Denetim kaydı 2 yıl saklanır, silinmez. |

Ortak alanlar: durum, yayın zamanı, oluşturan, son değiştiren, sürüm, çöp (30 gün sonra kalıcı silme).

## 7. Davranış kuralları (sunucuda da uygulanmalı)

- Zorunlu alan ve karakter sınırı doğrulamaları yalnız tarayıcıda değil sunucuda da yapılır.
- Çöpe taşıma geri alınabilir; kalıcı silme ayrı onay ister ve denetim izine yazılır.
- Siteden gelen her kayıt (vefat, firma, ilan, iş arayan, arşiv katkısı, sözlük önerisi, taziye) "onay bekliyor" olarak düşer.
- Form başına aynı cihazdan saatlik gönderim sınırı vardır (Site Ayarları › Limitler).
- Zamanlanmış içerik ve gönderiler zamanlanmış görevle yayımlanır; hatalı sosyal gönderim 3 kez denenir (1, 5, 15 dakika).
- Bağlantısı düşen sosyal hesabın gönderileri bekletilir, hesap bağlanınca kendiliğinden gider.
- Editör rolü Sistem grubunu görmez.

## 8. Dış bağımlılıklar ve yer tutucular

Yazılım ekibinin değiştirmesi gerekenler:

| Konu | Şu anki durum | Yapılacak |
|---|---|---|
| Site görselleri | İnternetten rastgele stok görsel (loremflickr / picsum) | Gerçek fotoğraflar; `assets/img/OKU.txt` dosya adlarını verir. |
| Firma logoları | Dosya yok; baş harfler görünür | `assets/logo/OKU.txt` içindeki adlarla PNG. Konsolda bu dosyalar için 404 uyarısı normaldir. |
| Panel satır görselleri | picsum | Medya havuzundan gelecek. |
| Panel yazı tipi (Gilroy) | Dada Haber prototipinin yayındaki kopyasından yüklenir | Lisanslı dosyalar `cader-panel/assets/font/` içine konmalı (`OKU.txt`). |
| Site yazı tipi (Manrope) | Google Fonts | İstenirse yerel barındırma. |
| Sosyal medya bağlantıları | `href="#"` | Site Ayarları'ndaki adreslerden gelecek. |
| İsimler, telefonlar, sayılar, tarih ve mahalle eski adları, kurucu ve başkan listeleri | Örnek veri | Dernekten gelecek gerçek veri. |
| Tarih ve nüfus bilgileri | Yer tutucu; kaynak alanları boş | Kaynak gösterilerek doldurulacak. |
| Yasal metinler | Taslak başlıklar | Hukuk danışmanı yazacak. |
| Harita | Bağlantı düğmeleri | Harita servisi entegrasyonu. |

Prototipte çalışmayan (yalnız görünüm olan) kısımlar: form gönderimi, giriş, dosya yükleme, kırpma aracı, gerçek arama, sayfalama (tek sayfa), sosyal hesap bağlama, dışa aktarma. Bunlar bildirim (toast) ile simüle edilir.

## 9. Son denetim (6 Aralık 2026)

| Denetim | Site | Panel |
|---|---|---|
| Sayfa sayısı | 44 | 70 |
| Kırık iç bağlantı | 0 | 0 |
| Çapa (#) hedefi eksik | 0 | 0 |
| Yinelenen id | 0 | 0 |
| Yinelenen sayfa başlığı | 0 | 0 |
| Etiketsiz form alanı | 0 | 0 |
| `alt` niteliği olmayan görsel | 0 | 0 |
| Sayfa başına tek `h1` | evet | evet |
| Yatay taşma (site: 320–1920 arası 15 genişlik × 44 sayfa = 660 kontrol; panel: 9 genişlik) | 0 | 0 |
| Ekran dışına taşan öğe, kesilen başlık / düğme, 40 px'den kısa dokunma hedefi (site, 900 px altı) | 0 | — |
| JavaScript hatası | 0 | 0 |
| Tıklama denetimi (390 ve 1440 px) | 36 / 36 | 160 / 160 |

Tıklanarak denenenler:
- Site: mobil menü (aç, Escape ile kapat), manşet kartları, son gelişmeler bandı, logo slider'ı, menü gölgesi, duyuru akordeonu, etkinlik katılım penceresi, fotoğraf büyütme, 5 formda boş gönderimin engellenmesi ve KVKK kutusu, arama, paylaş düğmesi.
- Panel: menü, ⌘K arama, liste sekmeleri, arama, Filtreler, toplu seçim, ⋯ menüsü, çöpe taşıma ve geri alma, kategori çekmecesi (ekle, düzenle, taşı ve sil, sütun katmanı), düzenleme sekmeleri, sayaçlar, kaydetme doğrulaması, Sosyal Medya bileşeni (platform değişimi, sayaç, canlı önizleme, platform slider'ı), Gönderi Oluştur, Yayın Takvimi (Ay / Hafta / Liste), medya havuzu, rol değişimi, giriş akışı.

Denetlenemeyenler:
- Denetim internetsiz ortamda yapıldı; stok görseller, Manrope ve Gilroy yüklenmeden test edildi. Gerçek görsel ve yazı tipiyle görünüm gözle kontrol edilmelidir.
- Gerçek telefon ve tarayıcı (Safari, Firefox) denemesi yapılmadı; testler masaüstü Chrome'un daraltılmış penceresindedir.
- Erişilebilirlik için yalnız yapısal denetim yapıldı (etiket, alt, başlık); ekran okuyucu ve renk karşıtlığı ölçümü yapılmadı.
- Panel, Dada Haber prototipinin kodu değil, ölçülerine göre yeniden yazılmış hâlidir. Bilinen farklar: ikonlar Font Awesome değil; haber düzenlemede Bildirim sekmesi yok (Push modülü kapsam dışı); takvimde süzgeçler yalnız Liste görünümünde; sütun katmanında yeni sütun açma çalışmıyor; Sistem Raporu ve Medya Havuzu alt sekmeleri yok; Hesaplar ekranı platforma göre gruplu değil.

## 10. Revizyon 25 değişiklik listesi (6 Aralık 2026)

| Alan | Değişiklik |
|---|---|
| Bağış | Site: `bagis.html` silindi; menü, mobil menü, footer düğmeleri, ana sayfa kısayolu ve bağış bandı kaldırıldı. Panel: Site Ayarları › Bağış sekmesi (banka hesapları), Sayfalar'daki “Bağış Yap” satırı, footer menüsü kalemi, vitrin kartı ve “Bağış bandı” bloğu kaldırıldı. Veri modelinde banka hesabı varlığı **yok**. |
| Üst menü | Bağış düğmesinin yerine arama düğmesi (masaüstü ve mobil). |
| Ana sayfa kısayolları | 6 kısayol: Etkinlikler, İş Rehberi, Vefat ve Taziye, Hafıza Arşivi, Yöresel Sözlük, Kariyer. |
| Kariyer | İlan kartı sadeleşti (başlık altında ince çizgi). |
| Firma detayı | Logo kutusu ve “Açık ilanlar” bloğu eklendi (eksik bağlantı tamamlandı: firma → ilan). |
| Etkinlik detayı | Başlıktaki iki düğme kaldırıldı; katılım formundan mahalle / köy ve e-posta çıkarıldı. Panel katılım listesinden “Mahalle” sütunu çıkarıldı. |
| Vefat detayı | Dernek taziye mesajı ve “mesaj yok” durumu eklendi. Panel: ilan düzenlemede “Dernek Taziye Mesajı” kutusu, Site Ayarları › Vefat sekmesi. |
| İlçeler | Bloklar sırayla ters dizilir. |
| Firma logoları | Baş harf kutuları sadeleşti; `assets/logo/<firma>.png` gelince logo görünür. |
