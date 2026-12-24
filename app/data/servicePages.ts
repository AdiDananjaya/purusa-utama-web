import { media } from "./media";

export type Localized = {
  id: string;
  en: string;
};

export type ServiceSlug =
  | "sewa-tenda-vip-bali"
  | "sewa-tenda-plafon-bali"
  | "dekorasi-pernikahan-bali"
  | "sewa-kursi-meja-bali"
  | "sewa-ac-pencahayaan-bali"
  | "event-corporate-bali"
  | "sewa-tenda-seririt"
  | "sewa-tenda-buleleng";

export type ServiceSection = {
  title: Localized;
  body: Localized;
  bullets?: Localized[];
};

export type ServiceFaq = {
  question: Localized;
  answer: Localized;
};

export type ServicePageData = {
  slug: ServiceSlug;
  order: number;
  navLabel: Localized;
  eyebrow: Localized;
  metaTitle: string;
  metaDescription: string;
  schemaName: string;
  h1: Localized;
  lead: Localized;
  cardSummary: Localized;
  image: {
    src: string;
    alt: Localized;
    position?: string;
  };
  highlights: Localized[];
  introTitle: Localized;
  intro: Localized[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
  related: ServiceSlug[];
};

export const servicePages: ServicePageData[] = [
  {
    slug: "sewa-tenda-vip-bali",
    order: 1,
    navLabel: { id: "Tenda VIP", en: "VIP Tents" },
    eyebrow: { id: "TENDA VIP", en: "VIP TENTS" },
    metaTitle: "Sewa Tenda VIP Bali untuk Pernikahan & Acara",
    metaDescription:
      "Sewa tenda VIP di Bali untuk pernikahan dan acara istimewa. Tenda elegan dengan dekorasi eksklusif, kursi, meja, AC, dan pencahayaan dari Purusa Utama.",
    schemaName: "Sewa Tenda VIP Bali",
    h1: {
      id: "Sewa Tenda VIP di Bali untuk Pernikahan & Acara Istimewa",
      en: "VIP Tent Rentals in Bali for Weddings & Special Events",
    },
    lead: {
      id: "Tenda VIP dengan dekorasi eksklusif membantu menghadirkan suasana mewah dan rapi untuk pernikahan, acara keluarga, maupun perayaan penting Anda di Bali.",
      en: "VIP tents with exclusive decoration create a refined, luxurious atmosphere for weddings, family celebrations, and milestone events across Bali.",
    },
    cardSummary: {
      id: "Tenda mewah berdekorasi eksklusif untuk pernikahan dan acara VVIP.",
      en: "Luxurious, beautifully decorated tents for weddings and VVIP events.",
    },
    image: {
      src: media.services["vip-tents"].src,
      alt: media.services["vip-tents"].alt,
    },
    highlights: [
      { id: "Dekorasi eksklusif", en: "Exclusive decoration" },
      { id: "Pernikahan & acara VVIP", en: "Weddings & VVIP events" },
      { id: "Konsultasi kebutuhan acara", en: "Event consultation" },
      { id: "Melayani wilayah Bali", en: "Serving all of Bali" },
    ],
    introTitle: {
      id: "Tenda yang menjadi latar utama acara Anda",
      en: "A tent that sets the stage for your celebration",
    },
    intro: [
      {
        id: "Sejak tahun 2000, Purusa Utama membantu keluarga dan penyelenggara acara di Bali menghadirkan suasana yang tak terlupakan. Tenda VIP kami dirancang untuk memberi kesan elegan tanpa mengabaikan kenyamanan tamu.",
        en: "Since 2000, Purusa Utama has helped families and event organisers in Bali create unforgettable settings. Our VIP tents are designed to feel elegant while keeping guests comfortable.",
      },
      {
        id: "Setiap acara memiliki kebutuhan berbeda. Karena itu kami mengajak Anda berdiskusi tentang lokasi, jumlah tamu, konsep dekorasi, serta perlengkapan pendukung sebelum menentukan penataan.",
        en: "Every celebration is different. We start by discussing your venue, guest count, decoration concept, and supporting equipment before planning the setup.",
      },
    ],
    sections: [
      {
        title: {
          id: "Dirancang untuk pernikahan adat maupun modern",
          en: "Designed for traditional and modern weddings",
        },
        body: {
          id: "Tenda VIP dapat dipadukan dengan dekorasi bunga, pencahayaan, dan penataan area acara agar menyatu dengan tema pernikahan Anda — baik di halaman rumah, villa, area upacara, maupun venue terbuka di Bali.",
          en: "VIP tents can be paired with floral decoration, lighting, and venue styling to match your wedding theme — whether at a family home, villa, ceremony area, or open-air venue in Bali.",
        },
      },
      {
        title: {
          id: "Perlengkapan pendukung dalam satu koordinasi",
          en: "Supporting equipment under one coordination",
        },
        body: {
          id: "Selain tenda, kami menyediakan kursi, meja, tenda plafon, pendingin ruangan portabel, dan tata cahaya. Anda dapat memilih perlengkapan sesuai kebutuhan tanpa harus mengoordinasikan banyak penyedia.",
          en: "Alongside the tent, we provide chairs, tables, ceiling tents, portable air conditioning, and lighting. You can choose the equipment your event needs without coordinating multiple vendors.",
        },
        bullets: [
          { id: "Tenda VIP dengan dekorasi eksklusif", en: "VIP tent with exclusive decoration" },
          { id: "Tenda plafon untuk area tambahan", en: "Ceiling tents for additional areas" },
          { id: "Kursi dan meja acara", en: "Event chairs and tables" },
          { id: "AC portabel dan tata cahaya", en: "Portable AC and lighting" },
        ],
      },
      {
        title: { id: "Mudah menghubungi kami", en: "Easy to reach us" },
        body: {
          id: "Sampaikan tanggal acara, lokasi, dan perkiraan jumlah tamu melalui WhatsApp atau situs pesan online kami. Tim Purusa Utama akan membantu menyesuaikan kebutuhan tenda dan perlengkapan lainnya.",
          en: "Share your event date, venue, and estimated guest count via WhatsApp or our online booking site. The Purusa Utama team will help match the right tent and supporting equipment to your plans.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah tenda VIP bisa disesuaikan dengan tema pernikahan?",
          en: "Can the VIP tent match my wedding theme?",
        },
        answer: {
          id: "Bisa. Dekorasi dan penataan tenda VIP dapat disesuaikan dengan tema, warna, serta konsep acara Anda.",
          en: "Yes. The VIP tent decoration and layout can be tailored to your event theme, colours, and concept.",
        },
      },
      {
        question: {
          id: "Apakah Purusa Utama melayani acara di luar Buleleng?",
          en: "Does Purusa Utama serve events outside Buleleng?",
        },
        answer: {
          id: "Ya. Kami berbasis di Buleleng dan melayani berbagai wilayah di Bali. Hubungi kami untuk membahas lokasi acara Anda.",
          en: "Yes. We are based in Buleleng and serve locations across Bali. Contact us to discuss your venue.",
        },
      },
      {
        question: {
          id: "Apakah tenda VIP bisa dilengkapi kursi, meja, AC, dan pencahayaan?",
          en: "Can the VIP tent include chairs, tables, AC, and lighting?",
        },
        answer: {
          id: "Ya. Perlengkapan tersebut tersedia dan dapat digabungkan dalam satu koordinasi dengan Purusa Utama.",
          en: "Yes. Those items are available and can be arranged together with your tent through Purusa Utama.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan tenda VIP?",
          en: "How do I book a VIP tent?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau gunakan tombol Pesan Online. Sampaikan tanggal, lokasi, dan kebutuhan acara Anda.",
          en: "Contact us via WhatsApp or use the Order Online button. Share your event date, venue, and requirements.",
        },
      },
    ],
    related: ["sewa-tenda-plafon-bali", "dekorasi-pernikahan-bali", "sewa-kursi-meja-bali"],
  },
  {
    slug: "sewa-tenda-plafon-bali",
    order: 2,
    navLabel: { id: "Tenda Plafon", en: "Ceiling Tents" },
    eyebrow: { id: "TENDA PLAFON", en: "CEILING TENTS" },
    metaTitle: "Sewa Tenda Plafon Bali untuk Berbagai Acara",
    metaDescription:
      "Sewa tenda plafon di Bali dengan penutup rapi untuk pernikahan, acara keluarga, dan kegiatan perusahaan. Purusa Utama melayani Buleleng dan seluruh Bali.",
    schemaName: "Sewa Tenda Plafon Bali",
    h1: {
      id: "Sewa Tenda Plafon di Bali dengan Penutup Rapi",
      en: "Ceiling Tent Rentals in Bali with Neat Covers",
    },
    lead: {
      id: "Tenda plafon memberikan area teduh dengan langit-langit kain yang rapi untuk pernikahan, acara keluarga, maupun kegiatan perusahaan di Bali.",
      en: "Ceiling tents provide shade with a neat fabric ceiling for weddings, family celebrations, and corporate gatherings in Bali.",
    },
    cardSummary: {
      id: "Tenda standar berkualitas dengan penutup plafon rapi untuk segala acara.",
      en: "Quality standard tents with neat ceiling covers for any occasion.",
    },
    image: {
      src: media.services["standard-tents"].src,
      alt: media.services["standard-tents"].alt,
    },
    highlights: [
      { id: "Penutup plafon rapi", en: "Neat ceiling cover" },
      { id: "Cocok untuk berbagai acara", en: "Suitable for many events" },
      { id: "Bisa digabung dengan tenda VIP", en: "Can be paired with VIP tents" },
      { id: "Melayani Buleleng & Bali", en: "Serving Buleleng & Bali" },
    ],
    introTitle: {
      id: "Tampilan bersih dan tertata untuk acara Anda",
      en: "A clean, tidy setting for your event",
    },
    intro: [
      {
        id: "Tenda plafon adalah pilihan praktis ketika Anda membutuhkan area acara yang tertata tanpa kehilangan sentuhan elegan. Penutup plafon membuat langit-langit tampak bersih dan membantu menyatukan dekorasi di bawahnya.",
        en: "A ceiling tent is a practical choice when you need a well-organised event space without losing a sense of elegance. The ceiling cover keeps the upper area looking clean and helps pull the decoration below together.",
      },
      {
        id: "Purusa Utama menyediakan tenda plafon untuk berbagai keperluan, dari pernikahan dan syukuran hingga acara kantor di halaman, lapangan, atau area terbuka lainnya.",
        en: "Purusa Utama provides ceiling tents for a wide range of occasions, from weddings and family gatherings to office events in courtyards, fields, or other open areas.",
      },
    ],
    sections: [
      {
        title: {
          id: "Pilihan ideal untuk acara berskala menengah",
          en: "An ideal choice for mid-sized events",
        },
        body: {
          id: "Penataan tenda plafon membantu menciptakan ruang acara yang jelas batasnya dan tetap nyaman untuk tamu. Cocok untuk pernikahan, acara keluarga, syukuran, ulang tahun, maupun pertemuan perusahaan.",
          en: "A ceiling tent helps define the event space while keeping guests comfortable. It suits weddings, family celebrations, thanksgiving gatherings, birthdays, and company meetings.",
        },
      },
      {
        title: {
          id: "Dilengkapi kebutuhan area acara",
          en: "Complete the space with event essentials",
        },
        body: {
          id: "Anda dapat menambahkan kursi, meja, AC portabel, pencahayaan, serta tenda VIP untuk area utama. Semua kebutuhan dapat dibicarakan dalam satu koordinasi bersama kami.",
          en: "You can add chairs, tables, portable AC, lighting, and a VIP tent for the main area. All of these can be arranged together with us.",
        },
        bullets: [
          { id: "Tenda plafon dengan penutup rapi", en: "Ceiling tent with neat cover" },
          { id: "Kursi dan meja acara", en: "Event chairs and tables" },
          { id: "AC portabel untuk kenyamanan tamu", en: "Portable AC for guest comfort" },
          { id: "Tata pencahayaan untuk acara malam", en: "Lighting for evening events" },
        ],
      },
      {
        title: {
          id: "Penataan disesuaikan dengan lokasi",
          en: "Layout adapted to your venue",
        },
        body: {
          id: "Ukuran, bentuk, dan tata letak tenda dapat didiskusikan sesuai lokasi serta perkiraan jumlah tamu. Ceritakan rencana acara Anda agar kami dapat memberi rekomendasi yang sesuai.",
          en: "Tent size, shape, and layout can be discussed based on your venue and estimated guest count. Tell us about your plans so we can recommend a suitable setup.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah ukuran tenda plafon dapat disesuaikan?",
          en: "Can the ceiling tent size be adjusted?",
        },
        answer: {
          id: "Ukuran dan tata letak dapat didiskusikan sesuai lokasi acara serta perkiraan jumlah tamu yang akan hadir.",
          en: "Size and layout can be discussed based on your venue and the estimated number of guests.",
        },
      },
      {
        question: {
          id: "Apakah tenda plafon bisa dikombinasikan dengan tenda VIP?",
          en: "Can ceiling tents be combined with VIP tents?",
        },
        answer: {
          id: "Bisa. Tenda plafon dapat digunakan untuk area pendukung, sedangkan tenda VIP untuk area utama acara.",
          en: "Yes. Ceiling tents can cover supporting areas while a VIP tent serves as the main event area.",
        },
      },
      {
        question: {
          id: "Apakah Purusa Utama melayani acara di seluruh Bali?",
          en: "Does Purusa Utama serve events across Bali?",
        },
        answer: {
          id: "Kami berbasis di Buleleng dan melayani berbagai wilayah di Bali. Hubungi kami untuk membahas lokasi acara Anda.",
          en: "We are based in Buleleng and serve locations across Bali. Contact us to discuss your event venue.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan tenda plafon?",
          en: "How do I book a ceiling tent?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online, lalu sampaikan tanggal, lokasi, dan kebutuhan acara Anda.",
          en: "Contact us via WhatsApp or our online booking site, then share your event date, venue, and requirements.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-kursi-meja-bali", "sewa-ac-pencahayaan-bali"],
  },
  {
    slug: "dekorasi-pernikahan-bali",
    order: 3,
    navLabel: { id: "Dekorasi Pernikahan", en: "Wedding Decoration" },
    eyebrow: { id: "DEKORASI PERNIKAHAN", en: "WEDDING DECORATION" },
    metaTitle: "Dekorasi Pernikahan Bali yang Elegan & Berkesan",
    metaDescription:
      "Dekorasi pernikahan Bali dengan tenda, penataan area, bunga, pencahayaan, dan perlengkapan acara. Konsultasikan konsep pernikahan Anda dengan Purusa Utama.",
    schemaName: "Dekorasi Pernikahan Bali",
    h1: {
      id: "Dekorasi Pernikahan di Bali yang Elegan & Berkesan",
      en: "Elegant & Memorable Wedding Decoration in Bali",
    },
    lead: {
      id: "Dari tenda hingga penataan area dan perlengkapan, Purusa Utama membantu menyatukan dekorasi agar hari pernikahan Anda terasa hangat, rapi, dan berkesan.",
      en: "From tents to venue styling and event essentials, Purusa Utama brings the details together so your wedding day feels warm, composed, and memorable.",
    },
    cardSummary: {
      id: "Konsep dekorasi pernikahan dengan tenda, bunga, dan penataan area yang menyatu.",
      en: "Wedding decoration concepts bringing tents, flowers, and venue styling together.",
    },
    image: {
      src: media.gallery["garden-couple"].src,
      alt: media.gallery["garden-couple"].alt,
      position: "50% 30%",
    },
    highlights: [
      { id: "Konsep adat maupun modern", en: "Traditional or modern concepts" },
      { id: "Tenda, dekorasi & penataan area", en: "Tents, decoration & venue styling" },
      { id: "Koordinasi perlengkapan acara", en: "Event equipment coordination" },
      { id: "Melayani wilayah Bali", en: "Serving all of Bali" },
    ],
    introTitle: {
      id: "Suasana pernikahan yang mencerminkan cerita Anda",
      en: "A wedding atmosphere that reflects your story",
    },
    intro: [
      {
        id: "Hari pernikahan adalah momen yang ingin dikenang oleh pasangan, keluarga, dan tamu. Dekorasi berperan besar dalam membangun suasana tersebut, mulai dari pintu masuk, area upacara, meja tamu, hingga panggung atau area foto.",
        en: "A wedding day is a moment couples, families, and guests want to remember. Decoration plays a major role in shaping that atmosphere, from the entrance and ceremony area to guest tables and the photo backdrop.",
      },
      {
        id: "Purusa Utama membantu menyatukan tenda, dekorasi, pencahayaan, dan perlengkapan acara dalam satu koordinasi sehingga rencana Anda terasa lebih mudah dan tertata.",
        en: "Purusa Utama brings tents, decoration, lighting, and event equipment together under one coordination, making your plans easier to manage and more cohesive.",
      },
    ],
    sections: [
      {
        title: {
          id: "Memadukan adat Bali dan gaya modern",
          en: "Blending Balinese tradition with modern style",
        },
        body: {
          id: "Setiap pasangan memiliki selera dan latar belakang yang berbeda. Kami mengajak Anda berdiskusi tentang tema, warna favorit, lokasi acara, serta unsur adat yang ingin ditampilkan agar dekorasi terasa personal dan tetap selaras dengan venue.",
          en: "Every couple has a different style and background. We discuss your theme, preferred colours, venue, and the traditional elements you want to highlight so the decoration feels personal and works with the setting.",
        },
      },
      {
        title: {
          id: "Satu koordinasi untuk tenda, dekorasi, dan perlengkapan",
          en: "One coordination for tents, decoration, and equipment",
        },
        body: {
          id: "Dekorasi tenda, penataan area, kursi, meja, AC portabel, dan pencahayaan dapat direncanakan bersama. Dengan begitu, setiap elemen saling mendukung dan tampilan acara tetap rapi.",
          en: "Tent decoration, venue styling, chairs, tables, portable AC, and lighting can all be planned together. That way each element supports the others and the overall look stays composed.",
        },
        bullets: [
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "Penataan area upacara dan resepsi", en: "Ceremony and reception styling" },
          { id: "Kursi, meja, AC, dan pencahayaan", en: "Chairs, tables, AC, and lighting" },
          { id: "Konsultasi konsep dan kebutuhan", en: "Concept and requirements consultation" },
        ],
      },
      {
        title: {
          id: "Menyiapkan hari acara dengan tenang",
          en: "Prepare for the day with confidence",
        },
        body: {
          id: "Semakin awal Anda menghubungi kami, semakin leluasa waktu untuk membahas konsep dan menyesuaikan perlengkapan. Sampaikan tanggal, lokasi, perkiraan jumlah tamu, dan referensi dekorasi yang Anda sukai.",
          en: "The earlier you get in touch, the more time we have to refine your concept and equipment. Share your date, venue, estimated guest count, and any decoration references you like.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah bisa konsultasi konsep dekorasi pernikahan?",
          en: "Can I consult about a wedding decoration concept?",
        },
        answer: {
          id: "Tentu. Sampaikan ide, tema, dan referensi yang Anda sukai melalui WhatsApp atau situs pesan online kami.",
          en: "Of course. Share your ideas, theme, and references via WhatsApp or our online booking site.",
        },
      },
      {
        question: {
          id: "Apakah dekorasi bisa digabung dengan sewa tenda, kursi, dan AC?",
          en: "Can decoration be combined with tent, chair, and AC rental?",
        },
        answer: {
          id: "Bisa. Purusa Utama menyediakan tenda, dekorasi, kursi, meja, pendingin, dan pencahayaan yang dapat direncanakan dalam satu koordinasi.",
          en: "Yes. Purusa Utama provides tents, decoration, chairs, tables, cooling, and lighting that can be planned together.",
        },
      },
      {
        question: {
          id: "Apakah melayani pernikahan di luar Buleleng?",
          en: "Do you serve weddings outside Buleleng?",
        },
        answer: {
          id: "Ya. Kami melayani berbagai wilayah di Bali. Hubungi kami untuk membahas lokasi acara Anda.",
          en: "Yes. We serve locations across Bali. Contact us to discuss your wedding venue.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan dekorasi pernikahan?",
          en: "How do I book wedding decoration?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online. Tim kami akan membantu membahas konsep dan kebutuhan acara Anda.",
          en: "Contact us via WhatsApp or our online booking site. Our team will help work through your concept and event needs.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-tenda-plafon-bali", "sewa-kursi-meja-bali"],
  },
  {
    slug: "sewa-kursi-meja-bali",
    order: 4,
    navLabel: { id: "Kursi & Meja", en: "Chairs & Tables" },
    eyebrow: { id: "KURSI & MEJA", en: "CHAIRS & TABLES" },
    metaTitle: "Sewa Kursi & Meja Acara di Bali",
    metaDescription:
      "Sewa kursi dan meja acara di Bali yang nyaman dan terawat untuk pernikahan, undangan, dan event perusahaan. Lengkapi dengan tenda, dekorasi, AC, dan pencahayaan.",
    schemaName: "Sewa Kursi dan Meja Acara Bali",
    h1: {
      id: "Sewa Kursi & Meja Acara di Bali",
      en: "Event Chair & Table Rentals in Bali",
    },
    lead: {
      id: "Penyewaan berbagai tipe kursi dan meja acara yang nyaman dan terawat untuk pernikahan, acara keluarga, undangan, maupun event perusahaan di Bali.",
      en: "Rent well-maintained, comfortable event chairs and tables for weddings, family gatherings, formal invitations, and corporate events in Bali.",
    },
    cardSummary: {
      id: "Berbagai tipe kursi dan meja acara yang nyaman dan terawat.",
      en: "A range of comfortable, well-maintained event chairs and tables.",
    },
    image: {
      src: media.services.furniture.src,
      alt: media.services.furniture.alt,
    },
    highlights: [
      { id: "Berbagai tipe kursi & meja", en: "A range of chairs & tables" },
      { id: "Kondisi nyaman & terawat", en: "Comfortable & well maintained" },
      { id: "Pernikahan & acara formal", en: "Weddings & formal events" },
      { id: "Bagian dari paket lengkap", en: "Part of a complete setup" },
    ],
    introTitle: {
      id: "Kenyamanan tamu dimulai dari tempat duduk",
      en: "Guest comfort starts with seating",
    },
    intro: [
      {
        id: "Kursi dan meja bukan sekadar perlengkapan, tetapi bagian dari pengalaman tamu. Penataan yang rapi dan furnitur yang nyaman membantu acara terasa lebih tertata dan membuat tamu betah.",
        en: "Chairs and tables are more than equipment — they shape the guest experience. Neat arrangement and comfortable furniture help an event feel organised and keep guests at ease.",
      },
      {
        id: "Purusa Utama menyewakan berbagai tipe kursi dan meja acara yang terawat untuk memenuhi kebutuhan pernikahan, acara keluarga, undangan, hingga kegiatan perusahaan.",
        en: "Purusa Utama rents a variety of well-maintained event chairs and tables for weddings, family celebrations, formal gatherings, and company activities.",
      },
    ],
    sections: [
      {
        title: {
          id: "Pilihan fleksibel untuk berbagai acara",
          en: "Flexible options for every occasion",
        },
        body: {
          id: "Kebutuhan tempat duduk berbeda-beda tergantung jenis acara dan jumlah tamu. Kami membantu Anda memilih kombinasi kursi dan meja yang sesuai dengan konsep, ruang, dan alur acara.",
          en: "Seating needs vary with the type of event and guest count. We help you choose a combination of chairs and tables that fits your concept, space, and event flow.",
        },
      },
      {
        title: {
          id: "Terawat dan nyaman digunakan",
          en: "Well maintained and comfortable",
        },
        body: {
          id: "Kursi dan meja kami dipersiapkan dengan baik agar nyaman digunakan tamu dan tampil rapi di foto maupun saat acara berlangsung.",
          en: "Our chairs and tables are prepared with care so guests are comfortable and the setup looks neat both in photos and during the event.",
        },
      },
      {
        title: {
          id: "Lengkapi dengan perlengkapan lain",
          en: "Complete the setup with other essentials",
        },
        body: {
          id: "Anda dapat menggabungkan sewa kursi dan meja dengan tenda VIP, tenda plafon, dekorasi, pendingin ruangan portabel, serta pencahayaan dari Purusa Utama.",
          en: "You can combine your chair and table rental with a VIP tent, ceiling tent, decoration, portable cooling, and lighting from Purusa Utama.",
        },
        bullets: [
          { id: "Kursi acara empuk dan rapi", en: "Comfortable, neat event chairs" },
          { id: "Meja untuk tamu, prasmanan, atau kebutuhan acara", en: "Tables for guests, buffet, or event needs" },
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "AC portabel dan tata cahaya", en: "Portable AC and lighting" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          id: "Berapa jumlah kursi dan meja yang bisa disewa?",
          en: "How many chairs and tables can I rent?",
        },
        answer: {
          id: "Kebutuhan kursi dan meja dapat disesuaikan dengan jumlah tamu Anda. Hubungi kami untuk membahas kebutuhan dan ketersediaannya.",
          en: "Chair and table quantities can be matched to your guest count. Contact us to discuss your needs and availability.",
        },
      },
      {
        question: {
          id: "Apakah bisa menyewa kursi dan meja saja?",
          en: "Can I rent only chairs and tables?",
        },
        answer: {
          id: "Bisa. Anda dapat memilih perlengkapan yang dibutuhkan saja, atau menggabungkannya dengan layanan lain dari Purusa Utama.",
          en: "Yes. You can choose only the items you need or combine them with other Purusa Utama services.",
        },
      },
      {
        question: {
          id: "Apakah melayani acara di berbagai wilayah Bali?",
          en: "Do you serve events across Bali?",
        },
        answer: {
          id: "Ya. Kami berbasis di Buleleng dan melayani berbagai wilayah di Bali. Hubungi kami untuk membahas lokasi acara Anda.",
          en: "Yes. We are based in Buleleng and serve locations across Bali. Contact us to discuss your venue.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan kursi dan meja?",
          en: "How do I book chairs and tables?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online. Sampaikan tanggal, lokasi, dan perkiraan jumlah tamu Anda.",
          en: "Contact us via WhatsApp or our online booking site. Share your date, venue, and estimated guest count.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-tenda-plafon-bali", "sewa-ac-pencahayaan-bali"],
  },
  {
    slug: "sewa-ac-pencahayaan-bali",
    order: 5,
    navLabel: { id: "Pendingin & Pencahayaan", en: "AC & Lighting" },
    eyebrow: { id: "PENDINGIN & PENCAHAYAAN", en: "AC & LIGHTING" },
    metaTitle: "Sewa AC & Pencahayaan Acara di Bali",
    metaDescription:
      "Sewa AC portabel dan tata pencahayaan acara di Bali untuk menjaga tamu nyaman dan suasana malam tetap hangat. Bagian dari layanan Purusa Utama.",
    schemaName: "Sewa AC dan Pencahayaan Acara Bali",
    h1: {
      id: "Sewa AC Portabel & Tata Pencahayaan Acara di Bali",
      en: "Portable AC & Event Lighting Rentals in Bali",
    },
    lead: {
      id: "Sistem AC portabel dan tata cahaya profesional membantu menjaga tamu tetap nyaman dan menyemarakkan suasana malam acara Anda.",
      en: "Portable air conditioning and professional lighting help keep guests comfortable and bring your evening event to life.",
    },
    cardSummary: {
      id: "AC portabel dan tata cahaya profesional untuk kenyamanan dan suasana acara.",
      en: "Portable AC and professional lighting for guest comfort and event atmosphere.",
    },
    image: {
      src: media.services["lighting-ac"].src,
      alt: media.services["lighting-ac"].alt,
    },
    highlights: [
      { id: "AC portabel", en: "Portable AC" },
      { id: "Tata pencahayaan acara", en: "Event lighting setup" },
      { id: "Kenyamanan tamu", en: "Guest comfort" },
      { id: "Terintegrasi dengan tenda", en: "Paired with your tent" },
    ],
    introTitle: {
      id: "Kenyamanan dan suasana dalam satu paket",
      en: "Comfort and atmosphere in one setup",
    },
    intro: [
      {
        id: "Cuaca Bali bisa hangat pada siang hari, sementara acara malam membutuhkan pencahayaan yang tepat. Dua hal ini sama-sama memengaruhi kenyamanan tamu dan kesan keseluruhan acara.",
        en: "Bali can be warm during the day, while evening events need the right lighting. Both details shape guest comfort and the overall impression of your event.",
      },
      {
        id: "Purusa Utama menyediakan AC portabel dan tata pencahayaan profesional yang dapat disesuaikan dengan tata letak tenda serta kebutuhan acara Anda.",
        en: "Purusa Utama provides portable AC units and professional lighting that can be matched to your tent layout and event requirements.",
      },
    ],
    sections: [
      {
        title: {
          id: "Menjaga tamu tetap nyaman di area tenda",
          en: "Keeping guests comfortable under the tent",
        },
        body: {
          id: "AC portabel membantu menjaga sirkulasi udara dan kenyamanan tamu di dalam area acara, terutama saat acara berlangsung pada siang hari atau di ruang yang ramai.",
          en: "Portable AC helps keep air moving and guests comfortable inside the event area, especially during daytime events or in a busy space.",
        },
      },
      {
        title: {
          id: "Pencahayaan yang membangun suasana",
          en: "Lighting that shapes the mood",
        },
        body: {
          id: "Tata cahaya profesional membantu memperjelas area utama, mempercantik dekorasi, dan menjaga suasana acara malam tetap hangat serta semarak.",
          en: "Professional lighting helps highlight the main area, bring out the decoration, and keep an evening event feeling warm and lively.",
        },
      },
      {
        title: {
          id: "Satu paket dengan tenda dan perlengkapan lain",
          en: "One package with tents and other equipment",
        },
        body: {
          id: "Gabungkan AC portabel dan pencahayaan dengan sewa tenda, kursi, meja, serta dekorasi agar kebutuhan acara Anda ditangani dalam satu koordinasi.",
          en: "Combine portable AC and lighting with tent, chair, table, and decoration rentals so your event needs are handled through one coordination.",
        },
        bullets: [
          { id: "AC portabel untuk area acara", en: "Portable AC for the event area" },
          { id: "Tata cahaya untuk panggung dan area tamu", en: "Lighting for the stage and guest area" },
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "Kursi, meja, dan dekorasi", en: "Chairs, tables, and decoration" },
        ],
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah AC portabel bisa digunakan di dalam tenda?",
          en: "Can portable AC be used inside a tent?",
        },
        answer: {
          id: "Bisa. AC portabel dirancang untuk membantu menjaga kenyamanan tamu di area tenda. Kebutuhan unit dapat didiskusikan sesuai ukuran tenda dan acara.",
          en: "Yes. Portable AC is intended to help keep guests comfortable under the tent. The number of units can be discussed based on tent size and event needs.",
        },
      },
      {
        question: {
          id: "Apakah pencahayaan bisa disesuaikan dengan konsep acara?",
          en: "Can lighting be adjusted to the event concept?",
        },
        answer: {
          id: "Tata pencahayaan dapat didiskusikan agar sesuai dengan suasana yang Anda inginkan untuk acara siang maupun malam.",
          en: "Lighting can be discussed so it suits the atmosphere you want for daytime or evening events.",
        },
      },
      {
        question: {
          id: "Apakah bisa digabung dengan sewa tenda dan kursi?",
          en: "Can it be combined with tent and chair rental?",
        },
        answer: {
          id: "Ya. AC portabel dan pencahayaan dapat digabungkan dengan tenda, kursi, meja, dan perlengkapan lainnya dari Purusa Utama.",
          en: "Yes. Portable AC and lighting can be combined with tents, chairs, tables, and other Purusa Utama equipment.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan AC dan pencahayaan?",
          en: "How do I book AC and lighting?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online, lalu ceritakan tanggal, lokasi, dan kebutuhan acara Anda.",
          en: "Contact us via WhatsApp or our online booking site, then tell us your date, venue, and event needs.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-tenda-plafon-bali", "sewa-kursi-meja-bali"],
  },
  {
    slug: "event-corporate-bali",
    order: 6,
    navLabel: { id: "Event Corporate", en: "Corporate Events" },
    eyebrow: { id: "EVENT CORPORATE", en: "CORPORATE EVENTS" },
    metaTitle: "Sewa Perlengkapan Event Corporate di Bali",
    metaDescription:
      "Sewa tenda, kursi, meja, AC, dan pencahayaan untuk event corporate di Bali. Purusa Utama mendukung gathering, seminar, dan acara perusahaan Anda.",
    schemaName: "Sewa Perlengkapan Event Corporate Bali",
    h1: {
      id: "Sewa Perlengkapan Event Corporate di Bali",
      en: "Corporate Event Equipment Rental in Bali",
    },
    lead: {
      id: "Tenda, kursi, meja, AC portabel, dan pencahayaan untuk mendukung gathering, seminar, hingga acara malam perusahaan Anda di Bali.",
      en: "Tents, chairs, tables, portable AC, and lighting to support company gatherings, seminars, and evening functions in Bali.",
    },
    cardSummary: {
      id: "Paket tenda, furnitur, AC, dan pencahayaan untuk gathering dan acara perusahaan.",
      en: "Tents, furniture, AC, and lighting packages for gatherings and company functions.",
    },
    image: {
      src: media.footerBand.src,
      alt: media.footerBand.alt,
      position: media.footerBand.position,
    },
    highlights: [
      { id: "Gathering, seminar & acara malam", en: "Gatherings, seminars & evening events" },
      { id: "Tenda, kursi, meja, AC & cahaya", en: "Tents, chairs, tables, AC & lighting" },
      { id: "Penataan rapi & terkoordinasi", en: "Neat, coordinated setup" },
      { id: "Melayani wilayah Bali", en: "Serving all of Bali" },
    ],
    introTitle: {
      id: "Perlengkapan acara yang mendukung agenda perusahaan",
      en: "Event equipment that supports your company agenda",
    },
    intro: [
      {
        id: "Acara perusahaan membutuhkan penataan yang rapi, nyaman, dan sesuai dengan agenda. Mulai dari gathering santai, seminar, hingga acara malam, perlengkapan yang tepat membantu acara berjalan lebih lancar.",
        en: "Corporate events call for a setup that is neat, comfortable, and aligned with the agenda. From relaxed gatherings and seminars to evening functions, the right equipment helps the programme run more smoothly.",
      },
      {
        id: "Purusa Utama membantu menyiapkan tenda, furnitur, pendingin ruangan, dan pencahayaan untuk berbagai kegiatan perusahaan di Bali dalam satu koordinasi.",
        en: "Purusa Utama helps prepare tents, furniture, cooling, and lighting for a range of company activities in Bali through one coordination point.",
      },
    ],
    sections: [
      {
        title: {
          id: "Untuk gathering, seminar, hingga acara malam",
          en: "For gatherings, seminars, and evening events",
        },
        body: {
          id: "Tata letak tenda dan perlengkapan dapat disesuaikan dengan jenis acara serta alur kegiatan perusahaan Anda, baik untuk area registrasi, ruang pertemuan, area makan, maupun panggung.",
          en: "Tent and equipment layouts can be adapted to your event type and programme flow, whether you need a registration area, meeting space, dining area, or stage.",
        },
      },
      {
        title: {
          id: "Satu koordinasi untuk perlengkapan utama",
          en: "One coordination for key equipment",
        },
        body: {
          id: "Pilih tenda VIP atau tenda plafon, lengkapi dengan kursi, meja, AC portabel, dan tata pencahayaan. Semua kebutuhan dapat dibicarakan bersama tim kami sehingga persiapan lebih terarah.",
          en: "Choose a VIP or ceiling tent, then add chairs, tables, portable AC, and lighting. Discuss everything with our team so your preparations stay organised.",
        },
        bullets: [
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "Kursi dan meja acara", en: "Event chairs and tables" },
          { id: "AC portabel untuk kenyamanan ruangan", en: "Portable AC for room comfort" },
          { id: "Tata pencahayaan acara", en: "Event lighting" },
        ],
      },
      {
        title: {
          id: "Persiapan yang terencana",
          en: "Planned preparation",
        },
        body: {
          id: "Sampaikan tanggal acara, lokasi, perkiraan jumlah peserta, dan kebutuhan khusus perusahaan Anda. Tim kami akan membantu menyesuaikan perlengkapan yang paling sesuai.",
          en: "Share your event date, venue, estimated attendance, and any specific company requirements. Our team will help match the most suitable equipment.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Jenis acara perusahaan apa saja yang dapat dilayani?",
          en: "What kinds of corporate events do you support?",
        },
        answer: {
          id: "Kami dapat membantu kebutuhan perlengkapan untuk gathering, seminar, acara keluarga perusahaan, hingga acara malam di Bali.",
          en: "We can support equipment needs for gatherings, seminars, company family events, and evening functions in Bali.",
        },
      },
      {
        question: {
          id: "Apakah bisa menyewa sebagian perlengkapan saja?",
          en: "Can I rent only some of the equipment?",
        },
        answer: {
          id: "Bisa. Anda dapat memilih tenda, kursi, meja, AC, pencahayaan, atau kombinasi yang sesuai dengan kebutuhan acara.",
          en: "Yes. You can choose tents, chairs, tables, AC, lighting, or a combination that fits your event.",
        },
      },
      {
        question: {
          id: "Apakah melayani event corporate di seluruh Bali?",
          en: "Do you serve corporate events across Bali?",
        },
        answer: {
          id: "Kami berbasis di Buleleng dan melayani berbagai wilayah di Bali. Hubungi kami untuk membahas lokasi acara perusahaan Anda.",
          en: "We are based in Buleleng and serve locations across Bali. Contact us to discuss your company event venue.",
        },
      },
      {
        question: {
          id: "Bagaimana cara meminta penawaran untuk event corporate?",
          en: "How do I request a quote for a corporate event?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online dengan informasi tanggal, lokasi, jumlah peserta, dan perlengkapan yang dibutuhkan.",
          en: "Contact us via WhatsApp or our online booking site with your date, venue, attendee estimate, and required equipment.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-kursi-meja-bali", "sewa-ac-pencahayaan-bali"],
  },
  {
    slug: "sewa-tenda-seririt",
    order: 7,
    navLabel: { id: "Sewa Tenda Seririt", en: "Seririt Tent Rental" },
    eyebrow: { id: "SERIRIT, BULELENG", en: "SERIRIT, BULELENG" },
    metaTitle: "Sewa Tenda Seririt Bali untuk Pernikahan & Acara",
    metaDescription:
      "Sewa tenda Seririt untuk pernikahan, syukuran, dan acara keluarga di Seririt, Buleleng. Tenda VIP, plafon, kursi, meja, AC, dan dekorasi dari Purusa Utama.",
    schemaName: "Sewa Tenda Seririt",
    h1: {
      id: "Sewa Tenda Seririt untuk Pernikahan & Berbagai Acara",
      en: "Tent Rentals in Seririt for Weddings & Events",
    },
    lead: {
      id: "Purusa Utama melayani sewa tenda di Seririt, Kecamatan Seririt, Kabupaten Buleleng — dari tenda VIP hingga tenda plafon lengkap dengan kursi, meja, AC, dan dekorasi acara.",
      en: "Purusa Utama provides tent rentals in Seririt, Buleleng — from VIP tents to ceiling tents, complete with chairs, tables, AC, and event decoration.",
    },
    cardSummary: {
      id: "Sewa tenda untuk pernikahan dan acara keluarga di Seririt, Buleleng.",
      en: "Tent rentals for weddings and family celebrations in Seririt, Buleleng.",
    },
    image: {
      src: media.services["standard-tents"].src,
      alt: media.services["standard-tents"].alt,
    },
    highlights: [
      { id: "Berbasis di Seririt, Buleleng", en: "Based in Seririt, Buleleng" },
      { id: "Tenda VIP & tenda plafon", en: "VIP & ceiling tents" },
      { id: "Kursi, meja, AC & dekorasi", en: "Chairs, tables, AC & decoration" },
      { id: "Melayani Seririt & sekitarnya", en: "Serving Seririt & nearby areas" },
    ],
    introTitle: {
      id: "Penyedia sewa tenda di Seririt sejak tahun 2000",
      en: "Tent rentals in Seririt since 2000",
    },
    intro: [
      {
        id: "Purusa Utama berbasis di Ringdikit, Kecamatan Seririt, Kabupaten Buleleng. Kami membantu warga Seririt dan sekitarnya menyiapkan tenda untuk pernikahan, syukuran, ulang tahun, hingga acara perusahaan.",
        en: "Purusa Utama is based in Ringdikit, Seririt District, Buleleng. We help families and organisers in Seririt and nearby areas prepare tents for weddings, thanksgiving gatherings, birthdays, and company events.",
      },
      {
        id: "Karena berada di Seririt, kami dapat berdiskusi langsung tentang lokasi acara, perkiraan jumlah tamu, dan perlengkapan yang dibutuhkan agar penataan berjalan rapi.",
        en: "Because we are based in Seririt, we can discuss your venue, estimated guest count, and equipment needs directly so the setup comes together neatly.",
      },
    ],
    sections: [
      {
        title: {
          id: "Tenda untuk pernikahan dan acara keluarga di Seririt",
          en: "Tents for weddings and family events in Seririt",
        },
        body: {
          id: "Tenda VIP dan tenda plafon dapat disesuaikan dengan suasana acara Anda, baik di halaman rumah, area upacara, villa, maupun lokasi terbuka di Seririt dan sekitarnya.",
          en: "VIP and ceiling tents can be matched to your celebration, whether it takes place in a family courtyard, ceremony area, villa, or open venue in Seririt and nearby areas.",
        },
      },
      {
        title: {
          id: "Dekorasi dan perlengkapan dalam satu koordinasi",
          en: "Decoration and equipment under one coordination",
        },
        body: {
          id: "Lengkapi sewa tenda dengan dekorasi pernikahan, kursi, meja, pendingin ruangan portabel, dan tata pencahayaan yang direncanakan bersama tim Purusa Utama.",
          en: "Add wedding decoration, chairs, tables, portable air conditioning, and lighting to your tent rental, all planned together with the Purusa Utama team.",
        },
        bullets: [
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "Kursi dan meja acara", en: "Event chairs and tables" },
          { id: "AC portabel dan pencahayaan", en: "Portable AC and lighting" },
          { id: "Dekorasi acara", en: "Event decoration" },
        ],
      },
      {
        title: {
          id: "Melayani Seririt hingga wilayah Buleleng lainnya",
          en: "From Seririt to other parts of Buleleng",
        },
        body: {
          id: "Selain Seririt, kami juga melayani acara di berbagai wilayah Kabupaten Buleleng dan Bali. Sampaikan tanggal, lokasi, dan kebutuhan acara Anda untuk membahas perlengkapan yang sesuai.",
          en: "Beyond Seririt, we also serve events across Buleleng and Bali. Share your date, venue, and requirements to discuss the right equipment for your event.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah melayani sewa tenda di Seririt?",
          en: "Do you rent tents in Seririt?",
        },
        answer: {
          id: "Ya. Purusa Utama berbasis di Ringdikit, Kecamatan Seririt, dan melayani sewa tenda untuk pernikahan, acara keluarga, serta acara perusahaan di Seririt dan sekitarnya.",
          en: "Yes. Purusa Utama is based in Ringdikit, Seririt District, and provides tent rentals for weddings, family gatherings, and company events in Seririt and nearby areas.",
        },
      },
      {
        question: {
          id: "Tenda apa saja yang tersedia untuk acara di Seririt?",
          en: "Which tents are available for events in Seririt?",
        },
        answer: {
          id: "Kami menyediakan tenda VIP dengan dekorasi eksklusif dan tenda plafon untuk berbagai acara. Keduanya dapat dilengkapi kursi, meja, AC portabel, dan pencahayaan.",
          en: "We offer VIP tents with exclusive decoration and ceiling tents for a range of events. Both can be paired with chairs, tables, portable AC, and lighting.",
        },
      },
      {
        question: {
          id: "Apakah bisa menggabungkan tenda dengan dekorasi pernikahan?",
          en: "Can I combine the tent with wedding decoration?",
        },
        answer: {
          id: "Bisa. Tenda, dekorasi pernikahan, kursi, meja, pendingin ruangan, dan pencahayaan dapat direncanakan dalam satu koordinasi.",
          en: "Yes. The tent, wedding decoration, chairs, tables, cooling, and lighting can all be planned together through one coordination.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan sewa tenda di Seririt?",
          en: "How do I book a tent rental in Seririt?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online. Sampaikan tanggal, lokasi acara di Seririt, perkiraan jumlah tamu, dan perlengkapan yang dibutuhkan.",
          en: "Contact us via WhatsApp or our online booking site. Share your date, venue in Seririt, estimated guest count, and required equipment.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-tenda-plafon-bali", "sewa-tenda-buleleng"],
  },
  {
    slug: "sewa-tenda-buleleng",
    order: 8,
    navLabel: { id: "Sewa Tenda Buleleng", en: "Buleleng Tent Rental" },
    eyebrow: { id: "BULELENG, BALI", en: "BULELENG, BALI" },
    metaTitle: "Sewa Tenda Buleleng Bali untuk Pernikahan & Acara",
    metaDescription:
      "Sewa tenda Buleleng untuk pernikahan, acara keluarga, dan corporate event di Seririt, Singaraja, Lovina, dan wilayah Buleleng. Tenda VIP, plafon, kursi, meja, AC, dekorasi.",
    schemaName: "Sewa Tenda Buleleng",
    h1: {
      id: "Sewa Tenda Buleleng untuk Pernikahan, Acara Keluarga & Corporate",
      en: "Tent Rentals in Buleleng for Weddings, Family Events & Corporate Functions",
    },
    lead: {
      id: "Purusa Utama melayani sewa tenda di berbagai wilayah Kabupaten Buleleng — termasuk Seririt, Lovina, dan Singaraja — untuk pernikahan, acara keluarga, hingga event perusahaan.",
      en: "Purusa Utama provides tent rentals across Buleleng — including Seririt, Lovina, and Singaraja — for weddings, family celebrations, and corporate events.",
    },
    cardSummary: {
      id: "Sewa tenda untuk pernikahan, acara keluarga, dan corporate di wilayah Buleleng.",
      en: "Tent rentals for weddings, family celebrations, and corporate events across Buleleng.",
    },
    image: {
      src: media.services["vip-tents"].src,
      alt: media.services["vip-tents"].alt,
    },
    highlights: [
      { id: "Melayani berbagai wilayah Buleleng", en: "Serving locations across Buleleng" },
      { id: "Tenda VIP & tenda plafon", en: "VIP & ceiling tents" },
      { id: "Kursi, meja, AC, cahaya & dekorasi", en: "Chairs, tables, AC, lighting & decoration" },
      { id: "Berpengalaman sejak tahun 2000", en: "Experienced since 2000" },
    ],
    introTitle: {
      id: "Sewa tenda untuk acara di Buleleng dan sekitarnya",
      en: "Tent rentals for events across Buleleng",
    },
    intro: [
      {
        id: "Kabupaten Buleleng memiliki beragam lokasi acara, dari halaman rumah keluarga hingga area terbuka dan venue pilihan. Purusa Utama membantu menyiapkan tenda dan perlengkapan yang sesuai dengan kebutuhan acara Anda.",
        en: "Buleleng offers a wide variety of event settings, from family courtyards to open venues. Purusa Utama helps prepare tents and equipment to suit your celebration.",
      },
      {
        id: "Berbasis di Ringdikit, Seririt, kami telah melayani pernikahan dan acara di Buleleng serta Bali sejak tahun 2000 dengan koordinasi yang mudah dan penataan yang rapi.",
        en: "Based in Ringdikit, Seririt, we have served weddings and events in Buleleng and across Bali since 2000 with straightforward coordination and neat setups.",
      },
    ],
    sections: [
      {
        title: {
          id: "Pilihan tenda sesuai jenis dan skala acara",
          en: "Tent options for every event type and size",
        },
        body: {
          id: "Pilih tenda VIP untuk acara utama yang berkesan atau tenda plafon untuk area yang tampil bersih dan tertata. Ukuran, bentuk, dan tata letak dapat didiskusikan berdasarkan lokasi serta perkiraan jumlah tamu.",
          en: "Choose a VIP tent for a memorable main area or a ceiling tent for a clean, composed look. Size, shape, and layout can be discussed based on your venue and estimated guest count.",
        },
      },
      {
        title: {
          id: "Perlengkapan acara lengkap dalam satu koordinasi",
          en: "Complete event equipment through one coordination",
        },
        body: {
          id: "Selain tenda, tersedia kursi, meja, AC portabel, tata pencahayaan, dan dekorasi pernikahan. Anda dapat memilih kombinasi yang paling sesuai dengan acara Anda di Buleleng.",
          en: "Alongside tents, we provide chairs, tables, portable AC, lighting, and wedding decoration. You can choose the combination that best fits your event in Buleleng.",
        },
        bullets: [
          { id: "Tenda VIP dan tenda plafon", en: "VIP and ceiling tents" },
          { id: "Kursi dan meja acara", en: "Event chairs and tables" },
          { id: "AC portabel dan tata cahaya", en: "Portable AC and lighting" },
          { id: "Dekorasi pernikahan", en: "Wedding decoration" },
        ],
      },
      {
        title: {
          id: "Konsultasikan kebutuhan acara Anda di Buleleng",
          en: "Discuss your event needs in Buleleng",
        },
        body: {
          id: "Sampaikan tanggal, lokasi, perkiraan jumlah tamu, dan jenis acara Anda melalui WhatsApp atau situs pesan online. Tim kami akan membantu merekomendasikan tenda dan perlengkapan yang sesuai.",
          en: "Share your date, venue, estimated guest count, and event type via WhatsApp or our online booking site. Our team will help recommend suitable tents and equipment.",
        },
      },
    ],
    faqs: [
      {
        question: {
          id: "Apakah melayani sewa tenda di seluruh Buleleng?",
          en: "Do you rent tents across Buleleng?",
        },
        answer: {
          id: "Ya. Kami berbasis di Seririt, Buleleng, dan melayani berbagai wilayah di Buleleng termasuk Seririt, Lovina, Singaraja, dan sekitarnya. Hubungi kami untuk membahas lokasi acara Anda.",
          en: "Yes. We are based in Seririt, Buleleng, and serve locations across Buleleng including Seririt, Lovina, Singaraja, and surrounding areas. Contact us to discuss your venue.",
        },
      },
      {
        question: {
          id: "Apa perbedaan tenda VIP dan tenda plafon?",
          en: "What is the difference between a VIP tent and a ceiling tent?",
        },
        answer: {
          id: "Tenda VIP memiliki dekorasi eksklusif untuk acara utama, sedangkan tenda plafon menonjolkan penutup langit-langit yang rapi. Keduanya dapat disesuaikan dengan kebutuhan acara Anda.",
          en: "VIP tents feature exclusive decoration for a main event area, while ceiling tents highlight a neat fabric ceiling. Both can be adapted to your event requirements.",
        },
      },
      {
        question: {
          id: "Apakah bisa sewa tenda untuk event corporate di Buleleng?",
          en: "Can I rent tents for a corporate event in Buleleng?",
        },
        answer: {
          id: "Bisa. Kami melayani kebutuhan tenda, kursi, meja, AC portabel, dan pencahayaan untuk gathering, seminar, hingga acara malam perusahaan.",
          en: "Yes. We support tent, chair, table, portable AC, and lighting needs for gatherings, seminars, and evening company functions.",
        },
      },
      {
        question: {
          id: "Bagaimana cara memesan sewa tenda di Buleleng?",
          en: "How do I book a tent rental in Buleleng?",
        },
        answer: {
          id: "Hubungi kami melalui WhatsApp atau situs pesan online. Sampaikan tanggal, lokasi acara di Buleleng, perkiraan jumlah tamu, dan perlengkapan yang dibutuhkan.",
          en: "Contact us via WhatsApp or our online booking site. Share your date, venue in Buleleng, estimated guest count, and required equipment.",
        },
      },
    ],
    related: ["sewa-tenda-vip-bali", "sewa-tenda-plafon-bali", "sewa-tenda-seririt"],
  },
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function getRelatedServicePages(page: ServicePageData): ServicePageData[] {
  return page.related
    .map((slug) => getServicePage(slug))
    .filter((related): related is ServicePageData => Boolean(related));
}
