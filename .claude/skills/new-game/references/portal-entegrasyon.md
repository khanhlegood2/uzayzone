# Portal Entegrasyonu

Her yeni oyunun portala bağlanması için gereken parçalar: analytics, hesap/coin, Ana Sayfa butonu, `GAMES` kartı, çeviriler ve temiz URL rotası.

## 1. Google Analytics (zorunlu)

`public/<klasor-adi>/index.html` dosyasının `</head>` tagından hemen önce:

```html
<script src="../analytics.js"></script>
```

- Dosya artık `public/analytics.js` içindedir; oyun klasörü bir seviye altta olduğu için **`../analytics.js`** şeklinde relatif yol kullan.
- Ölçüm Kimliği (Measurement ID) tek yerde — `public/analytics.js` içinde — tutulur, sayfalara tekrar yazma.
- Eksikse o oyunun ziyaretleri analitiğe düşmez. `oyun-kontrol.js` hook'u bunu yakalar.

## 2. Hesap ve Uzay Coin (zorunlu)

Oyunun `</head>` tagından hemen önce, analytics satırının yanına:

```html
<script src="../hesap.js" defer></script>
```

Bu, sağ üst köşeye giriş/nickname/coin rozetini ekler ve `window.UzayHesap` arayüzünü açar.

Sonra **oyun bittiği yerde** — mevcut `localStorage` en-iyi-skor kaydının hemen yanında — tek satır:

```javascript
window.UzayHesap?.odul('klasor-adi', skor);   // "başardım/başaramadım" oyunlarında skor yerine 1
```

- `?.` şart: `file://` ile açıldığında veya Firebase ulaşılamazsa `UzayHesap` hiç tanımlanmaz, oyun yine de çalışmalı.
- Sadece **oyun bitişinde bir kez** çağır — her karede değil. Sonu olmayan oyunlarda (sandbox, clicker) aralıklı bir eşikte çağır: her 50 blokta, her 1000 tıklamada, her 10 siparişte…
- Mevcut `localStorage` best mantığını **kaldırma**; giriş yapmayan oyuncu için o çalışmaya devam eder.
- İki kişilik oyunlarda ödülü **yalnızca bu bilgisayardaki insan oyuncu kazandığında** ver; bilgisayar ya da çevrimiçi rakip kazanınca verme.
- Son adım: `public/hesap.js` içindeki `ODUL` tablosuna oyunun satırını ekle, yoksa `odul()` uyarı basıp 0 döner:

```javascript
const ODUL = {
  ...
  'klasor-adi': { coin: 100, esik: 500 }
};
```

Denge ölçüsü: ödül **sabittir**, oyunun zorluğuna ve bir turun uzunluğuna göre 50 (kısa/kolay) ile 250 (zor/uzun) arasında seç — mevcut oyunlara bakıp benzerlerinin yanına yerleştir. `esik`, `odul()`'e geçirilen değerin en az kaçı olması gerektiğidir: ortalama bir oyuncunun düzgün bir turda geçebileceği, ama oyunu açıp hemen kaybedenin geçemeyeceği bir değer. Değer geçmeyen çağrılar 1 sayılır, o yüzden başarı anında çağrılan oyunlarda `esik: 1` yeter. Tavanlar: tek ödül 250, oyun başına günlük 500, günlük toplam 1000 coin.

## 3. Ana Sayfaya Dön butonu

Oyunun `</body>` tagından hemen önce:

```html
<a href="../" style="position:fixed;top:16px;left:16px;z-index:9999;display:inline-flex;align-items:center;gap:6px;padding:8px 16px;background:rgba(0,0,0,0.55);color:OYUN_TEXT_RENGI;font-family:OYUN_FONT_FAMILY;font-size:0.85rem;font-weight:700;border-radius:30px;text-decoration:none;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.15);transition:background 0.3s,transform 0.2s;" onmouseover="this.style.background='rgba(0,0,0,0.8)';this.style.transform='scale(1.05)'" onmouseout="this.style.background='rgba(0,0,0,0.55)';this.style.transform='scale(1)'">&#8592; Ana Sayfa</a>
```

