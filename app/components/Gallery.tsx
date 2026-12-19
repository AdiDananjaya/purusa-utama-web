"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";

type GalleryMediaKey = keyof typeof media.gallery;

type GalleryItem = {
  key: GalleryMediaKey;
  badge: string;
  shapeClass: string;
};

const desktopColumns: GalleryItem[][] = [
  [
    { key: "candle", badge: "01", shapeClass: "aspect-[400/560]" },
    { key: "garden-couple", badge: "02", shapeClass: "aspect-[400/286]" },
  ],
  [
    { key: "pier-heart", badge: "03", shapeClass: "aspect-[400/380]" },
    { key: "table-setup", badge: "04", shapeClass: "aspect-[400/466]" },
  ],
  [{ key: "ceremony-tent", badge: "05", shapeClass: "aspect-[400/870]" }],
];

const mobileItems: GalleryItem[] = [
  { key: "pier-heart", badge: "01", shapeClass: "col-span-2 aspect-[342/250]" },
  { key: "candle", badge: "02", shapeClass: "aspect-[165/330]" },
  { key: "table-setup", badge: "03", shapeClass: "aspect-[165/330]" },
  { key: "garden-couple", badge: "04", shapeClass: "col-span-2 aspect-[342/250]" },
  { key: "pier-heart", badge: "05", shapeClass: "col-span-2 aspect-[342/190]" },
];

export default function Gallery() {
  const { language, dict } = useLanguage();

  return (
    <section id="gallery" className="scroll-mt-6 bg-paper text-ink">
      <div className="section-x mx-auto max-w-[1440px] pb-11 pt-16 lg:pb-[120px] lg:pt-[106px]">
        <p className="font-sans text-[13px] font-bold leading-[1.4] tracking-[0.2em] text-clay lg:text-[15px]">
          {dict.gallery.eyebrow}
        </p>
        <h2 className="type-section-title mt-2 font-display font-normal leading-[1.02] tracking-[-0.02em] text-ink lg:leading-[1.05]">
          {dict.gallery.title}
        </h2>

        <div
          className="mt-[21px] h-px w-full bg-clay lg:mt-[46px]"
          aria-hidden="true"
        />

        <div className="mt-[90px] grid grid-cols-2 gap-3 lg:hidden">
          {mobileItems.map((item, index) => {
            const image = media.gallery[item.key];
            return (
              <figure
                key={`${item.key}-${index}`}
                className={`relative overflow-hidden rounded-[20px] bg-sage ${item.shapeClass}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt[language]}
                  fill
                  sizes="(max-width: 1023px) 100vw, 0vw"
                  className="object-cover"
                  style={{ objectPosition: "position" in image ? image.position : "50% 50%" }}
                />
                <figcaption
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 inline-flex h-7 w-10 items-center justify-center rounded-[14px] bg-[#26302C] font-sans text-[13px] font-bold leading-[1.4] text-[#F6F1E7]"
                >
                  {item.badge}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-[68px] hidden grid-cols-3 gap-6 lg:grid">
          {desktopColumns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-6">
              {column.map((item) => {
                const image = media.gallery[item.key];
                return (
                  <figure
                    key={item.key}
                    className={`relative overflow-hidden rounded-[24px] bg-sage ${item.shapeClass}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt[language]}
                      fill
                      sizes="(min-width: 1024px) 33vw, 0vw"
                      className="object-cover"
                      style={{
                        objectPosition: "position" in image ? image.position : "50% 50%",
                      }}
                    />
                    <figcaption
                      aria-hidden="true"
                      className="absolute left-5 top-5 inline-flex h-[34px] w-14 items-center justify-center rounded-[17px] bg-ink/60 font-sans text-sm font-bold leading-[1.4] tracking-[0.08em] text-cream backdrop-blur-sm"
                    >
                      {item.badge}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
