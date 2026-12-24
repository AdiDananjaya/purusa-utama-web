import type { Metadata } from "next";
import ServicesHubView from "../components/ServicesHubView";
import { siteOrigin } from "../data/business";
import { servicePages } from "../data/servicePages";

const hubUrl = `${siteOrigin}/layanan`;
const hubTitle = "Layanan Sewa Tenda Seririt, Buleleng & Dekorasi Bali";
const hubDescription =
  "Layanan Purusa Utama di Seririt, Buleleng, dan Bali: sewa tenda VIP, tenda plafon, dekorasi pernikahan, kursi & meja, AC & pencahayaan, serta event corporate.";

export const metadata: Metadata = {
  title: hubTitle,
  description: hubDescription,
  alternates: {
    canonical: hubUrl,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    url: hubUrl,
    title: `${hubTitle} | Purusa Utama`,
    description: hubDescription,
    siteName: "Purusa Utama",
    images: [
      {
        url: "/images/new-bali-modern/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Pasangan pengantin adat Bali di taman hijau",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${hubTitle} | Purusa Utama`,
    description: hubDescription,
    images: ["/images/new-bali-modern/og-cover.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${hubUrl}#webpage`,
      url: hubUrl,
      name: hubTitle,
      description: hubDescription,
      inLanguage: "id-ID",
    },
    {
      "@type": "ItemList",
      "@id": `${hubUrl}#services`,
      name: "Layanan Purusa Utama",
      itemListElement: servicePages.map((page, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteOrigin}/layanan/${page.slug}`,
        name: page.schemaName,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${hubUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: `${siteOrigin}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Layanan",
          item: hubUrl,
        },
      ],
    },
  ],
};

export default function ServicesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ServicesHubView />
    </>
  );
}
