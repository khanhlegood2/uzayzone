(function (global) {
  "use strict";

  const STORAGE_KEY = "uzayzone-language";
  const DEFAULT_LANGUAGE = "vi";

  const LANGUAGES = [
    { code: "vi", label: "Tiếng Việt", dir: "ltr" },
    { code: "en", label: "English", dir: "ltr" },
    { code: "tr", label: "Türkçe", dir: "ltr" },
    { code: "es", label: "Español", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" },
    { code: "de", label: "Deutsch", dir: "ltr" },
    { code: "pt", label: "Português", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "zh", label: "中文", dir: "ltr" },
    { code: "ja", label: "日本語", dir: "ltr" },
    { code: "ko", label: "한국어", dir: "ltr" },
    { code: "ar", label: "العربية", dir: "rtl" }
  ];

  const TEXT = {
    vi: {
      ui: {
        pageTitle: "Uzay Zone - Cổng trò chơi",
        logoAlt: "Uzay Zone — Cổng trò chơi",
        language: "Ngôn ngữ",
        threeD: "3D",
        languageChanged: "Đã chọn ngôn ngữ: {language}",
        news: "TIN TỨC",
        new: "MỚI",
        leaderboard: "BẢNG XẾP HẠNG",
        feedback: "PHẢN HỒI & GỢI Ý",
        searchPlaceholder: "Tìm trò chơi… (ví dụ: giả kim)",
        searchLabel: "Tìm trò chơi",
        clearSearch: "Xóa tìm kiếm",
        categories: "Thể loại trò chơi",
        all: "Tất cả",
        twoPlus: "2+ người",
        single: "Một người",
        mobile: "Di động",
        action: "Hành động",
        puzzle: "Giải đố",
        educational: "Giáo dục",
        relaxing: "Thư giãn",
        searching: "ĐANG TÌM KIẾM",
        searchingSub: "Đang quét các trò chơi trong thiên hà…",
        notFound: "KHÔNG TÌM THẤY TRÒ CHƠI",
        noResults: "Không có kết quả cho “{query}”. Thử từ khóa khác — tên, thể loại hoặc mô tả trò chơi đều được tìm kiếm. 🚀",
        emptyCategory: "Nhóm này chưa có trò chơi. Hãy quay lại sau hoặc khám phá thể loại khác! 🚀",
        found: "Có {count} trò chơi",
        play: "CHƠI →"
      },
      genres: {
        puzzle: "Giải đố", arcade: "Arcade", strategy: "Chiến thuật", educational: "Giáo dục",
        action: "Hành động", space: "Không gian", memory: "Trí nhớ", creative: "Sáng tạo",
        discovery: "Khám phá", festival: "Lễ hội", relaxing: "Thư giãn", reflex: "Phản xạ",
        restaurant: "Nhà hàng", management: "Quản lý", fighting: "Đối kháng", simulation: "Mô phỏng",
        clicker: "Clicker", fun: "Vui vẻ", multiplayer: "Nhiều người", hidden: "Bí mật",
        adventure: "Phiêu lưu", duel: "Đấu tay đôi", race: "Đua"
      },
      games: {
        "kibrit-oyunu/": ["Thử Thách Que Diêm", ["puzzle"], "Di chuyển que diêm để đạt số mục tiêu."],
        "neonball/": ["NEONBALL", ["arcade"], "Phá toàn bộ gạch trên sân bằng quả bóng neon."],
        "xox/": ["XOX", ["strategy"], "Người đầu tiên xếp ba quân cờ thẳng hàng sẽ thắng."],
        "araba-yarisi/": ["Đua Xe Kiến Thức", ["educational", "arcade"], "Lái xe và trả lời đúng các câu hỏi xuất hiện."],
        "araba-patlatma/": ["Đâm Xe", ["action", "arcade"], "Chạm vào xe và phá hủy chúng bằng bảy vũ khí khác nhau."],
        "kule-yigini/": ["Tháp Khối", ["arcade"], "Căn chỉnh các khối đang di chuyển để xếp chồng lên nhau."],
        "yildiz-avcisi/": ["Săn Sao", ["action", "space"], "Lái tàu không gian và tiêu diệt các đợt tấn công của kẻ địch."],
        "uzay-kacisi/": ["Thoát Khỏi Không Gian", ["action"], "Tránh thiên thạch và bay qua các vòng xoáy."],
        "hafiza-bahcesi/": ["Khu Vườn Trí Nhớ", ["puzzle", "memory"], "Ghép các thẻ động vật để mở khu vườn."],
        "mini-mimar/": ["Kiến Trúc Sư Nhỏ", ["creative"], "Xây dựng mọi thứ bạn tưởng tượng bằng các khối voxel."],
        "helezon/": ["Xoắn Ốc", ["arcade"], "Xoay tháp và trượt xuống qua các khoảng trống."],
        "simya/": ["Giả Kim Thuật", ["puzzle", "discovery"], "Trộn bốn nguyên tố cơ bản và khám phá những nguyên tố mới."],
        "havai-fisek/": ["Pháo Hoa", ["festival", "relaxing"], "Bắn pháo hoa trên bầu trời thành phố về đêm."],
        "mermi-kesici/": ["Chém Đạn", ["action", "reflex"], "Dùng katana chém đôi những viên đạn đang lao tới giữa không trung."],
        "super-sef/": ["Siêu Đầu Bếp", ["restaurant", "management"], "Hoàn thành đơn hàng và mở rộng nhà hàng của bạn."],
        "stickman-dovus/": ["Đấu Võ Stickman", ["action", "fighting"], "Chọn vũ khí và trở thành người cuối cùng đứng vững."],
        "roket-ucusu/": ["Nhiệm Vụ Tên Lửa", ["simulation", "space"], "Hoàn thành lần lượt các nhiệm vụ trên tàu sao."],
        "bilgisayar-toplama/": ["Lắp Ráp Máy Tính", ["educational", "puzzle"], "Mở vỏ máy, làm sạch và lắp các linh kiện rồi khởi động."],
        "tikla-kazan/": ["Bấm Kiếm Tiền", ["clicker", "fun"], "Nhấn chuột để kiếm phần thưởng và tăng tốc bằng nâng cấp."],
        "uzay-pingpong/": ["Bóng Bàn Vũ Trụ", ["multiplayer", "arcade"], "Đừng để lỡ bóng; hãy là người đầu tiên ghi bảy điểm."],
        "tank-savasi/": ["Chiến Tranh Xe Tăng", ["multiplayer", "action"], "Bắn trúng xe tăng đối thủ bằng đạn nảy khỏi tường."],
        "uzay-sumo/": ["Sumo Vũ Trụ", ["multiplayer", "action"], "Đẩy đối thủ ra khỏi đấu trường đang thu hẹp."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Để lại vệt sáng và dồn đối thủ vào góc."],
        "baglanti-yok/": ["Mất Kết Nối", ["hidden", "arcade"], "Có vẻ như kết nối bị ngắt. Bên trong có ba trò chơi bí ẩn."],
        "uzay-yolculugu/": ["Du Hành Vũ Trụ", ["adventure", "educational"], "Phóng tên lửa, vượt qua chim và bão, rời khí quyển rồi chọn hành tinh đến."],
        "yorunge-duellosu/": ["Đấu Trường Quỹ Đạo", ["strategy", "duel"], "Chọn góc và lực bắn. Đạn sẽ cong theo lực hút của các hành tinh — ai thắng ba vòng sẽ chiến thắng."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Xoay và đặt các khối rơi, xóa hàng. Mỗi 10 hàng, tốc độ tăng."],
        "gezegen-yarisi/": ["Đua Hành Tinh", ["strategy", "race"], "Tung xúc xắc, dùng nhiên liệu, đi qua lỗ giun. 1–5 người; người đầu tiên đến hành tinh đích sẽ thắng."]
      }
    },

    en: {
      ui: {
        pageTitle: "Uzay Zone - Game Portal",
        logoAlt: "Uzay Zone — Game Portal",
        language: "Language",
        threeD: "3D",
        languageChanged: "Language selected: {language}",
        news: "NEWS",
        new: "NEW",
        leaderboard: "LEADERBOARD",
        feedback: "FEEDBACK & SUGGESTIONS",
        searchPlaceholder: "Search games… (e.g. alchemy)",
        searchLabel: "Search games",
        clearSearch: "Clear search",
        categories: "Game categories",
        all: "All",
        twoPlus: "2+ players",
        single: "Single player",
        mobile: "Mobile",
        action: "Action",
        puzzle: "Puzzle",
        educational: "Educational",
        relaxing: "Relaxing",
        searching: "SEARCHING",
        searchingSub: "Scanning the galaxy for games…",
        notFound: "NO GAMES FOUND",
        noResults: "No results for “{query}”. Try another word — we search game titles, genres and descriptions. 🚀",
        emptyCategory: "There are no games in this group yet. Check back soon or explore another category! 🚀",
        found: "{count} games found",
        play: "PLAY →"
      },
      genres: {
        puzzle: "Puzzle", arcade: "Arcade", strategy: "Strategy", educational: "Educational",
        action: "Action", space: "Space", memory: "Memory", creative: "Creative",
        discovery: "Discovery", festival: "Festival", relaxing: "Relaxing", reflex: "Reflex",
        restaurant: "Restaurant", management: "Management", fighting: "Fighting", simulation: "Simulation",
        clicker: "Clicker", fun: "Fun", multiplayer: "Multiplayer", hidden: "Hidden",
        adventure: "Adventure", duel: "Duel", race: "Racing"
      },
      games: {
        "kibrit-oyunu/": ["Match Mayhem", ["puzzle"], "Move the matches to reach the target number."],
        "neonball/": ["NEONBALL", ["arcade"], "Break every brick on the field with the neon ball."],
        "xox/": ["XOX", ["strategy"], "Be the first to line up three pieces to win."],
        "araba-yarisi/": ["Quiz Racer", ["educational", "arcade"], "Drive the car and answer each question correctly."],
        "araba-patlatma/": ["Car Smash", ["action", "arcade"], "Click cars and smash them with seven different weapons."],
        "kule-yigini/": ["Tower Stack", ["arcade"], "Align the moving blocks as you stack them."],
        "yildiz-avcisi/": ["Star Hunter", ["action", "space"], "Pilot your spaceship and destroy enemy waves."],
        "uzay-kacisi/": ["Space Escape", ["action"], "Dodge asteroids and fly through the rings."],
        "hafiza-bahcesi/": ["Memory Garden", ["puzzle", "memory"], "Match the animal cards to unlock the garden."],
        "mini-mimar/": ["Mini Architect", ["creative"], "Build anything you imagine with voxel blocks."],
        "helezon/": ["Helix", ["arcade"], "Rotate the tower and descend through the gaps."],
        "simya/": ["Alchemy", ["puzzle", "discovery"], "Mix the four basic elements to discover new ones."],
        "havai-fisek/": ["Fireworks", ["festival", "relaxing"], "Launch fireworks above the city at night."],
        "mermi-kesici/": ["Bullet Slice", ["action", "reflex"], "Slice incoming bullets in half mid-air with your katana."],
        "super-sef/": ["Super Chef", ["restaurant", "management"], "Fulfill orders and grow your restaurant."],
        "stickman-dovus/": ["Stickman Fight", ["action", "fighting"], "Choose your weapon and be the last one standing."],
        "roket-ucusu/": ["Rocket Mission", ["simulation", "space"], "Complete the starship's missions one by one."],
        "bilgisayar-toplama/": ["Build a PC", ["educational", "puzzle"], "Open the case, clean and install the parts, then power it on."],
        "tikla-kazan/": ["Click to Earn", ["clicker", "fun"], "Click to earn and speed up with upgrades."],
        "uzay-pingpong/": ["Space Ping-Pong", ["multiplayer", "arcade"], "Don't miss the ball; be the first to score seven points."],
        "tank-savasi/": ["Tank Battle", ["multiplayer", "action"], "Hit the enemy tank with shots that bounce off walls."],
        "uzay-sumo/": ["Space Sumo", ["multiplayer", "action"], "Push your rival out of the shrinking arena."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Leave a light trail and trap your rival in a corner."],
        "baglanti-yok/": ["No Connection", ["hidden", "arcade"], "Looks like there's no connection. Three secret games are hidden inside."],
        "uzay-yolculugu/": ["Space Journey", ["adventure", "educational"], "Launch the rocket, pass birds and storms, leave the atmosphere and choose your destination planet."],
        "yorunge-duellosu/": ["Orbital Duel", ["strategy", "duel"], "Choose your angle and power. Shots curve with planetary gravity — win three rounds to take the match."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Rotate and place falling blocks to clear lines. Every 10 lines, the speed increases."],
        "gezegen-yarisi/": ["Planet Race", ["strategy", "race"], "Roll the dice, manage fuel and pass wormholes. For 1–5 players; first to the destination planet wins."]
      }
    },

    tr: {
      ui: {
        pageTitle: "Uzay Zone - Oyun Portalı",
        logoAlt: "Uzay Zone — Oyun Portalı",
        language: "Dil",
        threeD: "3D",
        languageChanged: "Seçilen dil: {language}",
        news: "HABERLER",
        new: "YENİ",
        leaderboard: "SKOR TABLOSU",
        feedback: "ŞİKAYET VE ÖNERİ",
        searchPlaceholder: "Oyun ara…  (örn. simya)",
        searchLabel: "Oyun ara",
        clearSearch: "Aramayı temizle",
        categories: "Oyun kategorileri",
        all: "Tümü",
        twoPlus: "2+ Kişilik",
        single: "Tek Kişilik",
        mobile: "Mobil",
        action: "Aksiyon",
        puzzle: "Bulmaca",
        educational: "Eğitici",
        relaxing: "Rahatlatıcı",
        searching: "ARANIYOR",
        searchingSub: "Galakside oyunlar taranıyor…",
        notFound: "HİÇBİR OYUN BULUNAMADI",
        noResults: "“{query}” için sonuç yok. Farklı bir kelime dene — oyun adı, türü ya da açıklamasında arıyoruz. 🚀",
        emptyCategory: "Bu grupta şimdilik oyun yok. Yakında ekleyeceğiz — başka bir kategoriye göz at! 🚀",
        found: "{count} oyun bulundu",
        play: "OYNA →"
      },
      genres: {
        puzzle: "Bulmaca", arcade: "Arcade", strategy: "Strateji", educational: "Eğitici",
        action: "Aksiyon", space: "Uzay", memory: "Hafıza", creative: "Yaratıcılık",
        discovery: "Keşif", festival: "Festival", relaxing: "Rahatlatıcı", reflex: "Refleks",
        restaurant: "Restoran", management: "Yönetim", fighting: "Dövüş", simulation: "Simülasyon",
        clicker: "Clicker", fun: "Eğlence", multiplayer: "Çok Oyunculu", hidden: "Gizli",
        adventure: "Macera", duel: "Düello", race: "Yarış"
      },
      games: {
        "kibrit-oyunu/": ["Çöp Cümbüşü", ["puzzle"], "Kibritleri oynatarak hedef sayıya ulaş."],
        "neonball/": ["NEONBALL", ["arcade"], "Neon topla sahadaki tüm tuğlaları kır."],
        "xox/": ["XOX", ["strategy"], "Üç taşı yan yana getiren kazanır."],
        "araba-yarisi/": ["Bilgi Yarışı", ["educational", "arcade"], "Arabayı sür, çıkan soruları doğru cevapla."],
        "araba-patlatma/": ["Araba Patlatma", ["action", "arcade"], "Arabalara tıkla, yedi farklı silahla patlat."],
        "kule-yigini/": ["Kule Yığını", ["arcade"], "Hareket eden blokları üst üste hizala."],
        "yildiz-avcisi/": ["Yıldız Avcısı", ["action", "space"], "Uzay gemini sür, düşman dalgalarını yok et."],
        "uzay-kacisi/": ["Uzay Kaçışı", ["action"], "Asteroitlerden kaç, halkalardan geç."],
        "hafiza-bahcesi/": ["Hafıza Bahçesi", ["puzzle", "memory"], "Hayvan kartlarını eşleştir, bahçeyi aç."],
        "mini-mimar/": ["Mini Mimar", ["creative"], "Voxel bloklarla aklındakini inşa et."],
        "helezon/": ["Helezon", ["arcade"], "Kuleyi döndür, boşluklardan aşağı süzül."],
        "simya/": ["Simya", ["puzzle", "discovery"], "Dört elementi karıştır, yenilerini keşfet."],
        "havai-fisek/": ["Havai Fişek", ["festival", "relaxing"], "Gece şehrinin üstünde havai fişek patlat."],
        "mermi-kesici/": ["Mermi Kesici", ["action", "reflex"], "Katanayla gelen mermileri havada ikiye böl."],
        "super-sef/": ["Süper Şef", ["restaurant", "management"], "Siparişleri yetiştir, restoranını büyüt."],
        "stickman-dovus/": ["Stickman Dövüş", ["action", "fighting"], "Silahını seç, son ayakta kalan sen ol."],
        "roket-ucusu/": ["Roket Görevi", ["simulation", "space"], "Yıldız gemisindeki görevleri sırayla tamamla."],
        "bilgisayar-toplama/": ["Bilgisayar Toplama", ["educational", "puzzle"], "Kasayı aç, parçaları temizleyip tak, çalıştır."],
        "tikla-kazan/": ["Tıkla Kazan", ["clicker", "fun"], "Tıkladıkça kazan, yükseltmelerle hızlan."],
        "uzay-pingpong/": ["Uzay Ping-Pong", ["multiplayer", "arcade"], "Topu kaçırma, yedi sayıyı ilk sen al."],
        "tank-savasi/": ["Tank Savaşı", ["multiplayer", "action"], "Duvarlardan seken mermilerle rakip tankı vur."],
        "uzay-sumo/": ["Uzay Sumo", ["multiplayer", "action"], "Rakibini daralan arenadan dışarı it."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Işık izi bırak, rakibini köşeye sıkıştır."],
        "baglanti-yok/": ["Bağlantı Yok", ["hidden", "arcade"], "Bağlantı yok gibi görünüyor. İçeride üç oyun saklı."],
        "uzay-yolculugu/": ["Uzay Yolculuğu", ["adventure", "educational"], "Roketi fırlat, kuşları ve fırtınaları geç, atmosferden çık ve gideceğin gezegeni seç."],
        "yorunge-duellosu/": ["Yörünge Düellosu", ["strategy", "duel"], "Açıyı ve gücü seç, ateş et. Mermin gezegenlerin çekimiyle kıvrılır — 3 turu alan kazanır."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Düşen blokları döndürüp yerleştir, satırları temizle. Her 10 satırda hız artar."],
        "gezegen-yarisi/": ["Gezegen Yarışı", ["strategy", "race"], "Zarı at, yakıtınla ayarla, solucan deliklerinden geç. 1-5 kişi, hedef gezegene ilk varan kazanır."]
      }
    },

    es: {
      ui: {
        pageTitle: "Uzay Zone - Portal de Juegos",
        logoAlt: "Uzay Zone — Portal de Juegos",
        language: "Idioma",
        threeD: "3D",
        languageChanged: "Idioma seleccionado: {language}",
        news: "NOTICIAS",
        new: "NUEVO",
        leaderboard: "CLASIFICACIÓN",
        feedback: "COMENTARIOS Y SUGERENCIAS",
        searchPlaceholder: "Buscar juegos… (p. ej. alquimia)",
        searchLabel: "Buscar juegos",
        clearSearch: "Borrar búsqueda",
        categories: "Categorías de juegos",
        all: "Todos",
        twoPlus: "2+ jugadores",
        single: "Un jugador",
        mobile: "Móvil",
        action: "Acción",
        puzzle: "Puzle",
        educational: "Educativos",
        relaxing: "Relajantes",
        searching: "BUSCANDO",
        searchingSub: "Explorando juegos por la galaxia…",
        notFound: "NO SE ENCONTRARON JUEGOS",
        noResults: "No hay resultados para “{query}”. Prueba otra palabra; buscamos en nombres, géneros y descripciones. 🚀",
        emptyCategory: "Este grupo aún no tiene juegos. ¡Vuelve pronto o explora otra categoría! 🚀",
        found: "{count} juegos encontrados",
        play: "JUGAR →"
      },
      genres: {
        puzzle: "Puzle", arcade: "Arcade", strategy: "Estrategia", educational: "Educativo",
        action: "Acción", space: "Espacio", memory: "Memoria", creative: "Creativo",
        discovery: "Exploración", festival: "Festival", relaxing: "Relajante", reflex: "Reflejos",
        restaurant: "Restaurante", management: "Gestión", fighting: "Lucha", simulation: "Simulación",
        clicker: "Clicker", fun: "Diversión", multiplayer: "Multijugador", hidden: "Oculto",
        adventure: "Aventura", duel: "Duelo", race: "Carrera"
      },
      games: {
        "kibrit-oyunu/": ["Caos de Cerillas", ["puzzle"], "Mueve las cerillas para alcanzar el número objetivo."],
        "neonball/": ["NEONBALL", ["arcade"], "Rompe todos los ladrillos del campo con la bola de neón."],
        "xox/": ["XOX", ["strategy"], "Consigue alinear tres fichas antes que tu rival."],
        "araba-yarisi/": ["Carrera de Preguntas", ["educational", "arcade"], "Conduce el coche y responde correctamente las preguntas."],
        "araba-patlatma/": ["Destruye Coches", ["action", "arcade"], "Haz clic en los coches y destrúyelos con siete armas diferentes."],
        "kule-yigini/": ["Torre de Bloques", ["arcade"], "Alinea los bloques en movimiento para apilarlos."],
        "yildiz-avcisi/": ["Cazador de Estrellas", ["action", "space"], "Pilota tu nave y destruye las oleadas enemigas."],
        "uzay-kacisi/": ["Escape Espacial", ["action"], "Esquiva asteroides y atraviesa los anillos."],
        "hafiza-bahcesi/": ["Jardín de Memoria", ["puzzle", "memory"], "Empareja las cartas de animales para abrir el jardín."],
        "mini-mimar/": ["Mini Arquitecto", ["creative"], "Construye lo que imagines con bloques voxel."],
        "helezon/": ["Hélice", ["arcade"], "Gira la torre y desciende por los huecos."],
        "simya/": ["Alquimia", ["puzzle", "discovery"], "Mezcla los cuatro elementos básicos y descubre otros nuevos."],
        "havai-fisek/": ["Fuegos Artificiales", ["festival", "relaxing"], "Lanza fuegos artificiales sobre la ciudad de noche."],
        "mermi-kesici/": ["Corta Balas", ["action", "reflex"], "Corta por la mitad las balas en el aire con tu katana."],
        "super-sef/": ["Super Chef", ["restaurant", "management"], "Completa los pedidos y haz crecer tu restaurante."],
        "stickman-dovus/": ["Lucha de Stickman", ["action", "fighting"], "Elige tu arma y sé el último en pie."],
        "roket-ucusu/": ["Misión Cohete", ["simulation", "space"], "Completa una a una las misiones de la nave."],
        "bilgisayar-toplama/": ["Monta tu PC", ["educational", "puzzle"], "Abre la caja, limpia e instala las piezas y enciéndelo."],
        "tikla-kazan/": ["Clic para Ganar", ["clicker", "fun"], "Haz clic para ganar y acelera con mejoras."],
        "uzay-pingpong/": ["Ping-Pong Espacial", ["multiplayer", "arcade"], "No dejes escapar la pelota; consigue siete puntos primero."],
        "tank-savasi/": ["Batalla de Tanques", ["multiplayer", "action"], "Golpea al tanque rival con disparos que rebotan en las paredes."],
        "uzay-sumo/": ["Sumo Espacial", ["multiplayer", "action"], "Empuja a tu rival fuera de la arena que se reduce."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Deja un rastro de luz y acorrala a tu rival."],
        "baglanti-yok/": ["Sin Conexión", ["hidden", "arcade"], "Parece que no hay conexión. Hay tres juegos secretos dentro."],
        "uzay-yolculugu/": ["Viaje Espacial", ["adventure", "educational"], "Lanza el cohete, supera pájaros y tormentas, sal de la atmósfera y elige tu planeta."],
        "yorunge-duellosu/": ["Duelo Orbital", ["strategy", "duel"], "Elige el ángulo y la fuerza. Las balas se curvan con la gravedad de los planetas: gana tres rondas."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Gira y coloca los bloques que caen para completar líneas. Cada 10 líneas aumenta la velocidad."],
        "gezegen-yarisi/": ["Carrera de Planetas", ["strategy", "race"], "Tira el dado, gestiona el combustible y cruza agujeros de gusano. De 1 a 5 jugadores; gana quien llegue primero."]
      }
    },

    fr: {
      ui: {
        pageTitle: "Uzay Zone - Portail de Jeux",
        logoAlt: "Uzay Zone — Portail de Jeux",
        language: "Langue",
        threeD: "3D",
        languageChanged: "Langue sélectionnée : {language}",
        news: "ACTUALITÉS",
        new: "NOUVEAU",
        leaderboard: "CLASSEMENT",
        feedback: "AVIS ET SUGGESTIONS",
        searchPlaceholder: "Rechercher un jeu… (ex. alchimie)",
        searchLabel: "Rechercher un jeu",
        clearSearch: "Effacer la recherche",
        categories: "Catégories de jeux",
        all: "Tout",
        twoPlus: "2+ joueurs",
        single: "Solo",
        mobile: "Mobile",
        action: "Action",
        puzzle: "Puzzle",
        educational: "Éducatif",
        relaxing: "Relaxants",
        searching: "RECHERCHE",
        searchingSub: "Exploration de jeux dans la galaxie…",
        notFound: "AUCUN JEU TROUVÉ",
        noResults: "Aucun résultat pour “{query}”. Essayez un autre mot ; la recherche couvre les titres, genres et descriptions. 🚀",
        emptyCategory: "Ce groupe n'a pas encore de jeux. Revenez bientôt ou explorez une autre catégorie ! 🚀",
        found: "{count} jeux trouvés",
        play: "JOUER →"
      },
      genres: {
        puzzle: "Puzzle", arcade: "Arcade", strategy: "Stratégie", educational: "Éducatif",
        action: "Action", space: "Espace", memory: "Mémoire", creative: "Créatif",
        discovery: "Découverte", festival: "Festival", relaxing: "Relaxant", reflex: "Réflexes",
        restaurant: "Restaurant", management: "Gestion", fighting: "Combat", simulation: "Simulation",
        clicker: "Clicker", fun: "Amusement", multiplayer: "Multijoueur", hidden: "Caché",
        adventure: "Aventure", duel: "Duel", race: "Course"
      },
      games: {
        "kibrit-oyunu/": ["Chaos d’Allumettes", ["puzzle"], "Déplacez les allumettes pour atteindre le nombre cible."],
        "neonball/": ["NEONBALL", ["arcade"], "Cassez toutes les briques du terrain avec la bille néon."],
        "xox/": ["XOX", ["strategy"], "Alignez trois pièces avant votre adversaire."],
        "araba-yarisi/": ["Course-Quiz", ["educational", "arcade"], "Pilotez la voiture et répondez correctement aux questions."],
        "araba-patlatma/": ["Démolition Auto", ["action", "arcade"], "Cliquez sur les voitures et détruisez-les avec sept armes différentes."],
        "kule-yigini/": ["Tour de Blocs", ["arcade"], "Alignez les blocs mobiles pour les empiler."],
        "yildiz-avcisi/": ["Chasseur d’Étoiles", ["action", "space"], "Pilotez votre vaisseau et détruisez les vagues ennemies."],
        "uzay-kacisi/": ["Évasion Spatiale", ["action"], "Évitez les astéroïdes et traversez les anneaux."],
        "hafiza-bahcesi/": ["Jardin de Mémoire", ["puzzle", "memory"], "Associez les cartes d’animaux pour ouvrir le jardin."],
        "mini-mimar/": ["Mini Architecte", ["creative"], "Construisez ce que vous imaginez avec des blocs voxel."],
        "helezon/": ["Hélice", ["arcade"], "Faites tourner la tour et descendez par les ouvertures."],
        "simya/": ["Alchimie", ["puzzle", "discovery"], "Mélangez les quatre éléments de base pour en découvrir de nouveaux."],
        "havai-fisek/": ["Feux d’Artifice", ["festival", "relaxing"], "Lancez des feux d’artifice au-dessus de la ville la nuit."],
        "mermi-kesici/": ["Coupe-Balles", ["action", "reflex"], "Coupez les balles en plein vol avec votre katana."],
        "super-sef/": ["Super Chef", ["restaurant", "management"], "Honorez les commandes et développez votre restaurant."],
        "stickman-dovus/": ["Combat de Stickman", ["action", "fighting"], "Choisissez votre arme et soyez le dernier debout."],
        "roket-ucusu/": ["Mission Fusée", ["simulation", "space"], "Terminez les missions du vaisseau spatial une par une."],
        "bilgisayar-toplama/": ["Monte ton PC", ["educational", "puzzle"], "Ouvrez le boîtier, nettoyez et installez les pièces, puis allumez-le."],
        "tikla-kazan/": ["Clique pour Gagner", ["clicker", "fun"], "Cliquez pour gagner et accélérez avec des améliorations."],
        "uzay-pingpong/": ["Ping-Pong Spatial", ["multiplayer", "arcade"], "Ne laissez pas passer la balle et marquez sept points en premier."],
        "tank-savasi/": ["Bataille de Tanks", ["multiplayer", "action"], "Touchez le tank ennemi avec des tirs qui rebondissent sur les murs."],
        "uzay-sumo/": ["Sumo Spatial", ["multiplayer", "action"], "Poussez votre adversaire hors de l’arène qui rétrécit."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Laissez une traînée lumineuse et coincez votre rival."],
        "baglanti-yok/": ["Hors Connexion", ["hidden", "arcade"], "On dirait une absence de connexion. Trois jeux secrets sont cachés à l’intérieur."],
        "uzay-yolculugu/": ["Voyage Spatial", ["adventure", "educational"], "Lancez la fusée, évitez oiseaux et tempêtes, quittez l’atmosphère et choisissez votre planète."],
        "yorunge-duellosu/": ["Duel Orbital", ["strategy", "duel"], "Choisissez l’angle et la puissance. Les tirs courbent avec la gravité des planètes — gagnez trois manches."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Tournez et placez les blocs pour effacer des lignes. Toutes les 10 lignes, la vitesse augmente."],
        "gezegen-yarisi/": ["Course des Planètes", ["strategy", "race"], "Lancez le dé, gérez le carburant et traversez les trous de ver. 1 à 5 joueurs ; le premier arrivé gagne."]
      }
    },

    de: {
      ui: {
        pageTitle: "Uzay Zone - Spieleportal",
        logoAlt: "Uzay Zone — Spieleportal",
        language: "Sprache",
        threeD: "3D",
        languageChanged: "Ausgewählte Sprache: {language}",
        news: "NACHRICHTEN",
        new: "NEU",
        leaderboard: "BESTENLISTE",
        feedback: "BESCHWERDEN & VORSCHLÄGE",
        searchPlaceholder: "Spiele suchen… (z. B. Alchemie)",
        searchLabel: "Spiele suchen",
        clearSearch: "Suche löschen",
        categories: "Spielkategorien",
        all: "Alle",
        twoPlus: "2+ Spieler",
        single: "Einzelspieler",
        mobile: "Mobil",
        action: "Action",
        puzzle: "Rätsel",
        educational: "Lernspiele",
        relaxing: "Entspannend",
        searching: "SUCHE",
        searchingSub: "Spiele in der Galaxie werden durchsucht…",
        notFound: "KEINE SPIELE GEFUNDEN",
        noResults: "Keine Ergebnisse für „{query}“. Versuche ein anderes Wort – wir suchen in Titeln, Genres und Beschreibungen. 🚀",
        emptyCategory: "Diese Gruppe hat noch keine Spiele. Schau bald wieder vorbei oder entdecke eine andere Kategorie! 🚀",
        found: "{count} Spiele gefunden",
        play: "SPIELEN →"
      },
      genres: {
        puzzle: "Rätsel", arcade: "Arcade", strategy: "Strategie", educational: "Lernspiel",
        action: "Action", space: "Weltraum", memory: "Gedächtnis", creative: "Kreativ",
        discovery: "Entdeckung", festival: "Festival", relaxing: "Entspannend", reflex: "Reflexe",
        restaurant: "Restaurant", management: "Management", fighting: "Kampf", simulation: "Simulation",
        clicker: "Clicker", fun: "Spaß", multiplayer: "Mehrspieler", hidden: "Versteckt",
        adventure: "Abenteuer", duel: "Duell", race: "Rennen"
      },
      games: {
        "kibrit-oyunu/": ["Streichholz-Chaos", ["puzzle"], "Bewege die Streichhölzer, um die Zielzahl zu erreichen."],
        "neonball/": ["NEONBALL", ["arcade"], "Zerstöre alle Steine auf dem Feld mit dem Neonball."],
        "xox/": ["XOX", ["strategy"], "Bring drei Steine in eine Reihe, um zu gewinnen."],
        "araba-yarisi/": ["Wissensrennen", ["educational", "arcade"], "Fahre das Auto und beantworte die Fragen richtig."],
        "araba-patlatma/": ["Autos Zerstören", ["action", "arcade"], "Klicke Autos an und zerstöre sie mit sieben verschiedenen Waffen."],
        "kule-yigini/": ["Blockturm", ["arcade"], "Richte die beweglichen Blöcke beim Stapeln aus."],
        "yildiz-avcisi/": ["Sternenjäger", ["action", "space"], "Steuere dein Raumschiff und zerstöre die Angriffswellen."],
        "uzay-kacisi/": ["Weltraumflucht", ["action"], "Weiche Asteroiden aus und fliege durch die Ringe."],
        "hafiza-bahcesi/": ["Gedächtnisgarten", ["puzzle", "memory"], "Finde Tierkarten-Paare und öffne den Garten."],
        "mini-mimar/": ["Mini-Architekt", ["creative"], "Baue mit Voxelblöcken alles, was du dir vorstellst."],
        "helezon/": ["Helix", ["arcade"], "Drehe den Turm und gleite durch die Lücken nach unten."],
        "simya/": ["Alchemie", ["puzzle", "discovery"], "Mische die vier Grundelemente und entdecke neue."],
        "havai-fisek/": ["Feuerwerk", ["festival", "relaxing"], "Zünde Feuerwerk über der nächtlichen Stadt."],
        "mermi-kesici/": ["Kugeln Schneiden", ["action", "reflex"], "Halbierte anfliegende Kugeln mit deinem Katana in der Luft."],
        "super-sef/": ["Superkoch", ["restaurant", "management"], "Erledige Bestellungen und erweitere dein Restaurant."],
        "stickman-dovus/": ["Stickman-Kampf", ["action", "fighting"], "Wähle deine Waffe und sei der Letzte, der steht."],
        "roket-ucusu/": ["Raketenmission", ["simulation", "space"], "Erledige die Missionen des Sternenschiffs nacheinander."],
        "bilgisayar-toplama/": ["PC Zusammenbauen", ["educational", "puzzle"], "Öffne das Gehäuse, reinige und baue die Teile ein und starte den PC."],
        "tikla-kazan/": ["Klick zum Gewinnen", ["clicker", "fun"], "Klicke, um zu verdienen, und steigere mit Upgrades dein Tempo."],
        "uzay-pingpong/": ["Weltraum-Ping-Pong", ["multiplayer", "arcade"], "Lass den Ball nicht vorbei und erziele zuerst sieben Punkte."],
        "tank-savasi/": ["Panzerschlacht", ["multiplayer", "action"], "Triff den gegnerischen Panzer mit Schüssen, die von Wänden abprallen."],
        "uzay-sumo/": ["Weltraum-Sumo", ["multiplayer", "action"], "Drücke deinen Gegner aus der schrumpfenden Arena."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Hinterlasse eine Lichtspur und treibe deinen Gegner in die Enge."],
        "baglanti-yok/": ["Keine Verbindung", ["hidden", "arcade"], "Sieht nach keiner Verbindung aus. Darin sind drei geheime Spiele versteckt."],
        "uzay-yolculugu/": ["Weltraumreise", ["adventure", "educational"], "Starte die Rakete, passiere Vögel und Stürme, verlasse die Atmosphäre und wähle deinen Planeten."],
        "yorunge-duellosu/": ["Orbitalduell", ["strategy", "duel"], "Wähle Winkel und Kraft. Schüsse krümmen sich durch die Schwerkraft der Planeten — gewinne drei Runden."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Drehe und platziere fallende Blöcke, um Reihen zu löschen. Alle 10 Reihen wird es schneller."],
        "gezegen-yarisi/": ["Planetenrennen", ["strategy", "race"], "Würfle, verwalte Treibstoff und passiere Wurmlöcher. 1–5 Spieler; wer zuerst den Zielplaneten erreicht, gewinnt."]
      }
    },

    pt: {
      ui: {
        pageTitle: "Uzay Zone - Portal de Jogos",
        logoAlt: "Uzay Zone — Portal de Jogos",
        language: "Idioma",
        threeD: "3D",
        languageChanged: "Idioma selecionado: {language}",
        news: "NOTÍCIAS",
        new: "NOVO",
        leaderboard: "CLASSIFICAÇÃO",
        feedback: "RECLAMAÇÕES E SUGESTÕES",
        searchPlaceholder: "Buscar jogos… (ex. alquimia)",
        searchLabel: "Buscar jogos",
        clearSearch: "Limpar busca",
        categories: "Categorias de jogos",
        all: "Todos",
        twoPlus: "2+ jogadores",
        single: "Um jogador",
        mobile: "Mobile",
        action: "Ação",
        puzzle: "Quebra-cabeça",
        educational: "Educativos",
        relaxing: "Relaxantes",
        searching: "BUSCANDO",
        searchingSub: "Explorando jogos pela galáxia…",
        notFound: "NENHUM JOGO ENCONTRADO",
        noResults: "Nenhum resultado para “{query}”. Tente outra palavra — buscamos em nomes, gêneros e descrições. 🚀",
        emptyCategory: "Este grupo ainda não tem jogos. Volte em breve ou explore outra categoria! 🚀",
        found: "{count} jogos encontrados",
        play: "JOGAR →"
      },
      genres: {
        puzzle: "Quebra-cabeça", arcade: "Arcade", strategy: "Estratégia", educational: "Educativo",
        action: "Ação", space: "Espaço", memory: "Memória", creative: "Criativo",
        discovery: "Descoberta", festival: "Festival", relaxing: "Relaxante", reflex: "Reflexos",
        restaurant: "Restaurante", management: "Gestão", fighting: "Luta", simulation: "Simulação",
        clicker: "Clicker", fun: "Diversão", multiplayer: "Multijogador", hidden: "Oculto",
        adventure: "Aventura", duel: "Duelo", race: "Corrida"
      },
      games: {
        "kibrit-oyunu/": ["Caos de Palitos", ["puzzle"], "Mova os palitos para alcançar o número alvo."],
        "neonball/": ["NEONBALL", ["arcade"], "Quebre todos os tijolos do campo com a bola de neon."],
        "xox/": ["XOX", ["strategy"], "Seja o primeiro a alinhar três peças."],
        "araba-yarisi/": ["Corrida do Quiz", ["educational", "arcade"], "Dirija o carro e responda corretamente às perguntas."],
        "araba-patlatma/": ["Destruição de Carros", ["action", "arcade"], "Clique nos carros e destrua-os com sete armas diferentes."],
        "kule-yigini/": ["Torre de Blocos", ["arcade"], "Alinhe os blocos em movimento para empilhá-los."],
        "yildiz-avcisi/": ["Caçador de Estrelas", ["action", "space"], "Pilote sua nave e destrua as ondas de inimigos."],
        "uzay-kacisi/": ["Fuga Espacial", ["action"], "Desvie dos asteroides e voe pelos anéis."],
        "hafiza-bahcesi/": ["Jardim da Memória", ["puzzle", "memory"], "Combine as cartas de animais para abrir o jardim."],
        "mini-mimar/": ["Mini Arquiteto", ["creative"], "Construa o que imaginar com blocos voxel."],
        "helezon/": ["Hélice", ["arcade"], "Gire a torre e desça pelas aberturas."],
        "simya/": ["Alquimia", ["puzzle", "discovery"], "Misture os quatro elementos básicos e descubra novos."],
        "havai-fisek/": ["Fogos de Artifício", ["festival", "relaxing"], "Lance fogos de artifício sobre a cidade à noite."],
        "mermi-kesici/": ["Cortar Balas", ["action", "reflex"], "Corte as balas ao meio no ar com sua katana."],
        "super-sef/": ["Super Chef", ["restaurant", "management"], "Complete os pedidos e expanda seu restaurante."],
        "stickman-dovus/": ["Luta de Stickman", ["action", "fighting"], "Escolha sua arma e seja o último de pé."],
        "roket-ucusu/": ["Missão Foguete", ["simulation", "space"], "Complete as missões da nave estelar uma a uma."],
        "bilgisayar-toplama/": ["Monte seu PC", ["educational", "puzzle"], "Abra o gabinete, limpe e instale as peças e ligue o PC."],
        "tikla-kazan/": ["Clique para Ganhar", ["clicker", "fun"], "Clique para ganhar e acelere com melhorias."],
        "uzay-pingpong/": ["Ping-Pong Espacial", ["multiplayer", "arcade"], "Não perca a bola; seja o primeiro a marcar sete pontos."],
        "tank-savasi/": ["Batalha de Tanques", ["multiplayer", "action"], "Acerte o tanque inimigo com tiros que ricocheteiam nas paredes."],
        "uzay-sumo/": ["Sumo Espacial", ["multiplayer", "action"], "Empurre o rival para fora da arena que está encolhendo."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Deixe um rastro de luz e encurrale o rival."],
        "baglanti-yok/": ["Sem Conexão", ["hidden", "arcade"], "Parece que não há conexão. Há três jogos secretos escondidos aqui."],
        "uzay-yolculugu/": ["Jornada Espacial", ["adventure", "educational"], "Lance o foguete, passe por pássaros e tempestades, saia da atmosfera e escolha seu planeta."],
        "yorunge-duellosu/": ["Duelo Orbital", ["strategy", "duel"], "Escolha o ângulo e a força. Os tiros curvam com a gravidade dos planetas — vença três rodadas."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Gire e posicione os blocos para limpar linhas. A cada 10 linhas, a velocidade aumenta."],
        "gezegen-yarisi/": ["Corrida de Planetas", ["strategy", "race"], "Role o dado, gerencie o combustível e atravesse buracos de minhoca. 1–5 jogadores; quem chegar primeiro vence."]
      }
    },

    ru: {
      ui: {
        pageTitle: "Uzay Zone - Игровой портал",
        logoAlt: "Uzay Zone — Игровой портал",
        language: "Язык",
        threeD: "3D",
        languageChanged: "Выбран язык: {language}",
        news: "НОВОСТИ",
        new: "НОВИНКА",
        leaderboard: "РЕЙТИНГ",
        feedback: "ЖАЛОБЫ И ПРЕДЛОЖЕНИЯ",
        searchPlaceholder: "Найти игру… (например, алхимия)",
        searchLabel: "Найти игру",
        clearSearch: "Очистить поиск",
        categories: "Категории игр",
        all: "Все",
        twoPlus: "2+ игрока",
        single: "Один игрок",
        mobile: "Мобильные",
        action: "Экшен",
        puzzle: "Головоломки",
        educational: "Обучающие",
        relaxing: "Расслабляющие",
        searching: "ПОИСК",
        searchingSub: "Ищем игры в галактике…",
        notFound: "ИГРЫ НЕ НАЙДЕНЫ",
        noResults: "Ничего не найдено для «{query}». Попробуйте другое слово — мы ищем в названиях, жанрах и описаниях. 🚀",
        emptyCategory: "В этой группе пока нет игр. Загляните позже или выберите другую категорию! 🚀",
        found: "Найдено игр: {count}",
        play: "ИГРАТЬ →"
      },
      genres: {
        puzzle: "Головоломка", arcade: "Аркада", strategy: "Стратегия", educational: "Обучающая",
        action: "Экшен", space: "Космос", memory: "Память", creative: "Творчество",
        discovery: "Исследование", festival: "Праздник", relaxing: "Расслабление", reflex: "Рефлексы",
        restaurant: "Ресторан", management: "Управление", fighting: "Бой", simulation: "Симулятор",
        clicker: "Кликер", fun: "Веселье", multiplayer: "Мультиплеер", hidden: "Секретное",
        adventure: "Приключение", duel: "Дуэль", race: "Гонка"
      },
      games: {
        "kibrit-oyunu/": ["Хаос со спичками", ["puzzle"], "Перемещайте спички, чтобы получить нужное число."],
        "neonball/": ["NEONBALL", ["arcade"], "Разбейте все блоки на поле неоновым мячом."],
        "xox/": ["XOX", ["strategy"], "Выигрывает тот, кто первым соберёт три фишки в ряд."],
        "araba-yarisi/": ["Гонка знаний", ["educational", "arcade"], "Управляйте машиной и правильно отвечайте на вопросы."],
        "araba-patlatma/": ["Уничтожение машин", ["action", "arcade"], "Нажимайте на машины и уничтожайте их семью видами оружия."],
        "kule-yigini/": ["Башня из блоков", ["arcade"], "Выравнивайте движущиеся блоки, складывая их в башню."],
        "yildiz-avcisi/": ["Охотник за звёздами", ["action", "space"], "Управляйте космическим кораблём и уничтожайте волны врагов."],
        "uzay-kacisi/": ["Космический побег", ["action"], "Уклоняйтесь от астероидов и пролетайте через кольца."],
        "hafiza-bahcesi/": ["Сад памяти", ["puzzle", "memory"], "Находите пары карточек с животными, чтобы открыть сад."],
        "mini-mimar/": ["Мини-архитектор", ["creative"], "Стройте что угодно из воксельных блоков."],
        "helezon/": ["Спираль", ["arcade"], "Вращайте башню и спускайтесь через проёмы."],
        "simya/": ["Алхимия", ["puzzle", "discovery"], "Соединяйте четыре стихии и открывайте новые."],
        "havai-fisek/": ["Фейерверк", ["festival", "relaxing"], "Запускайте фейерверки над ночным городом."],
        "mermi-kesici/": ["Разрезка пуль", ["action", "reflex"], "Разрубайте летящие пули катаной пополам в воздухе."],
        "super-sef/": ["Супер-повар", ["restaurant", "management"], "Выполняйте заказы и развивайте свой ресторан."],
        "stickman-dovus/": ["Драка стикменов", ["action", "fighting"], "Выберите оружие и останьтесь последним на ногах."],
        "roket-ucusu/": ["Ракетная миссия", ["simulation", "space"], "Последовательно выполняйте задания на звёздном корабле."],
        "bilgisayar-toplama/": ["Сборка компьютера", ["educational", "puzzle"], "Откройте корпус, очистите и установите детали, затем включите."],
        "tikla-kazan/": ["Кликер", ["clicker", "fun"], "Нажимайте, чтобы зарабатывать, и ускоряйтесь улучшениями."],
        "uzay-pingpong/": ["Космический пинг-понг", ["multiplayer", "arcade"], "Не пропустите мяч и первым наберите семь очков."],
        "tank-savasi/": ["Танковый бой", ["multiplayer", "action"], "Попадите по вражескому танку выстрелами, отскакивающими от стен."],
        "uzay-sumo/": ["Космическое сумо", ["multiplayer", "action"], "Вытолкните соперника за пределы сужающейся арены."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "Оставляйте световой след и зажимайте соперника в углу."],
        "baglanti-yok/": ["Нет соединения", ["hidden", "arcade"], "Похоже, соединения нет. Внутри спрятаны три секретные игры."],
        "uzay-yolculugu/": ["Космическое путешествие", ["adventure", "educational"], "Запускайте ракету, проходите сквозь птиц и бури, покидайте атмосферу и выбирайте планету."],
        "yorunge-duellosu/": ["Орбитальная дуэль", ["strategy", "duel"], "Выбирайте угол и силу. Снаряды искривляются под действием гравитации планет — победите в трёх раундах."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "Вращайте падающие блоки и заполняйте линии. Каждые 10 линий скорость растёт."],
        "gezegen-yarisi/": ["Гонка планет", ["strategy", "race"], "Бросайте кубик, управляйте топливом и проходите через червоточины. 1–5 игроков; первым доберитесь до планеты."]
      }
    },

    zh: {
      ui: {
        pageTitle: "Uzay Zone - 游戏门户",
        logoAlt: "Uzay Zone — 游戏门户",
        language: "语言",
        threeD: "3D",
        languageChanged: "已选择语言：{language}",
        news: "新闻",
        new: "新",
        leaderboard: "排行榜",
        feedback: "投诉与建议",
        searchPlaceholder: "搜索游戏…（例如：炼金术）",
        searchLabel: "搜索游戏",
        clearSearch: "清除搜索",
        categories: "游戏分类",
        all: "全部",
        twoPlus: "2+ 人",
        single: "单人",
        mobile: "手机",
        action: "动作",
        puzzle: "解谜",
        educational: "教育",
        relaxing: "休闲",
        searching: "正在搜索",
        searchingSub: "正在银河中寻找游戏…",
        notFound: "未找到游戏",
        noResults: "没有找到“{query}”的结果。试试其他关键词——名称、类型和描述均可搜索。🚀",
        emptyCategory: "此分类暂时没有游戏。请稍后再来或探索其他分类！🚀",
        found: "找到 {count} 款游戏",
        play: "开始游戏 →"
      },
      genres: {
        puzzle: "解谜", arcade: "街机", strategy: "策略", educational: "教育",
        action: "动作", space: "太空", memory: "记忆", creative: "创造",
        discovery: "探索", festival: "节日", relaxing: "休闲", reflex: "反应",
        restaurant: "餐厅", management: "经营", fighting: "战斗", simulation: "模拟",
        clicker: "点击", fun: "娱乐", multiplayer: "多人", hidden: "隐藏",
        adventure: "冒险", duel: "对决", race: "竞速"
      },
      games: {
        "kibrit-oyunu/": ["火柴挑战", ["puzzle"], "移动火柴，达到目标数字。"],
        "neonball/": ["NEONBALL", ["arcade"], "用霓虹球击碎场上的所有砖块。"],
        "xox/": ["XOX", ["strategy"], "率先将三枚棋子连成一线者获胜。"],
        "araba-yarisi/": ["知识赛车", ["educational", "arcade"], "驾驶赛车，并正确回答出现的问题。"],
        "araba-patlatma/": ["汽车粉碎", ["action", "arcade"], "点击汽车，用七种不同武器将其炸毁。"],
        "kule-yigini/": ["方块高塔", ["arcade"], "移动并对齐方块，将它们层层堆叠。"],
        "yildiz-avcisi/": ["星际猎手", ["action", "space"], "驾驶宇宙飞船，消灭一波波敌人。"],
        "uzay-kacisi/": ["太空逃脱", ["action"], "躲避小行星，穿越光环。"],
        "hafiza-bahcesi/": ["记忆花园", ["puzzle", "memory"], "配对动物卡片，解锁花园。"],
        "mini-mimar/": ["迷你建筑师", ["creative"], "用体素方块搭建你想象中的一切。"],
        "helezon/": ["螺旋塔", ["arcade"], "旋转高塔，从缺口向下滑动。"],
        "simya/": ["炼金术", ["puzzle", "discovery"], "组合四种基本元素，发现新的元素。"],
        "havai-fisek/": ["烟花", ["festival", "relaxing"], "在夜晚的城市上空绽放烟花。"],
        "mermi-kesici/": ["子弹切割", ["action", "reflex"], "用武士刀将在空中飞来的子弹劈成两半。"],
        "super-sef/": ["超级厨师", ["restaurant", "management"], "完成订单，发展你的餐厅。"],
        "stickman-dovus/": ["火柴人战斗", ["action", "fighting"], "选择武器，成为最后站着的胜利者。"],
        "roket-ucusu/": ["火箭任务", ["simulation", "space"], "依次完成星舰上的各项任务。"],
        "bilgisayar-toplama/": ["电脑组装", ["educational", "puzzle"], "打开机箱，清理并安装零件，然后开机。"],
        "tikla-kazan/": ["点击赚钱", ["clicker", "fun"], "点击赚取奖励，通过升级加速。"],
        "uzay-pingpong/": ["太空乒乓", ["multiplayer", "arcade"], "不要漏接球，率先获得七分。"],
        "tank-savasi/": ["坦克大战", ["multiplayer", "action"], "利用墙面反弹的炮弹击中敌方坦克。"],
        "uzay-sumo/": ["太空相扑", ["multiplayer", "action"], "将对手推出不断缩小的竞技场。"],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "留下光轨，把对手逼入角落。"],
        "baglanti-yok/": ["无连接", ["hidden", "arcade"], "看起来没有网络连接。里面藏着三款神秘游戏。"],
        "uzay-yolculugu/": ["太空之旅", ["adventure", "educational"], "发射火箭，穿过鸟群和风暴，离开大气层并选择目的地星球。"],
        "yorunge-duellosu/": ["轨道对决", ["strategy", "duel"], "选择角度和力度。炮弹会受行星引力影响而弯曲——赢得三回合即可获胜。"],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "旋转并放置下落的方块，消除横行。每消除 10 行，速度提升。"],
        "gezegen-yarisi/": ["星球赛跑", ["strategy", "race"], "掷骰子、管理燃料并穿越虫洞。1–5 人游戏，最先到达目标星球者获胜。"]
      }
    },

    ja: {
      ui: {
        pageTitle: "Uzay Zone - ゲームポータル",
        logoAlt: "Uzay Zone — ゲームポータル",
        language: "言語",
        threeD: "3D",
        languageChanged: "選択した言語：{language}",
        news: "ニュース",
        new: "新着",
        leaderboard: "ランキング",
        feedback: "苦情・提案",
        searchPlaceholder: "ゲームを検索…（例：錬金術）",
        searchLabel: "ゲームを検索",
        clearSearch: "検索をクリア",
        categories: "ゲームカテゴリー",
        all: "すべて",
        twoPlus: "2人以上",
        single: "1人用",
        mobile: "モバイル",
        action: "アクション",
        puzzle: "パズル",
        educational: "教育",
        relaxing: "リラックス",
        searching: "検索中",
        searchingSub: "銀河のゲームを探しています…",
        notFound: "ゲームが見つかりません",
        noResults: "“{query}”の結果はありません。別のキーワードを試してください。名前・ジャンル・説明から検索できます。🚀",
        emptyCategory: "このグループにはまだゲームがありません。また来るか、別のカテゴリーを見てみましょう！🚀",
        found: "{count}件のゲームが見つかりました",
        play: "プレイ →"
      },
      genres: {
        puzzle: "パズル", arcade: "アーケード", strategy: "ストラテジー", educational: "教育",
        action: "アクション", space: "宇宙", memory: "記憶", creative: "クリエイティブ",
        discovery: "探索", festival: "フェスティバル", relaxing: "リラックス", reflex: "反射神経",
        restaurant: "レストラン", management: "経営", fighting: "ファイト", simulation: "シミュレーション",
        clicker: "クリッカー", fun: "エンタメ", multiplayer: "マルチプレイ", hidden: "隠し",
        adventure: "アドベンチャー", duel: "デュエル", race: "レース"
      },
      games: {
        "kibrit-oyunu/": ["マッチ・カオス", ["puzzle"], "マッチを動かして目標の数字を作ろう。"],
        "neonball/": ["NEONBALL", ["arcade"], "ネオンボールですべてのブロックを壊そう。"],
        "xox/": ["XOX", ["strategy"], "3つのコマを先に並べた方が勝ち。"],
        "araba-yarisi/": ["クイズレーサー", ["educational", "arcade"], "車を運転して、出題される質問に正解しよう。"],
        "araba-patlatma/": ["カースマッシュ", ["action", "arcade"], "車をクリックし、7種類の武器で破壊しよう。"],
        "kule-yigini/": ["ブロックタワー", ["arcade"], "動くブロックを合わせて積み上げよう。"],
        "yildiz-avcisi/": ["スターハンター", ["action", "space"], "宇宙船を操縦し、敵の波を撃破しよう。"],
        "uzay-kacisi/": ["スペースエスケープ", ["action"], "小惑星を避け、リングをくぐり抜けよう。"],
        "hafiza-bahcesi/": ["メモリーガーデン", ["puzzle", "memory"], "どうぶつカードを合わせて庭を開こう。"],
        "mini-mimar/": ["ミニ建築家", ["creative"], "ボクセルブロックで想像したものを作ろう。"],
        "helezon/": ["ヘリックス", ["arcade"], "塔を回転させ、隙間をすり抜けて降りよう。"],
        "simya/": ["アルケミー", ["puzzle", "discovery"], "4つの基本元素を混ぜて、新しい元素を見つけよう。"],
        "havai-fisek/": ["花火", ["festival", "relaxing"], "夜の街の上空に花火を打ち上げよう。"],
        "mermi-kesici/": ["ブレットスライス", ["action", "reflex"], "刀で飛んでくる弾を空中で真っ二つにしよう。"],
        "super-sef/": ["スーパーシェフ", ["restaurant", "management"], "注文をさばいて、レストランを大きくしよう。"],
        "stickman-dovus/": ["スティックマン・ファイト", ["action", "fighting"], "武器を選び、最後まで立っていた者になろう。"],
        "roket-ucusu/": ["ロケットミッション", ["simulation", "space"], "宇宙船のミッションを順番にクリアしよう。"],
        "bilgisayar-toplama/": ["PC組み立て", ["educational", "puzzle"], "ケースを開け、パーツを掃除して取り付け、電源を入れよう。"],
        "tikla-kazan/": ["クリッカー", ["clicker", "fun"], "クリックで稼ぎ、アップグレードで加速しよう。"],
        "uzay-pingpong/": ["スペースピンポン", ["multiplayer", "arcade"], "ボールを逃さず、先に7点を取ろう。"],
        "tank-savasi/": ["タンクバトル", ["multiplayer", "action"], "壁で跳ね返る弾で敵の戦車を撃とう。"],
        "uzay-sumo/": ["スペース相撲", ["multiplayer", "action"], "縮小するリングの外に相手を押し出そう。"],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "光の軌跡を残し、相手を隅に追い込もう。"],
        "baglanti-yok/": ["接続なし", ["hidden", "arcade"], "接続がないみたい。中には3つの秘密のゲームが隠れているよ。"],
        "uzay-yolculugu/": ["宇宙旅行", ["adventure", "educational"], "ロケットを飛ばし、鳥や嵐を越えて大気圏を抜け、行き先の惑星を選ぼう。"],
        "yorunge-duellosu/": ["オービット・デュエル", ["strategy", "duel"], "角度と力を選ぼう。弾は惑星の重力で曲がり、3ラウンドを制した方が勝ち。"],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "落ちるブロックを回転させて配置し、ラインを消そう。10ラインごとに速度が上がるよ。"],
        "gezegen-yarisi/": ["プラネットレース", ["strategy", "race"], "サイコロを振り、燃料を管理し、ワームホールを抜けよう。1〜5人、目的地の惑星に一番早く着いた人の勝ち。"]
      }
    },

    ko: {
      ui: {
        pageTitle: "Uzay Zone - 게임 포털",
        logoAlt: "Uzay Zone — 게임 포털",
        language: "언어",
        threeD: "3D",
        languageChanged: "선택한 언어: {language}",
        news: "뉴스",
        new: "새 소식",
        leaderboard: "순위표",
        feedback: "불만 및 제안",
        searchPlaceholder: "게임 검색… (예: 연금술)",
        searchLabel: "게임 검색",
        clearSearch: "검색 지우기",
        categories: "게임 카테고리",
        all: "전체",
        twoPlus: "2인 이상",
        single: "1인용",
        mobile: "모바일",
        action: "액션",
        puzzle: "퍼즐",
        educational: "교육",
        relaxing: "편안한",
        searching: "검색 중",
        searchingSub: "은하계에서 게임을 찾는 중…",
        notFound: "게임을 찾을 수 없습니다",
        noResults: "“{query}”에 대한 결과가 없습니다. 다른 검색어를 시도해 보세요. 이름, 장르, 설명에서 검색합니다. 🚀",
        emptyCategory: "이 그룹에는 아직 게임이 없습니다. 곧 다시 방문하거나 다른 카테고리를 살펴보세요! 🚀",
        found: "{count}개의 게임을 찾았습니다",
        play: "플레이 →"
      },
      genres: {
        puzzle: "퍼즐", arcade: "아케이드", strategy: "전략", educational: "교육",
        action: "액션", space: "우주", memory: "기억", creative: "창작",
        discovery: "탐험", festival: "축제", relaxing: "편안한", reflex: "반사 신경",
        restaurant: "레스토랑", management: "경영", fighting: "싸움", simulation: "시뮬레이션",
        clicker: "클리커", fun: "재미", multiplayer: "멀티플레이", hidden: "숨겨진",
        adventure: "모험", duel: "결투", race: "레이싱"
      },
      games: {
        "kibrit-oyunu/": ["성냥 카오스", ["puzzle"], "성냥을 움직여 목표 숫자를 만드세요."],
        "neonball/": ["NEONBALL", ["arcade"], "네온 공으로 필드의 모든 벽돌을 부수세요."],
        "xox/": ["XOX", ["strategy"], "세 개의 말을 먼저 일직선으로 놓으면 승리합니다."],
        "araba-yarisi/": ["퀴즈 레이서", ["educational", "arcade"], "자동차를 운전하고 나타나는 질문에 맞게 답하세요."],
        "araba-patlatma/": ["자동차 파괴", ["action", "arcade"], "자동차를 클릭하고 일곱 가지 무기로 파괴하세요."],
        "kule-yigini/": ["블록 타워", ["arcade"], "움직이는 블록을 맞춰 쌓아 올리세요."],
        "yildiz-avcisi/": ["스타 헌터", ["action", "space"], "우주선을 조종하고 적의 공격 파도를 물리치세요."],
        "uzay-kacisi/": ["우주 탈출", ["action"], "소행성을 피하고 고리를 통과하세요."],
        "hafiza-bahcesi/": ["기억의 정원", ["puzzle", "memory"], "동물 카드를 짝지어 정원을 열어 보세요."],
        "mini-mimar/": ["미니 건축가", ["creative"], "복셀 블록으로 상상하는 모든 것을 건설하세요."],
        "helezon/": ["나선", ["arcade"], "탑을 회전시켜 틈으로 미끄러져 내려가세요."],
        "simya/": ["연금술", ["puzzle", "discovery"], "네 가지 기본 원소를 섞어 새로운 원소를 발견하세요."],
        "havai-fisek/": ["불꽃놀이", ["festival", "relaxing"], "밤의 도시 위에서 불꽃놀이를 터뜨리세요."],
        "mermi-kesici/": ["총알 베기", ["action", "reflex"], "카타나로 날아오는 총알을 공중에서 두 동강 내세요."],
        "super-sef/": ["슈퍼 셰프", ["restaurant", "management"], "주문을 처리하고 레스토랑을 성장시키세요."],
        "stickman-dovus/": ["스틱맨 싸움", ["action", "fighting"], "무기를 선택하고 마지막까지 서 있는 사람이 되세요."],
        "roket-ucusu/": ["로켓 임무", ["simulation", "space"], "우주선의 임무를 하나씩 완료하세요."],
        "bilgisayar-toplama/": ["PC 조립", ["educational", "puzzle"], "케이스를 열고 부품을 청소해 장착한 뒤 전원을 켜세요."],
        "tikla-kazan/": ["클릭해 보상 받기", ["clicker", "fun"], "클릭해 보상을 얻고 업그레이드로 속도를 높이세요."],
        "uzay-pingpong/": ["우주 탁구", ["multiplayer", "arcade"], "공을 놓치지 말고 먼저 7점을 획득하세요."],
        "tank-savasi/": ["탱크 전쟁", ["multiplayer", "action"], "벽에서 튕기는 포격으로 적 탱크를 맞히세요."],
        "uzay-sumo/": ["우주 스모", ["multiplayer", "action"], "좁아지는 아레나 밖으로 상대를 밀어내세요."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "빛의 궤적을 남기고 상대를 모서리로 몰아가세요."],
        "baglanti-yok/": ["연결 없음", ["hidden", "arcade"], "연결이 없는 것 같습니다. 안에 세 가지 비밀 게임이 숨겨져 있습니다."],
        "uzay-yolculugu/": ["우주 여행", ["adventure", "educational"], "로켓을 쏘고 새와 폭풍을 지나 대기권을 벗어나 목적지 행성을 선택하세요."],
        "yorunge-duellosu/": ["궤도 결투", ["strategy", "duel"], "각도와 힘을 선택하세요. 탄환은 행성의 중력으로 휘어지며 3라운드를 이기면 승리합니다."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "떨어지는 블록을 회전시켜 놓고 줄을 지우세요. 10줄마다 속도가 빨라집니다."],
        "gezegen-yarisi/": ["행성 경주", ["strategy", "race"], "주사위를 굴리고 연료를 관리하며 웜홀을 통과하세요. 1~5명 중 목표 행성에 먼저 도착하면 승리합니다."]
      }
    },

    ar: {
      ui: {
        pageTitle: "Uzay Zone - بوابة الألعاب",
        logoAlt: "Uzay Zone — بوابة الألعاب",
        language: "اللغة",
        threeD: "3D",
        languageChanged: "اللغة المحددة: {language}",
        news: "الأخبار",
        new: "جديد",
        leaderboard: "لوحة المتصدرين",
        feedback: "الشكاوى والاقتراحات",
        searchPlaceholder: "ابحث عن لعبة… (مثال: الكيمياء)",
        searchLabel: "ابحث عن لعبة",
        clearSearch: "مسح البحث",
        categories: "فئات الألعاب",
        all: "الكل",
        twoPlus: "لاعبان أو أكثر",
        single: "لاعب واحد",
        mobile: "الجوال",
        action: "أكشن",
        puzzle: "ألغاز",
        educational: "تعليمية",
        relaxing: "مريحة",
        searching: "جارٍ البحث",
        searchingSub: "نبحث عن ألعاب في المجرة…",
        notFound: "لم يتم العثور على ألعاب",
        noResults: "لا توجد نتائج لـ “{query}”. جرّب كلمة أخرى — نبحث في الأسماء والأنواع والأوصاف. 🚀",
        emptyCategory: "لا توجد ألعاب في هذه المجموعة بعد. عد قريبًا أو استكشف فئة أخرى! 🚀",
        found: "تم العثور على {count} لعبة",
        play: "العب →"
      },
      genres: {
        puzzle: "ألغاز", arcade: "أركيد", strategy: "استراتيجية", educational: "تعليمية",
        action: "أكشن", space: "فضاء", memory: "ذاكرة", creative: "إبداع",
        discovery: "استكشاف", festival: "مهرجان", relaxing: "مريحة", reflex: "ردود فعل",
        restaurant: "مطعم", management: "إدارة", fighting: "قتال", simulation: "محاكاة",
        clicker: "نقر", fun: "مرح", multiplayer: "متعدد اللاعبين", hidden: "مخفي",
        adventure: "مغامرة", duel: "مبارزة", race: "سباق"
      },
      games: {
        "kibrit-oyunu/": ["فوضى أعواد الكبريت", ["puzzle"], "حرّك أعواد الكبريت للوصول إلى الرقم المطلوب."],
        "neonball/": ["NEONBALL", ["arcade"], "حطّم جميع الطوب في الملعب بالكرة النيونية."],
        "xox/": ["XOX", ["strategy"], "اكسب بأن تكون أول من يصطف ثلاثة قطع في خط واحد."],
        "araba-yarisi/": ["سباق المعرفة", ["educational", "arcade"], "قُد السيارة وأجب عن الأسئلة الظاهرة إجابة صحيحة."],
        "araba-patlatma/": ["تحطيم السيارات", ["action", "arcade"], "انقر على السيارات وحطّمها بسبعة أسلحة مختلفة."],
        "kule-yigini/": ["برج المكعبات", ["arcade"], "حاذِ المكعبات المتحركة أثناء تكديسها."],
        "yildiz-avcisi/": ["صائد النجوم", ["action", "space"], "قُد مركبتك الفضائية ودمّر موجات الأعداء."],
        "uzay-kacisi/": ["الهروب الفضائي", ["action"], "تجنّب الكويكبات وحلّق عبر الحلقات."],
        "hafiza-bahcesi/": ["حديقة الذاكرة", ["puzzle", "memory"], "طابِق بطاقات الحيوانات لفتح الحديقة."],
        "mini-mimar/": ["المهندس المصغر", ["creative"], "ابنِ أي شيء تتخيله بمكعبات الفوكسل."],
        "helezon/": ["الحلزون", ["arcade"], "أدِر البرج وانزلق عبر الفجوات."],
        "simya/": ["الكيمياء", ["puzzle", "discovery"], "امزج العناصر الأساسية الأربعة لتكتشف عناصر جديدة."],
        "havai-fisek/": ["الألعاب النارية", ["festival", "relaxing"], "أطلق الألعاب النارية فوق المدينة ليلًا."],
        "mermi-kesici/": ["تقطيع الرصاص", ["action", "reflex"], "اقطع الرصاص القادم إلى نصفين في الهواء بسيف الكاتانا."],
        "super-sef/": ["الشيف الخارق", ["restaurant", "management"], "أكمل الطلبات ووسّع مطعمك."],
        "stickman-dovus/": ["قتال الرجل العصي", ["action", "fighting"], "اختر سلاحك وكن آخر من يقف."],
        "roket-ucusu/": ["مهمة الصاروخ", ["simulation", "space"], "أكمل مهام المركبة النجمية واحدة تلو الأخرى."],
        "bilgisayar-toplama/": ["تجميع الكمبيوتر", ["educational", "puzzle"], "افتح الصندوق ونظّف القطع وركّبها ثم شغّل الحاسوب."],
        "tikla-kazan/": ["نقر وكسب", ["clicker", "fun"], "انقر لكسب المكافآت وسرّع وتيرتك بالترقيات."],
        "uzay-pingpong/": ["تنس الطاولة الفضائي", ["multiplayer", "arcade"], "لا تفوّت الكرة وكن أول من يسجل سبع نقاط."],
        "tank-savasi/": ["معركة الدبابات", ["multiplayer", "action"], "أصب دبابة العدو بقذائف ترتد عن الجدران."],
        "uzay-sumo/": ["سومو الفضاء", ["multiplayer", "action"], "ادفع خصمك خارج الساحة التي تضيق."],
        "neon-tron/": ["Neon Tron", ["multiplayer", "action"], "اترك أثرًا ضوئيًا واحصر خصمك في زاوية."],
        "baglanti-yok/": ["لا يوجد اتصال", ["hidden", "arcade"], "يبدو أنه لا يوجد اتصال. توجد ثلاثة ألعاب سرية مخفية في الداخل."],
        "uzay-yolculugu/": ["رحلة فضائية", ["adventure", "educational"], "أطلق الصاروخ وتجاوز الطيور والعواصف واترك الغلاف الجوي واختر كوكبك المقصد."],
        "yorunge-duellosu/": ["مبارزة مدارية", ["strategy", "duel"], "اختر الزاوية والقوة. تنحني الطلقات بجاذبية الكواكب — الفائز بثلاث جولات يفوز بالمباراة."],
        "astro-blok/": ["Astro Blok", ["puzzle", "arcade"], "أدِر الكتل المتساقطة وضعها لمسح الصفوف. تزداد السرعة كل 10 صفوف."],
        "gezegen-yarisi/": ["سباق الكواكب", ["strategy", "race"], "ارمِ النرد وأدِر الوقود واعبر الثقوب الدودية. لـ 1–5 لاعبين؛ أول من يصل إلى الكوكب الهدف يفوز."]
      }
    }
  };

  const WIDGET_TEXT = {
    vi: {
      supportButton: "HỖ TRỢ", supportAria: "Hỗ trợ nhà phát triển", supportTitle: "HỖ TRỢ NHÀ PHÁT TRIỂN",
      login: "ĐĂNG NHẬP", changeNickname: "Đổi biệt danh", setPassword: "Đặt mật khẩu", logout: "Đăng xuất",
      hello: "Xin chào,", chooseNickname: "Chọn biệt danh", close: "Đóng", accountOfflineTitle: "TÀI KHOẢN ĐANG KHÔNG KHẢ DỤNG", connectionFailed: "Không thể kết nối", accountOfflineMessage: "Hiện không thể kết nối hệ thống tài khoản. Hãy kiểm tra internet và tải lại trang.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Chi tiết: {detail}</span>", accountTitle: "TÀI KHOẢN UZAY ZONE",
      accountSubtitle: "Đăng nhập, chọn biệt danh và kiếm <b style='color:#ffd75e'>Uzay Coin</b> từ các trò chơi bạn chơi.<br>5 người chơi xuất sắc nhất mỗi tuần và mỗi tháng sẽ lên bảng xếp hạng 🏆",
      googleLogin: "Đăng nhập bằng Google", guestPlay: "Chơi với tư cách khách", passwordLogin: "Đăng nhập bằng mật khẩu",
      passwordPlaceholder: "mật khẩu", showPassword: "Hiện mật khẩu", hidePassword: "Ẩn mật khẩu", back: "← Quay lại",
      save: "LƯU", cancel: "Hủy", nicknamePlaceholder: "biệt danh", randomSuggestion: "🎲 Gợi ý ngẫu nhiên"
    },
    en: {
      supportButton: "SUPPORT", supportAria: "Support the developer", supportTitle: "SUPPORT THE DEVELOPER",
      login: "LOG IN", changeNickname: "Change nickname", setPassword: "Set password", logout: "Log out",
      hello: "Hello,", chooseNickname: "Choose a nickname", close: "Close", accountOfflineTitle: "ACCOUNT SYSTEM UNAVAILABLE", connectionFailed: "Could not connect", accountOfflineMessage: "The account system cannot be reached right now. Check your internet connection and reload the page.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Detail: {detail}</span>", accountTitle: "UZAY ZONE ACCOUNT",
      accountSubtitle: "Log in, choose a nickname and earn <b style='color:#ffd75e'>Uzay Coin</b> from the games you play.<br>The top 5 players each week and month appear on the leaderboard 🏆",
      googleLogin: "Sign in with Google", guestPlay: "Play as guest", passwordLogin: "Sign in with password",
      passwordPlaceholder: "password", showPassword: "Show password", hidePassword: "Hide password", back: "← Back",
      save: "SAVE", cancel: "Cancel", nicknamePlaceholder: "nickname", randomSuggestion: "🎲 Random suggestion"
    },
    tr: {
      supportButton: "DESTEK OL", supportAria: "Geliştiriciye destek ol", supportTitle: "GELİŞTİRİCİYE DESTEK OL",
      login: "GİRİŞ YAP", changeNickname: "Nickname değiştir", setPassword: "Şifre belirle", logout: "Çıkış yap",
      hello: "Merhaba,", chooseNickname: "Nickname seç", close: "Kapat", accountOfflineTitle: "HESAP SİSTEMİ KAPALI", connectionFailed: "Bağlantı kurulamadı", accountOfflineMessage: "Hesap sistemine şu an bağlanılamıyor. İnternet bağlantını kontrol edip sayfayı yenile.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Ayrıntı: {detail}</span>", accountTitle: "UZAY ZONE HESABI",
      accountSubtitle: "Giriş yap, kendine bir nickname seç ve oynadığın oyunlardan <b style='color:#ffd75e'>Uzay Coin</b> kazan.<br>Haftanın ve ayın en iyi 5 oyuncusu skor tablosunda yayınlanır 🏆",
      googleLogin: "Google ile Giriş Yap", guestPlay: "Misafir olarak oyna", passwordLogin: "Şifreyle giriş yap",
      passwordPlaceholder: "şifre", showPassword: "Şifreyi göster", hidePassword: "Şifreyi gizle", back: "← Geri",
      save: "KAYDET", cancel: "Vazgeç", nicknamePlaceholder: "nickname", randomSuggestion: "🎲 Rastgele öner"
    },
    es: {
      supportButton: "APOYAR", supportAria: "Apoyar al desarrollador", supportTitle: "APOYA AL DESARROLLADOR",
      login: "INICIAR SESIÓN", changeNickname: "Cambiar apodo", setPassword: "Establecer contraseña", logout: "Cerrar sesión",
      hello: "Hola,", chooseNickname: "Elegir un apodo", close: "Cerrar", accountOfflineTitle: "SISTEMA DE CUENTAS NO DISPONIBLE", connectionFailed: "No se pudo conectar", accountOfflineMessage: "Ahora mismo no se puede conectar con el sistema de cuentas. Comprueba tu conexión a internet y recarga la página.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Detalle: {detail}</span>", accountTitle: "CUENTA DE UZAY ZONE",
      accountSubtitle: "Inicia sesión, elige un apodo y gana <b style='color:#ffd75e'>Uzay Coin</b> con los juegos.<br>Los 5 mejores jugadores de cada semana y mes aparecen en la clasificación 🏆",
      googleLogin: "Iniciar sesión con Google", guestPlay: "Jugar como invitado", passwordLogin: "Iniciar sesión con contraseña",
      passwordPlaceholder: "contraseña", showPassword: "Mostrar contraseña", hidePassword: "Ocultar contraseña", back: "← Volver",
      save: "GUARDAR", cancel: "Cancelar", nicknamePlaceholder: "apodo", randomSuggestion: "🎲 Sugerencia aleatoria"
    },
    fr: {
      supportButton: "SOUTENIR", supportAria: "Soutenir le développeur", supportTitle: "SOUTENIR LE DÉVELOPPEUR",
      login: "CONNEXION", changeNickname: "Changer le pseudo", setPassword: "Définir le mot de passe", logout: "Se déconnecter",
      hello: "Bonjour,", chooseNickname: "Choisir un pseudo", close: "Fermer", accountOfflineTitle: "SYSTÈME DE COMPTE INDISPONIBLE", connectionFailed: "Connexion impossible", accountOfflineMessage: "Le système de compte est momentanément inaccessible. Vérifiez votre connexion internet et rechargez la page.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Détail : {detail}</span>", accountTitle: "COMPTE UZAY ZONE",
      accountSubtitle: "Connectez-vous, choisissez un pseudo et gagnez du <b style='color:#ffd75e'>Uzay Coin</b> en jouant.<br>Les 5 meilleurs joueurs de chaque semaine et mois figurent au classement 🏆",
      googleLogin: "Se connecter avec Google", guestPlay: "Jouer en tant qu’invité", passwordLogin: "Se connecter par mot de passe",
      passwordPlaceholder: "mot de passe", showPassword: "Afficher le mot de passe", hidePassword: "Masquer le mot de passe", back: "← Retour",
      save: "ENREGISTRER", cancel: "Annuler", nicknamePlaceholder: "pseudo", randomSuggestion: "🎲 Suggestion aléatoire"
    },
    de: {
      supportButton: "UNTERSTÜTZEN", supportAria: "Entwickler unterstützen", supportTitle: "ENTWICKLER UNTERSTÜTZEN",
      login: "ANMELDEN", changeNickname: "Nickname ändern", setPassword: "Passwort festlegen", logout: "Abmelden",
      hello: "Hallo,", chooseNickname: "Nickname wählen", close: "Schließen", accountOfflineTitle: "KONTOSYSTEM NICHT VERFÜGBAR", connectionFailed: "Verbindung fehlgeschlagen", accountOfflineMessage: "Das Kontosystem ist derzeit nicht erreichbar. Prüfe deine Internetverbindung und lade die Seite neu.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Detail: {detail}</span>", accountTitle: "UZAY-ZONE-KONTO",
      accountSubtitle: "Melde dich an, wähle einen Nickname und verdiene <b style='color:#ffd75e'>Uzay Coin</b> beim Spielen.<br>Die 5 besten Spieler jeder Woche und jedes Monats stehen in der Bestenliste 🏆",
      googleLogin: "Mit Google anmelden", guestPlay: "Als Gast spielen", passwordLogin: "Mit Passwort anmelden",
      passwordPlaceholder: "Passwort", showPassword: "Passwort anzeigen", hidePassword: "Passwort verbergen", back: "← Zurück",
      save: "SPEICHERN", cancel: "Abbrechen", nicknamePlaceholder: "Nickname", randomSuggestion: "🎲 Zufälliger Vorschlag"
    },
    pt: {
      supportButton: "APOIAR", supportAria: "Apoiar o desenvolvedor", supportTitle: "APOIE O DESENVOLVEDOR",
      login: "ENTRAR", changeNickname: "Mudar apelido", setPassword: "Definir senha", logout: "Sair",
      hello: "Olá,", chooseNickname: "Escolher um apelido", close: "Fechar", accountOfflineTitle: "SISTEMA DE CONTA INDISPONÍVEL", connectionFailed: "Não foi possível conectar", accountOfflineMessage: "O sistema de contas está inacessível no momento. Verifique sua conexão com a internet e recarregue a página.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Detalhe: {detail}</span>", accountTitle: "CONTA DO UZAY ZONE",
      accountSubtitle: "Entre, escolha um apelido e ganhe <b style='color:#ffd75e'>Uzay Coin</b> jogando.<br>Os 5 melhores jogadores de cada semana e mês aparecem na classificação 🏆",
      googleLogin: "Entrar com o Google", guestPlay: "Jogar como convidado", passwordLogin: "Entrar com senha",
      passwordPlaceholder: "senha", showPassword: "Mostrar senha", hidePassword: "Ocultar senha", back: "← Voltar",
      save: "SALVAR", cancel: "Cancelar", nicknamePlaceholder: "apelido", randomSuggestion: "🎲 Sugestão aleatória"
    },
    ru: {
      supportButton: "ПОДДЕРЖАТЬ", supportAria: "Поддержать разработчика", supportTitle: "ПОДДЕРЖАТЬ РАЗРАБОТЧИКА",
      login: "ВОЙТИ", changeNickname: "Изменить ник", setPassword: "Задать пароль", logout: "Выйти",
      hello: "Привет,", chooseNickname: "Выберите ник", close: "Закрыть", accountOfflineTitle: "СИСТЕМА АККАУНТОВ НЕДОСТУПНА", connectionFailed: "Не удалось подключиться", accountOfflineMessage: "Система аккаунтов сейчас недоступна. Проверьте подключение к интернету и обновите страницу.<br><br><span style='color:#8d88ab;font-size:0.82rem'>Подробности: {detail}</span>", accountTitle: "АККАУНТ UZAY ZONE",
      accountSubtitle: "Войдите, выберите ник и зарабатывайте <b style='color:#ffd75e'>Uzay Coin</b> в играх.<br>5 лучших игроков каждой недели и месяца попадают в рейтинг 🏆",
      googleLogin: "Войти через Google", guestPlay: "Играть как гость", passwordLogin: "Войти по паролю",
      passwordPlaceholder: "пароль", showPassword: "Показать пароль", hidePassword: "Скрыть пароль", back: "← Назад",
      save: "СОХРАНИТЬ", cancel: "Отмена", nicknamePlaceholder: "ник", randomSuggestion: "🎲 Случайный вариант"
    },
    zh: {
      supportButton: "支持", supportAria: "支持开发者", supportTitle: "支持开发者",
      login: "登录", changeNickname: "修改昵称", setPassword: "设置密码", logout: "退出登录",
      hello: "你好，", chooseNickname: "选择昵称", close: "关闭", accountOfflineTitle: "账户系统暂不可用", connectionFailed: "无法连接", accountOfflineMessage: "目前无法连接账户系统。请检查网络连接并刷新页面。<br><br><span style='color:#8d88ab;font-size:0.82rem'>详情：{detail}</span>", accountTitle: "UZAY ZONE 账户",
      accountSubtitle: "登录并选择昵称，通过玩游戏赚取 <b style='color:#ffd75e'>Uzay Coin</b>。<br>每周和每月最佳 5 名玩家将登上排行榜 🏆",
      googleLogin: "使用 Google 登录", guestPlay: "以游客身份游玩", passwordLogin: "使用密码登录",
      passwordPlaceholder: "密码", showPassword: "显示密码", hidePassword: "隐藏密码", back: "← 返回",
      save: "保存", cancel: "取消", nicknamePlaceholder: "昵称", randomSuggestion: "🎲 随机建议"
    },
    ja: {
      supportButton: "サポート", supportAria: "開発者を支援する", supportTitle: "開発者を支援する",
      login: "ログイン", changeNickname: "ニックネームを変更", setPassword: "パスワードを設定", logout: "ログアウト",
      hello: "こんにちは、", chooseNickname: "ニックネームを選択", close: "閉じる", accountOfflineTitle: "アカウントシステムは利用できません", connectionFailed: "接続できませんでした", accountOfflineMessage: "現在、アカウントシステムに接続できません。インターネット接続を確認してページを再読み込みしてください。<br><br><span style='color:#8d88ab;font-size:0.82rem'>詳細: {detail}</span>", accountTitle: "UZAY ZONE アカウント",
      accountSubtitle: "ログインしてニックネームを選び、ゲームで<b style='color:#ffd75e'>Uzay Coin</b>を獲得しよう。<br>週間・月間の上位5人がランキングに表示されます 🏆",
      googleLogin: "Googleでログイン", guestPlay: "ゲストとしてプレイ", passwordLogin: "パスワードでログイン",
      passwordPlaceholder: "パスワード", showPassword: "パスワードを表示", hidePassword: "パスワードを隠す", back: "← 戻る",
      save: "保存", cancel: "キャンセル", nicknamePlaceholder: "ニックネーム", randomSuggestion: "🎲 ランダム提案"
    },
    ko: {
      supportButton: "후원", supportAria: "개발자 후원하기", supportTitle: "개발자 후원하기",
      login: "로그인", changeNickname: "닉네임 변경", setPassword: "비밀번호 설정", logout: "로그아웃",
      hello: "안녕하세요,", chooseNickname: "닉네임 선택", close: "닫기", accountOfflineTitle: "계정 시스템을 사용할 수 없음", connectionFailed: "연결할 수 없음", accountOfflineMessage: "현재 계정 시스템에 연결할 수 없습니다. 인터넷 연결을 확인하고 페이지를 새로고침하세요.<br><br><span style='color:#8d88ab;font-size:0.82rem'>세부 정보: {detail}</span>", accountTitle: "UZAY ZONE 계정",
      accountSubtitle: "로그인해 닉네임을 선택하고 게임을 플레이해 <b style='color:#ffd75e'>Uzay Coin</b>을 얻으세요.<br>주간 및 월간 상위 5명이 순위표에 오릅니다 🏆",
      googleLogin: "Google로 로그인", guestPlay: "게스트로 플레이", passwordLogin: "비밀번호로 로그인",
      passwordPlaceholder: "비밀번호", showPassword: "비밀번호 표시", hidePassword: "비밀번호 숨기기", back: "← 뒤로",
      save: "저장", cancel: "취소", nicknamePlaceholder: "닉네임", randomSuggestion: "🎲 무작위 추천"
    },
    ar: {
      supportButton: "ادعم", supportAria: "ادعم المطوّر", supportTitle: "ادعم المطوّر",
      login: "تسجيل الدخول", changeNickname: "تغيير الاسم المستعار", setPassword: "تعيين كلمة المرور", logout: "تسجيل الخروج",
      hello: "مرحبًا،", chooseNickname: "اختر اسمًا مستعارًا", close: "إغلاق", accountOfflineTitle: "نظام الحساب غير متاح", connectionFailed: "تعذر الاتصال", accountOfflineMessage: "لا يمكن الوصول إلى نظام الحساب حاليًا. تحقق من اتصالك بالإنترنت وأعد تحميل الصفحة.<br><br><span style='color:#8d88ab;font-size:0.82rem'>التفاصيل: {detail}</span>", accountTitle: "حساب UZAY ZONE",
      accountSubtitle: "سجّل الدخول واختر اسمًا مستعارًا واكسب <b style='color:#ffd75e'>Uzay Coin</b> من الألعاب.<br>يظهر أفضل 5 لاعبين أسبوعيًا وشهريًا في لوحة المتصدرين 🏆",
      googleLogin: "تسجيل الدخول عبر Google", guestPlay: "اللعب كضيف", passwordLogin: "تسجيل الدخول بكلمة المرور",
      passwordPlaceholder: "كلمة المرور", showPassword: "إظهار كلمة المرور", hidePassword: "إخفاء كلمة المرور", back: "← رجوع",
      save: "حفظ", cancel: "إلغاء", nicknamePlaceholder: "الاسم المستعار", randomSuggestion: "🎲 اقتراح عشوائي"
    }
  };

  function normalizeLanguage(value) {
    const code = String(value || "").toLowerCase().split(/[-_]/)[0];
    return LANGUAGES.some(language => language.code === code) ? code : DEFAULT_LANGUAGE;
  }

  function readStoredLanguage() {
    try {
      return normalizeLanguage(global.localStorage?.getItem(STORAGE_KEY));
    } catch (_) {
      return DEFAULT_LANGUAGE;
    }
  }

  let currentLanguage = readStoredLanguage();

  function languageMeta(code) {
    return LANGUAGES.find(language => language.code === code) || LANGUAGES[0];
  }

  function t(key, variables) {
    const dictionary = TEXT[currentLanguage] || TEXT[DEFAULT_LANGUAGE];
    let value = dictionary.ui[key]
      ?? WIDGET_TEXT[currentLanguage]?.[key]
      ?? TEXT[DEFAULT_LANGUAGE].ui[key]
      ?? WIDGET_TEXT[DEFAULT_LANGUAGE][key]
      ?? key;
    if (variables) {
      for (const [name, replacement] of Object.entries(variables)) {
        value = value.replaceAll(`{${name}}`, String(replacement));
      }
    }
    return value;
  }

  function genre(key) {
    const dictionary = TEXT[currentLanguage] || TEXT[DEFAULT_LANGUAGE];
    return dictionary.genres[key] ?? TEXT[DEFAULT_LANGUAGE].genres[key] ?? key;
  }

  function game(href, fallback) {
    const dictionary = TEXT[currentLanguage] || TEXT[DEFAULT_LANGUAGE];
    const entry = dictionary.games[href] || TEXT[DEFAULT_LANGUAGE].games[href];
    if (!entry) return fallback;
    return {
      title: entry[0],
      genre: entry[1].map(genre).join(" / "),
      desc: entry[2]
    };
  }

  // Search stays useful after changing language: a query entered in one
  // language can still find the same game in every other language.
  function searchFields(href, fallback) {
    const fields = {
      title: [fallback.title],
      genre: [fallback.genre],
      desc: [fallback.desc]
    };
    for (const dictionary of Object.values(TEXT)) {
      const entry = dictionary.games[href];
      if (!entry) continue;
      fields.title.push(entry[0]);
      fields.genre.push(entry[1].map(key => dictionary.genres[key] ?? key).join(" / "));
      fields.desc.push(entry[2]);
    }
    return {
      title: fields.title.join(" "),
      genre: fields.genre.join(" "),
      desc: fields.desc.join(" ")
    };
  }

  function applyLanguage() {
    const meta = languageMeta(currentLanguage);
    const root = document.documentElement;
    const legacyPage = root.dataset.legacyPage === "true";
    root.lang = legacyPage
      ? (currentLanguage === "vi" ? "vi" : "tr")
      : (currentLanguage === "zh" ? "zh-CN" : currentLanguage);
    root.dir = legacyPage ? "ltr" : meta.dir;
    if (!legacyPage) document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
      element.setAttribute("alt", t(element.dataset.i18nAlt));
    });

    const select = document.getElementById("languageSelect");
    if (select) {
      select.value = currentLanguage;
      select.setAttribute("aria-label", t("language"));
      select.setAttribute("title", t("language"));
    }
  }

  function announceLanguage() {
    const status = document.getElementById("languageStatus");
    if (status) status.textContent = t("languageChanged", { language: languageMeta(currentLanguage).label });
  }

  function setLanguage(value, persist = true) {
    const nextLanguage = normalizeLanguage(value);
    const changed = nextLanguage !== currentLanguage;
    currentLanguage = nextLanguage;
    if (persist) {
      try {
        global.localStorage?.setItem(STORAGE_KEY, currentLanguage);
      } catch (_) {
        // Storage may be unavailable in private browsing or file:// contexts.
      }
    }
    applyLanguage();
    if (changed && persist) announceLanguage();
    global.dispatchEvent?.(new CustomEvent("uzayzone:languagechange", {
      detail: { language: currentLanguage }
    }));
    return currentLanguage;
  }

  function mount() {
    const picker = document.getElementById("languagePicker");
    if (!picker) {
      applyLanguage();
      return;
    }
    if (picker.dataset.ready === "true") return;

    const label = document.createElement("label");
    label.className = "language-picker";
    label.setAttribute("for", "languageSelect");

    const globe = document.createElement("span");
    globe.className = "language-globe";
    globe.setAttribute("aria-hidden", "true");
    globe.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"></path></svg>';

    const select = document.createElement("select");
    select.id = "languageSelect";
    select.className = "language-select";
    select.setAttribute("aria-label", t("language"));
    select.setAttribute("title", t("language"));

    for (const language of LANGUAGES) {
      const option = document.createElement("option");
      option.value = language.code;
      option.textContent = language.label;
      option.lang = language.code;
      if (language.code === "ar") option.dir = "rtl";
      select.appendChild(option);
    }

    const chevron = document.createElement("span");
    chevron.className = "language-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "⌄";

    label.append(globe, select, chevron);
    picker.appendChild(label);
    picker.dataset.ready = "true";

    select.addEventListener("change", () => setLanguage(select.value));
    applyLanguage();
  }

  global.UzayDil = Object.freeze({
    LANGUAGES,
    defaultLanguage: DEFAULT_LANGUAGE,
    getLanguage: () => currentLanguage,
    setLanguage,
    t,
    game,
    searchFields,
    mount
  });

  if (document.readyState === "loading" && !document.getElementById("languagePicker")) {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})(window);
