import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { business } from "./data/business";

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#F4F0E8",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.purusautama.com/"),
  title: {
    default: "Purusa Utama | Sewa Tenda Seririt, Buleleng & Dekorasi Bali",
    template: "%s | Purusa Utama",
  },
  description:
    "Sewa tenda VIP, kursi, meja, dan dekorasi elegan di Seririt, Buleleng, dan seluruh Bali. Suasana premium untuk pernikahan, corporate event, dan acara sejak tahun 2000.",
  keywords: [
    "sewa tenda seririt",
    "sewa tenda buleleng",
    "sewa tenda di seririt",
    "sewa tenda di buleleng",
    "tenda seririt",
    "tenda buleleng",
    "sewa tenda bali",
    "dekorasi pernikahan bali",
    "bali wedding tent rental",
    "bali event decoration",
    "sewa kursi bali",
    "tenda VIP bali",
    "Purusa Utama",
    "rental tenda pernikahan",
  ],
  authors: [{ name: "Purusa Utama" }],
  creator: "Purusa Utama",
  publisher: "Purusa Utama",
  alternates: {
    canonical: "https://www.purusautama.com/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    url: "https://www.purusautama.com/",
    title: "Purusa Utama | Sewa Tenda Seririt, Buleleng & Dekorasi Bali",
    description:
      "Sewa tenda VIP, kursi, meja, dan dekorasi elegan di Seririt, Buleleng, dan seluruh Bali. Suasana premium untuk acara Anda.",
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
    title: "Purusa Utama | Sewa Tenda Seririt, Buleleng & Dekorasi Bali",
    description:
      "Sewa tenda VIP, kursi, meja, dan dekorasi elegan di Seririt, Buleleng, dan seluruh Bali. Suasana premium untuk acara Anda.",
    images: ["/images/new-bali-modern/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${satoshi.variable} relative bg-paper font-sans text-ink antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
