# İmanım — Gizlilik Politikası

**Son güncelleme: 30 Aralık 2026**
**Uygulama: İmanım (`com.imanim.app`)**
**İletişim: abmbofficiall@gmail.com**

## Kısaca

İmanım hakkınızda hiçbir veri toplamıyor. Bizim bir sunucumuz yok, bir
hesabınız yok, sizi tanıyan bir kimliğiniz yok. Uygulamanın tuttuğu her şey
telefonunuzun içinde kalıyor.

## Hesap yok

Kayıt olmuyorsunuz, giriş yapmıyorsunuz. Adınızı, e-postanızı, telefon
numaranızı istemiyoruz. Uygulamada kilitli özellik, ücretli sürüm ya da satın
alma yok.

Karşılama ekranında istersek adınızı sorabiliyoruz; bu yalnızca ana ekranda
size adınızla seslenmek için ve o isim telefonunuzdan çıkmıyor. Boş
bırakabilirsiniz.

## Konumunuz

Namaz vakitleri ve kıble açısı bulunduğunuz enlem ve boylamdan hesaplanıyor.
Hesap cihazın kendi içinde yapılıyor ve sonuç hiçbir yere gönderilmiyor.

Konumunuzu şehir adına çevirmek için — ekranda "İstanbul" yazması için —
telefonun işletim sistemine soruyoruz. Bu istek Apple'a (iOS'ta) ya da
Google'a (Android'de) gidiyor, çünkü adres çözümlemesini yapan onların
servisi. Bu noktada koordinatınız işletim sisteminin eline geçiyor; bize
gelmiyor. Apple ve Google'ın bu veriyi nasıl işlediği kendi gizlilik
politikalarına tabi.

Konum iznini vermeyi reddederseniz uygulama çalışmaya devam ediyor; vakitleri
İstanbul'a göre hesaplıyor ve ayarlardan kendi şehrinizi seçebiliyorsunuz.
Hiçbir özellik konum izninin arkasına kilitli değil.

Konum geçmişi tutulmuyor. Yalnızca en son bilinen konum, vakitleri yeniden
hesaplayabilmek için cihazda saklanıyor.

## Telefonda saklananlar

Şunlar cihazınızın kendi deposunda duruyor ve hiçbirine biz erişemiyoruz:

- Ayarlarınız: dil, tema, mezhep, bildirim tercihleri, rahatsız etmeyin saatleri
- Yazdıysanız adınız
- Son konumunuz ya da seçtiğiniz şehir
- Kur'an'da kaldığınız yer ve işaretlediğiniz ayetler
- Zikirmatik sayacınız
- İndirdiğiniz sureler ve dinlediğiniz ayetlerin ses dosyaları

Uygulamayı sildiğinizde bunların hepsi siliniyor. Bizde bir kopyası yok, çünkü
bize hiç gelmedi.

## Bildirimler

Vakit hatırlatmaları telefonun kendi bildirim sistemiyle, cihazda kuruluyor.
Uygulama push bildirim izni ya da cihaz belirteci (token) almıyor, bir push
sunucusuna bağlanmıyor. Biz size bildirim gönderemeyiz.

## İnternete çıkan istekler

Uygulamanın kendi sunucusu yok. Aşağıdaki istekler doğrudan ilgili kuruma
gidiyor; güncelleme sorgusu dışındakiler ancak siz o özelliği kullandığınızda:

| Nereye | Ne zaman | Ne gidiyor |
| --- | --- | --- |
| `cdn.islamic.network` | Bir ayeti sesli dinlediğinizde | Hangi sure ve ayet istendiği |
| `api.qurancdn.com` | Yasser Ad-Dussary kıraatinde ayet takibi için | Hangi surenin zamanlaması istendiği |
| `download.quranicaudio.com` | Bir sureyi indirdiğinizde | Hangi sure istendiği |
| `backup.qurango.net` | Kur'an radyosunu açtığınızda | Hangi kanalın açıldığı |
| `nominatim.openstreetmap.org` | Şehir aradığınızda | Yazdığınız arama metni |
| `u.expo.dev`, `assets.eascdn.net` | Uygulama her açıldığında, yeni sürüm var mı diye | Sürüm bilgisi, telefonun türü (iOS ya da Android), kuruluma verilen rastgele bir numara; uygulama açılamadıysa hatanın metni |

Bu isteklerin hepsi, internet üzerinden yapılan her istek gibi, karşı tarafa
IP adresinizi de gösteriyor. Bu kurumların o veriyi nasıl işlediği kendi
gizlilik politikalarına tabi. İsteklerin içine adınızı, konumunuzu ya da
cihaz numaranızı koymuyoruz. Güncelleme sorgusundaki rastgele numara (Expo
üretiyor) yalnızca güncellemelerin dağıtımı için; uygulamayı silince siliniyor.

Namaz vakitleri, kıble yönü, hicri takvim, Kur'an'ın metni, mealler, dualar,
Esma-ül Hüsna ve siyer bölümü tamamen cihazın içinde. Bunlar için hiçbir istek
çıkmıyor; uçak modunda da çalışıyorlar.

## Toplamadıklarımız

Uygulamada analitik aracı, kullanım ölçümü, reklam ağı,
reklam kimliği, parmak izi çıkarma ve üçüncü taraf takip kodu **yok.**

Kişisel verinizi kimseye satmıyoruz, kiralamıyoruz, paylaşmıyoruz — elimizde
olmadığı için.

## Çocuklar

Uygulama her yaşa uygun (4+) ve kimseden veri toplamıyor, dolayısıyla
çocuklardan da toplamıyor.

## İzinler

| İzin | Ne için |
| --- | --- |
| Konum | Namaz vakitleri ve kıble açısı |
| Bildirim | Vakit hatırlatmaları |
| Tam zamanlı alarm (Android) | Hatırlatmanın vaktin tam dakikasında çalması |
| Hareket sensörü | Kıble pusulası |
| Titreşim | Zikirmatik sayacı |
| Arka planda ses | Kur'an radyosu ve kıraat, ekran kapalıyken |

Hepsi isteğe bağlı. Reddedilen bir izin yalnızca kendi özelliğini etkiliyor,
uygulamayı kapatmıyor.

## Verinizin silinmesi

Silinecek bir sunucu kaydı yok. Uygulamayı kaldırmak, uygulamanın tuttuğu her
şeyi kaldırıyor. İndirilen sureleri tek tek ya da hepsini birden, uygulama
içindeki "İndirilen Kıraatler" ekranından da silebilirsiniz.

## Değişiklikler

Bu politika değişirse bu sayfa güncellenir ve yukarıdaki tarih değişir. Toplanan
veriyi genişleten bir değişiklik olursa bunu sürüm notlarında da söyleriz.

## Sorular

abmbofficiall@gmail.com
