export type Game = {
  title: string;
  genre: string;
  desc: string;
  href: string;
  tags: string[];
  icon: string;
  colors: {
    bg: string;
    accent: string;
    glow: string;
    bar: string;
    border: string;
  };
};

export const GAMES: Game[] = [
  {
    title: 'Çöp Cümbüşü',
    genre: 'Bulmaca',
    desc: 'Kibritleri oynatarak hedef sayıya ulaş.',
    href: 'kibrit-oyunu/',
    tags: ['tek', 'mobil', 'bulmaca'],
    icon: '🔥',
    colors: {
      bg: 'linear-gradient(135deg, #2a1f14, #1a1208)',
      accent: '#ff8c2e',
      glow: 'rgba(255,140,46,0.18)',
      bar: 'linear-gradient(90deg, #ff4757, #ff8c2e, #ffc312)',
      border: 'rgba(255,140,46,0.15)'
    }
  },
  {
    title: 'NEONBALL',
    genre: 'Arcade',
    desc: 'Neon topla sahadaki tüm tuğlaları kır.',
    href: 'neonball/',
    tags: ['tek', 'aksiyon'],
    icon: '🏓',
    colors: {
      bg: 'linear-gradient(135deg, #04060f, #0a1028)',
      accent: '#00ffe7',
      glow: 'rgba(0,255,231,0.15)',
      bar: 'linear-gradient(90deg, #00ffe7, #b44eff)',
      border: 'rgba(0,255,231,0.2)'
    }
  },
  {
    title: 'XOX',
    genre: 'Strateji',
    desc: 'Üç taşı yan yana getiren kazanır.',
    href: 'xox/',
    tags: ['iki', 'mobil', 'bulmaca'],
    icon: '⭕',
    colors: {
      bg: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
      accent: '#e94560',
      glow: 'rgba(233,69,96,0.15)',
      bar: 'linear-gradient(90deg, #e94560, #0f9b8e)',
      border: 'rgba(233,69,96,0.15)'
    }
  },
  {
    title: 'Bilgi Yarışı',
    genre: 'Eğitici / Arcade',
    desc: 'Arabayı sür, çıkan soruları doğru cevapla.',
    href: 'araba-yarisi/',
    tags: ['tek', 'mobil', 'egitici'],
    icon: '🏎️',
    colors: {
      bg: 'linear-gradient(135deg, #1a0a2e, #2a1a0e)',
      accent: '#ffaa00',
      glow: 'rgba(255,170,0,0.15)',
      bar: 'linear-gradient(90deg, #ff6b35, #ffaa00)',
      border: 'rgba(255,107,53,0.15)'
    }
  },
  {
    title: 'Araba Patlatma',
    genre: 'Aksiyon / Arcade',
    desc: 'Arabalara tıkla, yedi farklı silahla patlat.',
    href: 'araba-patlatma/',
    tags: ['tek', 'mobil', 'aksiyon'],
    icon: '💣',
    colors: {
      bg: 'linear-gradient(135deg, #1a0a0a, #2a1000)',
      accent: '#ff4500',
      glow: 'rgba(255,69,0,0.15)',
      bar: 'linear-gradient(90deg, #ff4500, #ffd700)',
      border: 'rgba(255,69,0,0.15)'
    }
  },
  {
    title: 'Kule Yığını',
    genre: '3D Arcade',
    desc: 'Hareket eden blokları üst üste hizala.',
    href: 'kule-yigini/',
    tags: ['tek', 'mobil', '3d'],
    icon: '🏗️',
    colors: {
      bg: 'linear-gradient(135deg, #0a0a2a, #2a1858)',
      accent: '#7df9ff',
      glow: 'rgba(125,249,255,0.18)',
      bar: 'linear-gradient(90deg, #7df9ff, #ff7df9)',
      border: 'rgba(125,249,255,0.2)'
    }
  },
  {
    title: 'Yıldız Avcısı',
    genre: 'Aksiyon / Uzay',
    desc: 'Uzay gemini sür, düşman dalgalarını yok et.',
    href: 'yildiz-avcisi/',
    tags: ['tek', 'mobil', 'aksiyon'],
    icon: '🚀',
    colors: {
      bg: 'linear-gradient(135deg, #04031a, #1a0838)',
      accent: '#7df9ff',
      glow: 'rgba(180,78,255,0.18)',
      bar: 'linear-gradient(90deg, #7df9ff, #b44eff, #ff4f8a)',
      border: 'rgba(180,78,255,0.25)'
    }
  },
  {
    title: 'Uzay Kaçışı',
    genre: '3D Aksiyon',
    desc: 'Asteroitlerden kaç, halkalardan geç.',
    href: 'uzay-kacisi/',
    tags: ['tek', 'mobil', '3d', 'aksiyon'],
    icon: '🛸',
    colors: {
      bg: 'linear-gradient(135deg, #02020a, #1a0a3a)',
      accent: '#8effb6',
      glow: 'rgba(142,255,182,0.18)',
      bar: 'linear-gradient(90deg, #8effb6, #7df9ff, #b44eff)',
      border: 'rgba(142,255,182,0.2)'
    }
  },
  {
    title: 'Hafıza Bahçesi',
    genre: 'Bulmaca / Hafıza',
    desc: 'Hayvan kartlarını eşleştir, bahçeyi aç.',
    href: 'hafiza-bahcesi/',
    tags: ['tek', 'mobil', 'bulmaca'],
    icon: '🌻',
    colors: {
      bg: 'linear-gradient(135deg, #3a1a08, #5a2a18)',
      accent: '#f0a14a',
      glow: 'rgba(240,161,74,0.20)',
      bar: 'linear-gradient(90deg, #8acf6f, #f0a14a, #d65a4a)',
      border: 'rgba(240,161,74,0.25)'
    }
  },
  {
    title: 'Mini Mimar',
    genre: '3D Yaratıcılık',
    desc: 'Voxel bloklarla aklındakini inşa et.',
    href: 'mini-mimar/',
    tags: ['tek', 'mobil', '3d', 'rahat'],
    icon: '🏰',
    colors: {
      bg: 'linear-gradient(135deg, #3a2818, #1a2838)',
      accent: '#f0a14a',
      glow: 'rgba(240,161,74,0.20)',
      bar: 'linear-gradient(90deg, #4ec0e8, #f0a14a, #d65a4a)',
      border: 'rgba(240,161,74,0.25)'
    }
  },
  {
    title: 'Helezon',
    genre: '3D Arcade',
    desc: 'Kuleyi döndür, boşluklardan aşağı süzül.',
    href: 'helezon/',
    tags: ['tek', 'mobil', '3d', 'aksiyon'],
    icon: '🌀',
    colors: {
      bg: 'linear-gradient(135deg, #1a0530, #2a0a48)',
      accent: '#ff00ea',
      glow: 'rgba(255,0,234,0.22)',
      bar: 'linear-gradient(90deg, #ff00ea, #00f0ff, #fff700)',
      border: 'rgba(255,0,234,0.28)'
    }
  },
  {
    title: 'Simya',
    genre: 'Bulmaca / Keşif',
    desc: 'Dört elementi karıştır, yenilerini keşfet.',
    href: 'simya/',
    tags: ['tek', 'mobil', 'bulmaca', 'egitici'],
    icon: '⚗️',
    colors: {
      bg: 'linear-gradient(135deg, #1a1438, #2a1850)',
      accent: '#ffaa30',
      glow: 'rgba(255,170,48,0.22)',
      bar: 'linear-gradient(90deg, #ffaa30, #ff60a8, #b060ff)',
      border: 'rgba(255,170,48,0.25)'
    }
  },
  {
    title: 'Havai Fişek',
    genre: 'Festival / Rahatlatıcı',
    desc: 'Gece şehrinin üstünde havai fişek patlat.',
    href: 'havai-fisek/',
    tags: ['tek', 'mobil', 'rahat'],
    icon: '🎆',
    colors: {
      bg: 'linear-gradient(135deg, #1a0530, #3a0a50)',
      accent: '#ff60c8',
      glow: 'rgba(255,96,200,0.25)',
      bar: 'linear-gradient(90deg, #ff3d8a, #ffd700, #60d4ff, #b060ff)',
      border: 'rgba(255,96,200,0.3)'
    }
  },
  {
    title: 'Mermi Kesici',
    genre: '3D Aksiyon / Refleks',
    desc: 'Katanayla gelen mermileri havada ikiye böl.',
    href: 'mermi-kesici/',
    tags: ['tek', 'mobil', '3d', 'aksiyon'],
    icon: '⚔️',
    colors: {
      bg: 'linear-gradient(135deg, #0d0820, #1a0a1e)',
      accent: '#00f0ff',
      glow: 'rgba(0,240,255,0.20)',
      bar: 'linear-gradient(90deg, #00f0ff, #b44eff, #ff3d6e)',
      border: 'rgba(0,240,255,0.22)'
    }
  },
  {
    title: 'Süper Şef',
    genre: '3D Restoran / Yönetim',
    desc: 'Siparişleri yetiştir, restoranını büyüt.',
    href: 'super-sef/',
    tags: ['tek', 'mobil', '3d'],
    icon: '👨‍🍳',
    colors: {
      bg: 'linear-gradient(135deg, #2a1205, #3a1a0a)',
      accent: '#ffd24a',
      glow: 'rgba(255,210,74,0.22)',
      bar: 'linear-gradient(90deg, #e8402a, #ff7b29, #ffd24a)',
      border: 'rgba(255,210,74,0.25)'
    }
  },
   {
     title: 'Stickman Dövüş',
     genre: 'Aksiyon / Dövüş',
     desc: 'Silahını seç, son ayakta kalan sen ol.',
     href: 'stickman-dovus/',
     tags: ['iki', 'mobil', 'aksiyon'],
     icon: '🥊',
     colors: {
       bg: 'linear-gradient(135deg, #1a0606, #2a0a0a)',
       accent: '#ff3b3b',
       glow: 'rgba(255,59,59,0.22)',
       bar: 'linear-gradient(90deg, #ff3b3b, #ff8c2e, #ffd24a)',
       border: 'rgba(255,59,59,0.25)'
     }
   },
   {
     title: 'Roket Görevi',
     genre: '3D Simülasyon / Uzay',
     desc: 'Yıldız gemisindeki görevleri sırayla tamamla.',
     href: 'roket-ucusu/',
     tags: ['tek', 'mobil', '3d', 'egitici'],
     icon: '🛰️',
     colors: {
       bg: 'linear-gradient(135deg, #04030f, #0a0828)',
       accent: '#00f0ff',
       glow: 'rgba(0,240,255,0.22)',
       bar: 'linear-gradient(90deg, #00f0ff, #b44eff, #ff5e3a)',
       border: 'rgba(0,240,255,0.25)'
     }
   },
   {
     title: 'Bilgisayar Toplama',
     genre: '3D Eğitici / Bulmaca',
     desc: 'Kasayı aç, parçaları temizleyip tak, çalıştır.',
     href: 'bilgisayar-toplama/',
     tags: ['tek', 'mobil', '3d', 'egitici', 'bulmaca'],
     icon: '🖥️',
     colors: {
       bg: 'linear-gradient(135deg, #0a1f1a, #06140f)',
       accent: '#2bd9a0',
       glow: 'rgba(43,217,160,0.22)',
       bar: 'linear-gradient(90deg, #2bd9a0, #3da8ff, #ffd24a)',
       border: 'rgba(43,217,160,0.25)'
     }
   },
   {
    title: 'Tıkla Kazan',
    genre: 'Clicker / Eğlence',
    desc: 'Tıkladıkça kazan, yükseltmelerle hızlan.',
    href: 'tikla-kazan/',
    tags: ['tek', 'mobil', 'rahat'],
    icon: '🪙',
    colors: {
      bg: 'linear-gradient(135deg, #0a1f3a, #1a0a30)',
      accent: '#5db4ff',
      glow: 'rgba(93,180,255,0.22)',
      bar: 'linear-gradient(90deg, #3df07d, #5db4ff, #c98aff)',
      border: 'rgba(93,180,255,0.25)'
    }
  },
  {
    title: 'Uzay Ping-Pong',
    genre: '2 Kişilik / Arcade',
    desc: 'Topu kaçırma, yedi sayıyı ilk sen al.',
    href: 'uzay-pingpong/',
    tags: ['iki', 'mobil', 'aksiyon'],
    icon: '🏓',
    colors: {
      bg: 'linear-gradient(135deg, #04101f, #1a0722)',
      accent: '#00e5ff',
      glow: 'rgba(0,229,255,0.20)',
      bar: 'linear-gradient(90deg, #00e5ff, #ffffff, #ff3d9a)',
      border: 'rgba(0,229,255,0.22)'
    }
  },
  {
    title: 'Tank Savaşı',
    genre: '2 Kişilik / Aksiyon',
    desc: 'Duvarlardan seken mermilerle rakip tankı vur.',
    href: 'tank-savasi/',
    tags: ['iki', 'mobil', 'aksiyon'],
    icon: '🎯',
    colors: {
      bg: 'linear-gradient(135deg, #0a1a14, #241206)',
      accent: '#2ee6a0',
      glow: 'rgba(46,230,160,0.20)',
      bar: 'linear-gradient(90deg, #2ee6a0, #ffffff, #ff8a3d)',
      border: 'rgba(46,230,160,0.22)'
    }
  },
  {
    title: 'Uzay Sumo',
    genre: '2 Kişilik / Aksiyon',
    desc: 'Rakibini daralan arenadan dışarı it.',
    href: 'uzay-sumo/',
    tags: ['iki', 'mobil', 'aksiyon'],
    icon: '🤼',
    colors: {
      bg: 'linear-gradient(135deg, #2a2008, #10122e)',
      accent: '#ffc93c',
      glow: 'rgba(255,201,60,0.20)',
      bar: 'linear-gradient(90deg, #ffc93c, #ffffff, #6c8cff)',
      border: 'rgba(255,201,60,0.22)'
    }
  },
  {
    title: 'Neon Tron',
    genre: '2 Kişilik / Aksiyon',
    desc: 'Işık izi bırak, rakibini köşeye sıkıştır.',
    href: 'neon-tron/',
    tags: ['iki', 'mobil', 'aksiyon'],
    icon: '🏍️',
    colors: {
      bg: 'linear-gradient(135deg, #041a2e, #2a0630)',
      accent: '#00f0ff',
      glow: 'rgba(0,240,255,0.20)',
      bar: 'linear-gradient(90deg, #00f0ff, #ffffff, #ff2bd6)',
      border: 'rgba(0,240,255,0.22)'
    }
  },
  {
    title: '???',
    genre: 'Gizli / Arcade',
    desc: 'Bağlantı yok gibi görünüyor. İçeride üç oyun saklı.',
    href: 'baglanti-yok/',
    tags: ['tek', 'mobil', 'aksiyon'],
    icon: '📴',
    colors: {
      bg: 'linear-gradient(135deg, #1c1d20, #303134)',
      accent: '#9aa0a6',
      glow: 'rgba(154,160,166,0.20)',
      bar: 'linear-gradient(90deg, #9aa0a6, #ffffff, #5f6368)',
      border: 'rgba(154,160,166,0.22)'
    }
  },
  {
    title: 'Uzay Yolculuğu',
    genre: 'Macera / Eğitici',
    desc: 'Roketi fırlat, kuşları ve fırtınaları geç, atmosferden çık ve gideceğin gezegeni seç.',
    href: 'uzay-yolculugu/',
    tags: ['tek', 'mobil', 'aksiyon', 'egitici'],
    icon: '🚀',
    colors: {
      bg: 'linear-gradient(135deg, #061024, #17284f)',
      accent: '#4dd8ff',
      glow: 'rgba(77,216,255,0.20)',
      bar: 'linear-gradient(90deg, #4dd8ff, #a06bff, #ff8a3d)',
      border: 'rgba(77,216,255,0.22)'
    }
  },
  {
    title: 'Yörünge Düellosu',
    genre: 'Strateji / Düello',
    desc: 'Açıyı ve gücü seç, ateş et. Mermin gezegenlerin çekimiyle kıvrılır — 3 turu alan kazanır.',
    href: 'yorunge-duellosu/',
    tags: ['iki', 'mobil', 'bulmaca'],
    icon: '🪐',
    colors: {
      bg: 'linear-gradient(135deg, #0a0618, #2a1150)',
      accent: '#c084fc',
      glow: 'rgba(192,132,252,0.20)',
      bar: 'linear-gradient(90deg, #4de1ff, #c084fc, #ff6b9d)',
      border: 'rgba(192,132,252,0.22)'
    }
  },
  {
    title: 'Astro Blok',
    genre: 'Bulmaca / Arcade',
    desc: 'Düşen blokları döndürüp yerleştir, satırları temizle. Her 10 satırda hız artar.',
    href: 'astro-blok/',
    tags: ['tek', 'mobil', 'bulmaca'],
    icon: '🧱',
    colors: {
      bg: 'linear-gradient(135deg, #04050e, #141a3d)',
      accent: '#22e8f5',
      glow: 'rgba(34,232,245,0.18)',
      bar: 'linear-gradient(90deg, #22e8f5, #c084fc, #ffd93d)',
      border: 'rgba(34,232,245,0.20)'
    }
  },
  {
    title: 'Gezegen Yarışı',
    genre: 'Strateji / Yarış',
    desc: 'Zarı at, yakıtınla ayarla, solucan deliklerinden geç. 1-5 kişi, hedef gezegene ilk varan kazanır.',
    href: 'gezegen-yarisi/',
    tags: ['iki', 'tek', 'mobil'],
    icon: '🛸',
    colors: {
      bg: 'linear-gradient(135deg, #05061a, #1b1b5c)',
      accent: '#4de1ff',
      glow: 'rgba(77,225,255,0.20)',
      bar: 'linear-gradient(90deg, #4de1ff, #a78bfa, #ff5cf0)',
      border: 'rgba(77,225,255,0.22)'
    }
  }
];
