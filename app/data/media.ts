export type LocalizedAlt = {
  id: string;
  en: string;
};

export type MediaAsset = {
  src: string;
  width: number;
  height: number;
  alt: LocalizedAlt;
  position?: string;
};

export const media = {
  hero: {
    src: "/images/new-bali-modern/hero-bali-garden-wedding.jpg",
    width: 1800,
    height: 2700,
    alt: {
      id: "Pasangan pengantin adat Bali di taman hijau saat upacara pernikahan",
      en: "A Balinese couple in traditional wedding attire in a lush garden",
    },
  },
  services: {
    "vip-tents": {
      src: "/images/new-bali-modern/service-vip-tent.jpg",
      width: 1000,
      height: 1250,
      alt: {
        id: "Resepsi pernikahan outdoor di bawah tenda transparan dengan dekorasi bunga",
        en: "Outdoor wedding reception under a clear tent with floral arrangements",
      },
    },
    "standard-tents": {
      src: "/images/new-bali-modern/service-tenda-plafon.jpg",
      width: 1000,
      height: 667,
      alt: {
        id: "Tenda putih elegan dikelilingi pepohonan hijau",
        en: "Elegant white tents surrounded by vibrant greenery",
      },
    },
    furniture: {
      src: "/images/new-bali-modern/service-kursi-meja.jpg",
      width: 1000,
      height: 1498,
      alt: {
        id: "Kursi kayu ditata di area acara dengan bunga berwarna cerah di Bali",
        en: "Wooden chairs arranged with vibrant flowers in Bali",
      },
    },
    "lighting-ac": {
      src: "/images/new-bali-modern/service-pendingin-pencahayaan.jpg",
      width: 1000,
      height: 668,
      alt: {
        id: "Lampu hias bergantung di langit senja Bali",
        en: "Fairy lights hanging against the twilight sky in Bali",
      },
    },
  },
  gallery: {
    candle: {
      src: "/images/new-bali-modern/gallery-candle-centerpiece.jpg",
      width: 1000,
      height: 1498,
      alt: {
        id: "Centerpiece lilin dan buah tropis di atas meja kayu, Bali",
        en: "A candle and tropical fruit centerpiece on a wooden table in Bali",
      },
    },
    "garden-couple": {
      src: "/images/new-bali-modern/gallery-garden-couple.jpg",
      width: 1000,
      height: 1500,
      alt: {
        id: "Pasangan pengantin adat Bali berjalan di taman tropis",
        en: "A Balinese couple in traditional attire walking in a tropical garden",
      },
      position: "50% 30%",
    },
    "pier-heart": {
      src: "/images/new-bali-modern/gallery-pier-heart.jpg",
      width: 1200,
      height: 1800,
      alt: {
        id: "Dekorasi pernikahan berbentuk hati dengan kursi di dermaga hutan Bali",
        en: "Outdoor wedding setup with a floral heart and chairs on a pier in Bali",
      },
    },
    "table-setup": {
      src: "/images/new-bali-modern/gallery-table-setup.jpg",
      width: 1000,
      height: 1498,
      alt: {
        id: "Meja pernikahan outdoor berdekorasi di Bali",
        en: "A decorated outdoor wedding table setup in Bali",
      },
    },
    "ceremony-tent": {
      src: "/images/new-bali-modern/gallery-ceremony-tent.jpg",
      width: 1000,
      height: 667,
      alt: {
        id: "Penari adat Bali dalam upacara di bawah tenda seremonial",
        en: "Balinese traditional dancers in a ceremony under a ceremonial tent",
      },
    },
  },
  footerBand: {
    desktop: {
      src: "/images/new-bali-modern/gallery-aerial-cliff-tents.jpg",
      width: 1600,
      height: 1200,
      alt: {
        id: "Pemandangan udara pesisir hijau Bali dengan tenda acara di tebing",
        en: "Aerial view of a lush coastal landscape in Bali with event tents on a cliff",
      },
      position: "50% 45%",
    },
    mobile: {
      src: "/images/new-bali-modern/gallery-pier-heart.jpg",
      width: 1200,
      height: 1800,
      alt: {
        id: "Dekorasi pernikahan berbentuk hati dengan kursi di dermaga hutan Bali",
        en: "Outdoor wedding setup with a floral heart and chairs on a pier in Bali",
      },
    },
  },
} as const satisfies Record<string, unknown>;