`color` ve `font-family` değerlerini oyunun temasına göre ayarla. Buton sabit kalmalı, oynanışı engellemeyecek konumda olmalı (mobilde alt kısma da alabilirsin).

## 4. Ana sayfa kartı

`lib/games.ts` dosyasındaki `GAMES` JavaScript/TypeScript array'ine yeni oyun objesini ekle:

```typescript
const GAMES: Game[] = [
  // ... diğer oyunlar
  {
    title: 'Oyun Adı',
    genre: 'Tür',
    desc: 'Kısa açıklama.',
    href: 'klasor-adi/',
    tags: ['tek', 'mobil', 'aksiyon'],
    icon: '🎮',
    colors: {
      bg: 'linear-gradient(135deg, #renk1, #renk2)',
      accent: '#accent-renk',
      glow: 'rgba(r,g,b,0.15)',
      bar: 'linear-gradient(90deg, #renk1, #renk2)',
      border: 'rgba(r,g,b,0.15)'
    }
  }
];
```

Yeni oyun objesini array'in **sonuna** ekle. Renkleri oyunun temasından türet:

- `bg`: Oyunun arka plan renklerinin koyu versiyonu (uzay portalında iyi görünmesi için)
- `accent`: Oyunun en belirgin vurgu rengi
- `glow`: Accent rengin düşük opaklıklı rgba versiyonu
- `bar`: Oyunun 2 ana renginden oluşan gradient
- `border`: Accent rengin düşük opaklıklı rgba versiyonu
- `tags`: En az bir kategori ekle: `iki`, `tek`, `mobil`, `3d`, `aksiyon`, `bulmaca`, `egitici`, `rahat`

### Sıralama ve "YENİ" vurgusu (otomatik)

`components/home-page.tsx` içinde kartlar arama yapılmadığında **ters sırada** gösterilir: array'in **sonuna** eklenen oyun listede **en başta** görünür.

Array'in **son `NEW_COUNT` (şu an 3)** oyunu otomatik olarak `is-new` sınıfını alır:

- Köşede animasyonlu **"YENİ" rozeti** gösterilir
- Karta **nabız gibi atan accent renkli border** (`newRing` animasyonu) eklenir

Kaç oyunun "YENİ" sayılacağını değiştirmek istersen `components/home-page.tsx` içindeki `const NEW_COUNT = 3;` değerini güncelle.

## 5. Çok dilli kart metinleri

Ana sayfa artık React bileşeni ve `lib/i18n.ts` sözlükleriyle çalışır. `lib/i18n.ts` içindeki her dilin `games` haritasına oyunun yol anahtarını ekle:

```typescript
"klasor-adi/": ["Çevrilmiş Oyun Adı", ["puzzle", "arcade"], "Çevrilmiş kısa açıklama."]
```

- Anahtar, `GAMES[].href` ile **birebir aynı** olmalı ve `/` ile bitmeli.
- 12 dilin tamamını doldur: `vi`, `en`, `tr`, `es`, `fr`, `de`, `pt`, `ru`, `zh`, `ja`, `ko`, `ar`.
- Çeviri eksikse `gameCopy()` Türkçe `GAMES` metnine düşer; bu yalnızca yedek davranıştır, yeni oyunlarda kullanma.
- Arama bütün dillerdeki çevirileri tarar; çeviriler eksikse oyun diğer dillerde bulunmayabilir.

## 6. Temiz URL rotası

`next.config.mjs` içindeki `legacyPages` listesine yeni klasör adını ekle:

```javascript
const legacyPages = [
  // ... mevcut sayfalar
  'klasor-adi'
];
```

`next.config.mjs` içindeki `trailingSlash: true`, `/klasor-adi` adresini `/klasor-adi/` adresine yönlendirir; statik `index.html` ve göreli `assets/` yolları bu trailing slash altında çözülür. Kartlar ve paylaşım bağlantıları için liste güncel kalmalıdır.
