import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "../../components/ServicePageView";
import { siteOrigin } from "../../data/business";
import { getServicePage, servicePages } from "../../data/servicePages";

export const dynamicParams = false;

type ServiceRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) return {};

  const url = `${siteOrigin}/layanan/${page.slug}`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      alternateLocale: "en_US",
      url,
      title: `${page.metaTitle} | Purusa Utama`,
      description: page.metaDescription,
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
      title: `${page.metaTitle} | Purusa Utama`,
      description: page.metaDescription,
      images: ["/images/new-bali-modern/og-cover.jpg"],
    },
  };
}

export default async function ServicePage({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) notFound();

  const url = `${siteOrigin}/layanan/${page.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.schemaName,
        serviceType: page.schemaName,
        description: page.metaDescription,
        url,
        image: `${siteOrigin}${page.image.src}`,
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Bali",
        },
        provider: {
          "@id": `${siteOrigin}/#business`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
            item: `${siteOrigin}/layanan`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.schemaName,
            item: url,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question.id,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.id,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ServicePageView page={page} />
    </>
  );
}
