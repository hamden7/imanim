# İmanım — mağaza sayfaları

App Store ve Google Play'in zorunlu tuttuğu iki genel sayfa, üç dilde:

- **Gizlilik Politikası** (Privacy Policy URL)
- **Destek** (Support URL)

Bu repo yalnızca bu sayfaları içerir. Uygulamanın kaynak kodu burada değil ve
burada olmamalı — GitHub Pages ancak public repolarda ücretsiz çalıştığı için
sayfalar kasıtlı olarak ayrı tutuldu.

## Yayınlanan adresler

Repo `hamden7/imanim` adıyla public açılıp Pages etkinleştirildiğinde:

| Sayfa | Adres |
| --- | --- |
| Ana sayfa | `https://hamden7.github.io/imanim/` |
| Gizlilik · TR | `https://hamden7.github.io/imanim/privacy-tr.html` |
| Gizlilik · EN | `https://hamden7.github.io/imanim/privacy-en.html` |
| Gizlilik · AR | `https://hamden7.github.io/imanim/privacy-ar.html` |
| Destek · TR | `https://hamden7.github.io/imanim/support-tr.html` |
| Destek · EN | `https://hamden7.github.io/imanim/support-en.html` |
| Destek · AR | `https://hamden7.github.io/imanim/support-ar.html` |

Repoya başka bir ad verirsen adresin ortasındaki `imanim` o ada göre değişir.

## İlk yayın

1. <https://github.com/new> → Owner `hamden7`, ad `imanim`, **Public**.
   "Add a README" ve `.gitignore` seçeneklerini **işaretleme** — bu klasörde
   zaten var.
2. Bu klasörde:

   ```
   git remote add origin https://github.com/hamden7/imanim.git
   git push -u origin main
   ```

3. Repo → **Settings → Pages** → Source: *Deploy from a branch*,
   Branch: `main`, klasör: `/ (root)` → **Save**.

Bir dakika kadar sonra adresler açılır. Yayına alındığını `index.html`
açılıyor mu diye kontrol et.

## Sayfaları güncellemek

Metinlerin kaynağı `content/` altındaki Markdown dosyalarıdır. HTML elle
düzenlenmez — üretilir.

```
node build.mjs
git add -A
git commit -m "sayfa metni güncellendi"
git push
```

`build.mjs` bağımlılık istemez; Node 18 ve üstü yeterlidir.

## Klasörler

| Yol | Ne |
| --- | --- |
| `content/*.md` | Metinlerin kaynağı. Düzenlenecek tek yer. |
| `build.mjs` | Markdown'ı HTML'e çeviren üretici. |
| `assets/style.css` | Uygulamanın tasarım tokenlarından türetilmiş stil. |
| `assets/icon-256.png` | Uygulamanın gerçek ikonu, 256 px'e küçültülmüş. |
| `*.html` | Üretilen sayfalar. Elle düzenleme. |
| `.nojekyll` | GitHub Pages'in Jekyll'i çalıştırmaması için. |

## Gizlilik politikası değişirse

`content/privacy-*.md` içindeki **Son güncelleme** tarihini de değiştir. Üç
dilde birden. Apple ve Google, politikanın tarihli olmasını bekliyor.

Uygulama deposundaki `store/privacy-*.md` dosyaları bu metinlerin aynısıdır;
birini değiştirirken diğerini de güncelle.

## Not

Sayfalarda JavaScript yok ve dışarıdan yalnızca Arapça sayfalar için Google
Fonts'tan Tajawal yükleniyor. Bu da başarısız olursa sistem yazı tipine
düşüyor; sayfa yine açılıyor. İnceleme yapan kişinin sayfayı görememesi gibi
bir durum olmasın diye böyle kuruldu.
