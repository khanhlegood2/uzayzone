---
name: new-game
description: Uzay Zone portalına yeni bir oyun ekle. public/ altında oyun klasörü ve index.html oluşturur, lib/games.ts ve lib/i18n.ts içine portal kartını/çevirilerini ekler, gerekiyorsa next.config.mjs rotasını günceller. 2+ kişilik oyunlara oda kodu ile "Arkadaşınla Oyna" çok oyunculu modunu da ekler.
argument-hint: [oyun-açıklaması]
user-invocable: true
---

# Yeni Oyun Oluşturma Skill'i

Kullanıcı yeni bir oyun istediğinde aşağıdaki adımları **sırasıyla** uygula.

Detaylar `references/` altındaki dosyalarda. **Hepsini okuma** — her adımdaki koşula bak, yalnızca gerekeni oku. Yollar bu skill klasörüne göredir: `.claude/skills/new-game/references/<dosya>.md`

## Adım 1: Oyun Bilgilerini Belirle

Kullanıcının `$ARGUMENTS` ile verdiği açıklamadan şunları çıkar veya gerekirse sor:

- **Oyun adı** (Türkçe, kısa ve akılda kalıcı)
- **Klasör adı** (küçük harf, tire ile ayırmalı, Türkçe karakter olmadan. Örnek: `yilan-oyunu`)
- **Oyun türü/genre** (Bulmaca, Arcade, Strateji, Aksiyon, vb.)
- **Kısa açıklama** (portal kartı için, 1-2 cümle)
- **Emoji ikon** (oyunla ilişkili bir emoji)
- **Renk paleti** (oyunun temasına uygun ana renk, accent renk, glow renk)
- **Kaç kişilik?** — Adım 5'i bu belirler, şimdi karara bağla.

## Adım 2: Kütüphane Seçimi

Basit 2D bulmaca / kart / sıra tabanlı / DOM ağırlıklı oyunlarda **vanilla JS + Canvas** kal, referans dosyasını açma.

Sprite'lı arcade, fizik, 3D veya yüksek performans grafik gerekiyorsa → **oku:** `references/kutuphane-secimi.md` (kütüphane tablosu + CDN URL'leri). Oyunlar statik `public/` sayfaları olduğu için kütüphaneler CDN üzerinden yüklenir; npm bağımlılığı ekleme.

## Adım 3: Asset Kararı

Önce şunlara bak — bunlar asset **gerektirmez**, kodla üret:

- Küçük SFX (atış, bip, vuruş, kazanma melodisi) → Web Audio API ile sentezle
- Geometrik şekiller, basit ikon → Canvas/SVG ile çiz
- Pattern, gradient, parçacık → procedural üret

Gerçekten sprite / 3D model / hazır ses gerekiyorsa → **oku:** `references/assetler.md` (CC0 kaynakları, indirme akışı, fallback). Assetler `public/<oyun-klasoru>/assets/` altına gider.

## Adım 4: Oyun Dosyasını Oluştur

`public/<klasor-adi>/index.html` yaz. Kurallar:

