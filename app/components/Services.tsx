"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";

type ServiceMediaKey = keyof typeof media.services;

export default function Services() {
  const { language, dict } = useLanguage();

  return (
    <section
      id="services"
      className="scroll-mt-6 bg-paper text-ink lg:scroll-mt-8 lg:rounded-t-[36px]"
    >
      <div className="section-x mx-auto max-w-[1440px] pb-[240px] pt-[100px] lg:pb-[180px] lg:pt-[90px]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-sans text-[13px] font-bold leading-[1.4] tracking-[0.2em] text-clay lg:text-[15px]">
              {dict.services.eyebrow}
            </p>
            <h2 className="type-section-title mt-2 font-display font-normal leading-[1.02] tracking-[-0.02em] text-ink lg:mt-1 lg:leading-[1.05]">
              {dict.services.title}
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="hidden shrink-0 pb-1 font-display text-[56px] font-normal leading-[1.1] text-clay lg:block"
          >
            01—04
          </span>
        </div>

        <div className="mt-[22px] h-px w-full bg-clay lg:mt-[42px] lg:bg-sage" aria-hidden="true" />

        <div className="mt-[52px] grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-[minmax(0,608fr)_minmax(0,616fr)] lg:gap-x-6 lg:gap-y-[30px]">
          {dict.services.items.map((item, index) => {
            const image = media.services[item.id as ServiceMediaKey];
            const number = String(index + 1).padStart(2, "0");

            if (index === 0) {
              return (
                <article
                  key={item.id}
                  className="group relative row-span-3 h-[430px] overflow-hidden rounded-[26px] bg-ink lg:h-auto lg:rounded-[32px]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt[language]}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0)_0%,rgba(17,24,21,0.35)_40%,rgba(17,24,21,0.94)_100%)]"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-5 inline-flex h-7 w-11 items-center justify-center rounded-[14px] bg-clay font-sans text-[13px] font-bold leading-[1.4] text-white lg:left-8 lg:top-8 lg:h-9 lg:w-16 lg:rounded-[18px] lg:text-[15px] lg:text-ink"
                  >
                    {number}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 pb-10 lg:p-8 lg:pb-11">
                    <h3 className="type-service-feature-title font-display font-normal leading-[1.15] tracking-[-0.01em] text-[#F6F1E7] lg:leading-[1.1] lg:tracking-normal lg:text-cream">
                      {item.title}
                    </h3>
                    <p className="type-service-feature-copy mt-3 max-w-[302px] font-sans font-normal leading-[1.5] text-[#E6E1D5] lg:mt-3 lg:max-w-[480px] lg:leading-[1.5] lg:text-[#EDE8DC]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                className="group flex min-h-[370px] flex-col rounded-[26px] bg-cream lg:min-h-[250px] lg:flex-row lg:gap-6 lg:rounded-[28px] lg:p-3"
              >
                <div className="service-thumb relative mx-2 mt-2 h-[190px] overflow-hidden rounded-[20px] lg:m-0 lg:h-[226px] lg:shrink-0">
                  <Image
                    src={image.src}
                    alt={image.alt[language]}
                    fill
                    sizes="(min-width: 1024px) 220px, 90vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 inline-flex h-7 w-11 items-center justify-center rounded-[14px] bg-clay font-sans text-[13px] font-bold leading-[1.4] text-white lg:hidden"
                  >
                    {number}
                  </span>
                </div>

                <div className="px-6 pb-6 pt-3.5 lg:flex lg:flex-col lg:justify-start lg:px-0 lg:py-[22px] lg:pr-3">
                  <span
                    aria-hidden="true"
                    className="hidden font-sans text-base font-bold leading-[1.4] tracking-[0.14em] text-clay lg:block"
                  >
                    {number}
                  </span>
                  <h3 className="type-service-card-title font-display font-normal leading-[1.2] tracking-[-0.01em] text-ink lg:mt-1 lg:leading-[1.15] lg:tracking-normal">
                    {item.title}
                  </h3>
                  <p className="type-service-card-copy mt-3 max-w-[294px] font-sans font-normal leading-[1.5] text-[#4A5650] lg:mt-3.5 lg:max-w-[336px] lg:leading-[1.45] lg:text-[#3E4A44]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
