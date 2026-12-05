# Uzay Zone 🚀

Tarayıcıda çalışan, kurulum gerektirmeyen çok dilli oyun portalı. Ana sayfa **Next.js + React** ile çalışır ve 12 dili destekler; varsayılan dil Tiếng Việt. Oyunların hepsi ücretsiz.

**[game9k-zone.vercel.app](https://game9k-zone.vercel.app)**

Altısı arkadaşınla uzaktan oynanabiliyor: bir oda kodu paylaşıyorsun, karşı taraf kendi bilgisayarından aynı oyuna giriyor.

## Oyunlar

| | Oyun | Tür |
|---|---|---|
| 🧱 | [Astro Blok](astro-blok/) | Bulmaca / Arcade |
| 💣 | [Araba Patlatma](araba-patlatma/) | Aksiyon / Arcade |
| 🏎️ | [Bilgi Yarışı](araba-yarisi/) | Eğitici / Arcade |
| 📴 | [???](baglanti-yok/) | Gizli / Arcade |
| 🖥️ | [Bilgisayar Toplama](bilgisayar-toplama/) | 3D Eğitici / Bulmaca |
| 🛸 | [Gezegen Yarışı](gezegen-yarisi/) | Strateji / Yarış |
| 🌻 | [Hafıza Bahçesi](hafiza-bahcesi/) | Bulmaca / Hafıza |
| 🎆 | [Havai Fişek](havai-fisek/) | Festival / Rahatlatıcı |
| 🌀 | [Helezon](helezon/) | 3D Arcade |
| 🔥 | [Çöp Cümbüşü](kibrit-oyunu/) | Bulmaca |
| 🏗️ | [Kule Yığını](kule-yigini/) | 3D Arcade |
| ⚔️ | [Mermi Kesici](mermi-kesici/) | 3D Aksiyon / Refleks |
| 🏰 | [Mini Mimar](mini-mimar/) | 3D Yaratıcılık |
| 🏍️ | [Neon Tron](neon-tron/) | 2 Kişilik / Aksiyon 🌐 |
| 🏓 | [NEONBALL](neonball/) | Arcade |
| 🛰️ | [Roket Görevi](roket-ucusu/) | 3D Simülasyon / Uzay |
| 💬 | [Şikayetler ve Öneriler](sikayetler/) | Topluluk |
| ⚗️ | [Simya](simya/) | Bulmaca / Keşif |
| 🥊 | [Stickman Dövüş](stickman-dovus/) | Aksiyon / Dövüş 🌐 |
| 👨‍🍳 | [Süper Şef](super-sef/) | 3D Restoran / Yönetim |
| 🎯 | [Tank Savaşı](tank-savasi/) | 2 Kişilik / Aksiyon 🌐 |
| 🪙 | [Tıkla Kazan](tikla-kazan/) | Clicker / Eğlence |
| 🛸 | [Uzay Kaçışı](uzay-kacisi/) | 3D Aksiyon |
| 🏓 | [Uzay Ping-Pong](uzay-pingpong/) | 2 Kişilik / Arcade 🌐 |
| 🤼 | [Uzay Sumo](uzay-sumo/) | 2 Kişilik / Aksiyon 🌐 |
| 🚀 | [Uzay Yolculuğu](uzay-yolculugu/) | Macera / Eğitici |
| 🚀 | [Yıldız Avcısı](yildiz-avcisi/) | Aksiyon / Uzay |
| 🪐 | [Yörünge Düellosu](yorunge-duellosu/) | Strateji / Düello |
| ⭕ | [XOX](xox/) | Strateji 🌐 |

🌐 = oda kodu ile arkadaşınla uzaktan oynanabilir

## Nasıl çalışıyor?

Portal iki katmandan oluşur:

- **Next.js App Router ana sayfası:** `app/page.tsx`, `components/home-page.tsx`, `app/globals.css`, `lib/games.ts` ve `lib/i18n.ts`. Kartlar, kategori filtreleri, çok dilli arama ve dil seçici React ile çalışır.
- **Statik oyun ve alt sayfalar:** `public/<sayfa-adi>/index.html`. Oyunların tamamı kendi klasöründe tek bir HTML dosyasıdır; CSS ve JS dosyanın içindedir. Three.js, Phaser, Matter.js gibi kütüphaneler gerektiğinde CDN `<script>` etiketiyle gelir.

`next.config.mjs`, `trailingSlash: true` ile oyun URL'lerinde son eğik çizgiyi korur; böylece `assets/` gibi göreli yollar doğru klasörde çözülür. Bilinen statik sayfalar `/oyun-adi/` adresinde kendi `index.html` dosyasından sunulur. `vercel.json`, Vercel'e projenin Next.js olduğunu bildirir.

```
uzayzone/
├── app/
│   ├── layout.tsx       # root metadata, fontlar, viewport
│   ├── page.tsx         # App Router ana sayfa
│   └── globals.css      # ana sayfa + hesap/destek widget stilleri
├── components/
│   └── home-page.tsx    # React ana sayfa, filtreler ve arama
├── lib/
│   ├── games.ts         # 28 oyunun tipi ve portal kart verisi
│   └── i18n.ts          # 12 dil sözlüğü ve çeviri/arama yardımcıları
├── public/
│   ├── analytics.js     # ortak GA4
│   ├── hesap.js         # giriş + Uzay Coin
│   ├── destek.js        # destek widget'ı
│   ├── dil.js           # statik sayfalar için dil yardımcıları
│   ├── multiplayer.js   # oda kur/katıl + durum senkronu
│   ├── firebase-config.js
│   ├── firebase-init.js
│   ├── starfield.js
│   ├── news-badge.js
│   ├── <oyun-adi>/
│   │   ├── index.html   # oyunun tamamı
│   │   └── assets/      # varsa (CC0 / CC-BY)
│   └── admin/ hediye/ haberler/ logo/ sikayetler/ skor-tablosu/ uzaygpt/
├── firebase-rules.json  # Realtime Database kural kaynak kopyası
├── next.config.mjs
├── package.json
└── vercel.json
```

### Çok oyunculu

Kuran oyuncu 4 haneli bir oda kodu alır, karşı taraf kodu girer. İki desen var:

- **Sıra tabanlı** (XOX): oda durumu tek doğruluk kaynağı, iki taraf da odadan gelen güncellemeyle çizer.
- **Gerçek zamanlı** (ping-pong, sumo, tank, tron): oda kuran fiziği çalıştırıp ~20 Hz durum özeti yayınlar; katılan tarafta girdi gecikmesi yerel tahminle veya kendi nesnesinin sahipliğiyle gizlenir.

Firebase SDK'sı tembel yüklenir — çevrimiçi modu seçmeyen oyuncu hiç indirmez.

### Diller

Ana sayfa Tiếng Việt, English, Türkçe, Español, Français, Deutsch, Português, Русский, 中文, 日本語, 한국어 ve العربية dillerini destekler. Seçim `localStorage['uzayzone-language']` içinde saklanır; varsayılan her zaman `vi` olur. Arama bütün dillerdeki oyun adları ve açıklamalarında çalışır. Oyun sayfalarının kendileri Türkçe kalır.

## Yerelde çalıştırma

Node.js 20.9 veya üzeri gerekir.

```bash
npm ci
npm run dev
# http://localhost:3000
```

Üretim derlemesini ve sunucusunu yerelde çalıştırmak için:

```bash
npm run typecheck
npm run build
npm start
# http://localhost:3000
```

Statik oyun sayfalarını Next.js olmadan da denemek için `npx serve public` kullanılabilir; ancak çok oyunculu oyunlar ES modülü kullandığı için `file://` yerine HTTP sunucusu gerekir. İki pencereyle test ederken pencereleri yan yana ve tamamen görünür tut — arka plandaki sekmede Chrome kare hızını ~1 fps'e düşürür, bu ağ gecikmesi sanılır.

## Vercel'e deploy

1. Bu depoyu Vercel'e import et.
2. Framework Preset olarak **Next.js** seçili olduğundan emin ol (`vercel.json` da bunu bildirir).
3. Build Command: `npm run build` — Output Directory: `.next` (Next.js varsayılanı).
4. Deploy et. Portalun kendisi için ortam değişkeni gerekmez; Firebase yapılandırması `public/firebase-config.js`, UzayGPT anahtarı ise Cloudflare Worker'da kalır.
5. İlk yayında Vercel'in verdiği **`game9k-zone.vercel.app`** adresini kullan. `game9k.com` hazır olduğunda bu alan adını Vercel projesine ekle ve DNS kayıtlarını Vercel'in verdiği değerlerle güncelle.

Eski GitHub Pages akışı yerine artık Next.js/Vercel build'i kullanılır.

## Yeni oyun ekleme

Depo [Claude Code](https://claude.com/claude-code) ile çalışacak şekilde ayarlı:

- `/new-game <oyun fikri>` — `public/` altında klasörü açar, oyunu yazar, `lib/games.ts` ve `lib/i18n.ts` içine portal kartını/çevirilerini ekler, `next.config.mjs` rotasını günceller, 2+ kişilikse çok oyunculu modu da kurar
- `.claude/hooks/oyun-kontrol.js` — `public/<oyun>/index.html` her yazıldığında analytics, Ana Sayfa butonu, `lang="tr"`, viewport ve kopuk `getElementById` bağlantılarını denetler
- `CLAUDE.md` — projenin değişmezleri

Elle eklemek istersen:

1. `public/<klasor-adi>/index.html` oluştur.
2. `</head>` öncesine `<script src="../analytics.js"></script>`, `</body>` öncesine `href="../"` dönüş linkini koy.
3. `lib/games.ts` içindeki `GAMES` array'inin **sonuna** kartını ekle.
4. `lib/i18n.ts` içine 12 dilin oyun adı/tür/açıklama çevirilerini ekle.
5. `next.config.mjs` içindeki `legacyPages` listesine klasör adını ekle.
6. `public/hesap.js` içindeki `ODUL` tablosuna coin ödülünü ekle.

Kartlar ters sırada çizilir; son eklenen en başta ve "YENİ" rozetiyle çıkar.

## Lisans

Oyunların kodu bu depoya ait. `assets/` altındaki dosyalar CC0 veya CC-BY lisanslıdır; CC-BY olanların kaynağı ilgili oyunun HTML'inde yorum olarak belirtilmiştir.