- **Türkçe**: Tüm görünür metinler Türkçe (`lang="tr"`)
- **Responsive**: Mobil ve masaüstü uyumlu (viewport meta + media queries)
- **Tek HTML dosyası**: CSS ve JS inline (kütüphane CDN'i ve `assets/` dışında harici dosya yok)
- **Bağımsız çalışsın**: Portal olmadan da `public/<klasor>/index.html` doğrudan açılabilmeli
- **Kaliteli, cilalı, tam çalışır**: Yarım bırakma; HUD, oyun sonu, restart butonu, sesler dahil olsun
- **Performans**: Canvas tabanlı oyunlar için `requestAnimationFrame`; objeleri yeniden kullan (pool)
- **Erişilebilirlik**: Klavye + dokunma kontrolü; renk körü dostu kontrast
- **Oyun durumu görünür**: Skor, can, seviye, süre, ilerleme HUD'da
- **Web Audio** ses sentezi her zaman ekle (kütüphanenin kendi audio'su yerine de kullanabilirsin)
- **Zorluk seviyeleri** (Kolay/Orta/Zor) genelde değer katar — uygunsa ekle, seçim `localStorage`'da saklansın

Analytics satırı, `hesap.js` + coin ödülü ve Ana Sayfa butonu zorunlu → **oku:** `references/portal-entegrasyon.md`

## Adım 5: Çok Oyunculu — "Arkadaşınla Oyna"

**Oyun 2+ kişilikse ZORUNLU** (aynı ekranda iki oyuncu, sıra tabanlı, düello, vb.) — atlanırsa oyun eksik sayılır.
**Tek kişilikse** (skor koşusu, bulmaca, endless runner) bu adımı tamamen atla.

2+ kişilikse → **oku:** `references/coklu-oyuncu.md` (`multiplayer.js` API'si, sıra tabanlı vs gerçek zamanlı desen, arayüz paneli, sık hatalar)

## Adım 6: Portal Kartını ve Çevirilerini Ekle

1. `lib/games.ts` içindeki `GAMES` array'inin **sonuna** yeni oyun objesini ekle. Kart otomatik olarak listenin başında ve "YENİ" rozetiyle çıkar. `tags` alanı zorunludur; kategori filtreleri bu değerleri kullanır.
2. `lib/i18n.ts` içindeki `TEXT.<dil>.games` haritasına `"<klasor-adi>/": ["Çevrilmiş ad", [türler], "Çevrilmiş açıklama"]` satırını ekle. 12 dilin tamamını doldur; bir çeviri eksikse kart Türkçe yedek metne düşer.
3. `next.config.mjs` içindeki `legacyPages` listesine `<klasor-adi>` değerini ekle. `trailingSlash: true` sayesinde `/klasor-adi` adresi `/klasor-adi/` altında sunulur ve göreli asset yolları doğru çalışır.

Obje şeması, renk türetme ve ödül tablosu → `references/portal-entegrasyon.md` (Adım 4'te zaten okuduysan tekrar açma)

## Adım 7: Doğrulama

`oyun-kontrol.js` hook'u `public/<klasor-adi>/index.html` her yazıldığında analytics satırını, Ana Sayfa butonunu, `lang="tr"`, viewport ve kopuk `getElementById` bağlantılarını otomatik denetler — uyarı gelirse düzelt. Sen şunlara bak:

1. `public/<klasor-adi>/index.html` ve varsa `public/<klasor-adi>/assets/` doğru yolda mı
2. Kütüphane CDN'i doğru ve güncel mi
3. Oyun bağımsız çalışıyor mu (mantık hatası, asset yükleme hatası yok mu)
4. `lib/games.ts` GAMES array'ine kart ve `lib/i18n.ts` içine 12 dilin çevirisi eklendi mi
5. `next.config.mjs` içindeki `legacyPages` listesine klasör eklendi mi
6. `public/hesap.js` içindeki `ODUL` tablosuna oyunun satırı eklendi mi (yoksa coin kazanılmaz)
7. `npm run typecheck` ve `npm run build` başarılı mı
8. Kullanıcıya oyunu tarayıcıda test etmesini söyle, `npm run dev` ile açılan ana sayfa URL'sini hatırlat — çok oyunculu eklendiyse **yerel Next.js sunucusu gerektiğini** de belirt

## Mevcut Oyun Referansları

Bir deseni nasıl uyguladığını görmek için:

- `public/kibrit-oyunu/` — vanilla bulmaca
- `public/neonball/` — vanilla arcade
- `public/yildiz-avcisi/` — vanilla 2D shooter
- `public/hafiza-bahcesi/` — DOM card flip
- `public/kule-yigini/`, `public/uzay-kacisi/`, `public/mini-mimar/` — Three.js 3D
- `public/xox/` — sıra tabanlı çok oyunculu
- `public/uzay-pingpong/`, `public/neon-tron/` — katılan kendi nesnesinin sahibi
- `public/uzay-sumo/`, `public/tank-savasi/` — yerel tahmin + düzeltme (`tank-savasi` ayrıca bozulabilir harita)
- `public/stickman-dovus/` — senkron lobi + silah seçimi
