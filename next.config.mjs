/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Statik oyun sayfaları göreli assets/ yollarını kullanır; URL'ler trailing slash ile korunmalı.
  trailingSlash: true,
  async rewrites() {
    const legacyPages = [
      'haberler',
      'skor-tablosu',
      'uzaygpt',
      'sikayetler',
      'hediye',
      'logo',
      'araba-patlatma',
      'araba-yarisi',
      'astro-blok',
      'baglanti-yok',
      'bilgisayar-toplama',
      'gezegen-savunmasi',
      'gezegen-yarisi',
      'hafiza-bahcesi',
      'havai-fisek',
      'helezon',
      'kibrit-oyunu',
      'kule-yigini',
      'mermi-kesici',
      'mini-mimar',
      'neon-tron',
      'neonball',
      'roket-ucusu',
      'simya',
      'stickman-dovus',
      'super-sef',
      'tank-savasi',
      'tikla-kazan',
      'uzay-kacisi',
      'uzay-pingpong',
      'uzay-sumo',
      'uzay-yolculugu',
      'xox',
      'yildiz-avcisi',
      'yorunge-duellosu'
    ];

    return [
      {
        source: `/:page(${legacyPages.join('|')})`,
        destination: '/:page/index.html'
      }
    ];
  }
};

export default nextConfig;
