import id from "../dictionaries/id.json";

const siteUrl = "https://www.purusautama.com/";
export const siteOrigin = siteUrl.replace(/\/$/, "");
export const whatsappUrl = "http://wa.me/+6289505880643";
export const bookingUrl = "https://sewa.purusautama.com/";

export const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}#business`,
  name: "Purusa Utama",
  url: siteUrl,
  image: `${siteUrl}images/new-bali-modern/og-cover.jpg`,
  logo: `${siteUrl}icon-512.png`,
  description:
    "Sewa tenda VIP, kursi, meja, dan dekorasi elegan di Seririt, Buleleng, dan seluruh Bali. Menciptakan suasana premium tak terlupakan untuk pernikahan, corporate event, dan acara sejak tahun 2000.",
  foundingDate: "2000",
  telephone: "+6289505880643",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Seririt-Pupuan, Ringdikit, Kec. Seririt",
    addressLocality: "Kabupaten Buleleng",
    addressRegion: "Bali",
    postalCode: "81153",
    addressCountry: "ID",
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Kecamatan Seririt",
    },
    {
      "@type": "AdministrativeArea",
      name: "Kabupaten Buleleng",
    },
    {
      "@type": "AdministrativeArea",
      name: "Bali",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan Purusa Utama",
    itemListElement: id.services.items.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
      },
    })),
  },
};
