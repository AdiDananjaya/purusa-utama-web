"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";
import Reveal from "./Reveal";

type GalleryMediaKey = keyof typeof media.gallery;

type GalleryItem = {
  key: GalleryMediaKey;
  badge: string;
  shapeClass: string;
  badgeClass?: string;
};

const desktopColumns: { items: GalleryItem[]; offsetClass: string }[] = [
  {
    offsetClass: "",
    items: [
      { key: "candle", badge: "01", shapeClass: "aspect-[400/560]" },
      { key: "garden-couple", badge: "02", shapeClass: "aspect-[400/286]" },
    ],
  },
  {
    offsetClass: "lg:pt-12",
    items: [
      { key: "pier-heart", badge: "03", shapeClass: "aspect-[400/380]" },
      { key: "table-setup", badge: "04", shapeClass: "aspect-[400/466]" },
    ],
  },
  {
    offsetClass: "lg:pt-6",
    items: [
      {
        key: "ceremony-tent",
        badge: "05",
        shapeClass: "aspect-[400/870]",
        badgeClass: "bottom-5 left-5 xl:bottom-6 xl:left-6",
      },
    ],
  },
];

const mobileItems: GalleryItem[] = [
  { key: "pier-heart", badge: "01", shapeClass: "col-span-2 aspect-[342/250]" },
  { key: "candle", badge: "02", shapeClass: "aspect-[165/330]" },
  { key: "table-setup", badge: "03", shapeClass: "aspect-[165/330]" },
  { key: "garden-couple", badge: "04", shapeClass: "col-span-2 aspect-[342/250]" },
  { key: "ceremony-tent", badge: "05", shapeClass: "col-span-2 aspect-[342/190]" },
];

export default function Gallery() {
  const { language, dict } = useLanguage();

  return (
    <section
      id="gallery"
      className="relative scroll-mt-[72px] overflow-hidden bg-ink text-cream lg:scroll-mt-[88px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-forest/70 blur-3xl lg:h-96 lg:w-96"
      />

      <div className="section-x relative mx-auto max-w-[1440px] pb-20 pt-16 lg:pb-28 lg:pt-24">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow eyebrow-dark lg:text-[13px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                {dict.gallery.eyebrow}
              </p>
              <h2 className="type-section-title mt-5 text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-cream">
                {dict.gallery.title}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="hidden shrink-0 pb-1 font-display text-[44px] font-black leading-none tracking-[-0.04em] text-clay lg:block"
            >
              01—05
            </span>
          </div>
        </Reveal>

        <div aria-hidden="true" className="mt-8 h-px w-full bg-cream/10 lg:mt-10" />

        <div className="mt-8 grid grid-cols-2 gap-3 lg:hidden">
          {mobileItems.map((item, index) => {
            const image = media.gallery[item.key];
            return (
              <Reveal
                key={`${item.key}-${index}`}
                delay={index * 60}
                className={item.shapeClass}
              >
                <figure className="group relative h-full w-full overflow-hidden rounded-[24px] bg-forest ring-1 ring-cream/10">
                  <Image
                    src={image.src}
                    alt={image.alt[language]}
                    fill
                    sizes="(max-width: 1023px) 100vw, 0vw"
                    className="media-zoom object-cover"
                    style={{
                      objectPosition: "position" in image ? image.position : "50% 50%",
                    }}
                  />
                  <figcaption
                    aria-hidden="true"
                    className="absolute left-3 top-3 inline-flex h-7 min-w-10 items-center justify-center rounded-full bg-cream/95 px-3 text-xs font-bold leading-none text-ink"
                  >
                    {item.badge}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 hidden grid-cols-3 items-start gap-5 lg:grid xl:gap-6">
          {desktopColumns.map((column, columnIndex) => (
            <Reveal
              key={columnIndex}
              delay={columnIndex * 90}
              className={`flex flex-col gap-5 xl:gap-6 ${column.offsetClass}`}
            >
              {column.items.map((item) => {
                const image = media.gallery[item.key];
                return (
                  <figure
                    key={item.key}
                    className={`group relative overflow-hidden rounded-[26px] bg-forest ring-1 ring-cream/10 xl:rounded-[28px] ${item.shapeClass}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt[language]}
                      fill
                      sizes="(min-width: 1024px) 33vw, 0vw"
                      className="media-zoom object-cover"
                      style={{
                        objectPosition: "position" in image ? image.position : "50% 50%",
                      }}
                    />
                    <figcaption
                      aria-hidden="true"
                      className={`absolute inline-flex h-8 min-w-12 items-center justify-center rounded-full bg-cream/95 px-3 text-[13px] font-bold leading-none text-ink ${item.badgeClass ?? "left-5 top-5"}`}
                    >
                      {item.badge}
                    </figcaption>
                  </figure>
                );
              })}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
