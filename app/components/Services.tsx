"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";
import type { ServiceSlug } from "../data/servicePages";
import Reveal from "./Reveal";

type ServiceMediaKey = keyof typeof media.services;

const servicePageByItem: Record<string, ServiceSlug> = {
  "vip-tents": "sewa-tenda-vip-bali",
  "standard-tents": "sewa-tenda-plafon-bali",
  furniture: "sewa-kursi-meja-bali",
  "lighting-ac": "sewa-ac-pencahayaan-bali",
};

export default function Services() {
  const { language, dict } = useLanguage();
  const [feature, ...rest] = dict.services.items;
  const featureSlug = servicePageByItem[feature.id];

  return (
    <section
      id="services"
      className="scroll-mt-[72px] bg-paper text-ink lg:scroll-mt-[88px]"
    >
      <div className="section-x mx-auto max-w-[1440px] pb-20 pt-14 lg:pb-28 lg:pt-24">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow eyebrow-light lg:text-[13px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                {dict.services.eyebrow}
              </p>
              <h2 className="type-section-title mt-5 text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink">
                {dict.services.title}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="hidden shrink-0 pb-1 font-display text-[44px] font-black leading-none tracking-[-0.04em] text-clay-deep lg:block"
            >
              01—04
            </span>
          </div>
        </Reveal>

        <div aria-hidden="true" className="mt-8 h-px w-full bg-ink/10 lg:mt-10" />

        <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-5 xl:gap-6">
          <Reveal className="h-full">
            <article className="group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[32px] bg-forest p-6 text-cream lg:min-h-[600px] lg:p-8 xl:p-10">
              <Image
                src={media.services[feature.id as ServiceMediaKey].src}
                alt={media.services[feature.id as ServiceMediaKey].alt[language]}
                fill
                sizes="(min-width: 1440px) 650px, (min-width: 1024px) 48vw, 100vw"
                className="media-zoom object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0.24)_0%,rgba(17,24,21,0.08)_38%,rgba(17,24,21,0.9)_100%)]"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-9 w-fit min-w-[52px] items-center justify-center rounded-full bg-cream px-4 font-sans text-[13px] font-bold leading-none tracking-[0.08em] text-ink"
              >
                01
              </span>
              <div className="relative mt-auto max-w-[480px] pt-16">
                <h3 className="type-service-feature-title text-balance font-display font-black leading-[1.08] tracking-[-0.02em] text-cream">
                  {feature.title}
                </h3>
                <p className="type-service-feature-copy mt-3 text-pretty leading-[1.55] text-[#EDE8DC] lg:mt-4">
                  {feature.description}
                </p>
                <a
                  href={`/layanan/${featureSlug}`}
                  aria-label={`${feature.title} — ${dict.services.learnMore}`}
                  className="group/link mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-cream/30 px-5 text-sm font-bold leading-none text-cream transition-colors duration-150 hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  {dict.services.learnMore}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-4 lg:gap-5">
            {rest.map((item, index) => {
              const image = media.services[item.id as ServiceMediaKey];
              const number = String(index + 2).padStart(2, "0");
              const serviceSlug = servicePageByItem[item.id];

              return (
                <Reveal key={item.id} delay={index * 80} className="flex-1">
                  <article className="group flex h-full items-stretch gap-3 rounded-[28px] border border-ink/10 bg-cream p-2.5 pr-4 transition-colors duration-200 hover:border-ink/20 sm:gap-4 sm:pr-5 lg:gap-5 lg:p-3 lg:pr-6">
                    <div className="relative w-[96px] shrink-0 overflow-hidden rounded-[20px] bg-sage sm:w-[150px] lg:w-[170px] xl:w-[190px]">
                      <Image
                        src={image.src}
                        alt={image.alt[language]}
                        fill
                        sizes="(min-width: 1440px) 190px, (min-width: 1024px) 170px, 30vw"
                        className="media-zoom object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-2.5 top-2.5 inline-flex h-7 min-w-9 items-center justify-center rounded-full bg-clay px-2 font-sans text-xs font-bold leading-none text-ink"
                      >
                        {number}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-center py-3 lg:py-4 lg:pr-1">
                      <h3 className="type-service-card-title text-balance font-display font-bold leading-[1.15] tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="type-service-card-copy mt-2 text-pretty leading-[1.5] text-[#3F4B45] lg:mt-2.5">
                        {item.description}
                      </p>
                      <a
                        href={`/layanan/${serviceSlug}`}
                        aria-label={`${item.title} — ${dict.services.learnMore}`}
                        className="group/link mt-2.5 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full text-sm font-bold leading-none text-clay-deep transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                      >
                        {dict.services.learnMore}
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
