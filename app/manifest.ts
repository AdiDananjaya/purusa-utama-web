import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Purusa Utama — Sewa Tenda & Dekorasi Bali",
    short_name: "Purusa Utama",
    description:
      "Sewa tenda VIP, tenda plafon, kursi, meja, AC, pencahayaan, dan dekorasi pernikahan di Seririt, Buleleng, dan seluruh Bali.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F0E8",
    theme_color: "#F4F0E8",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
