"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";

export default function Hero() {
  const { language, dict } = useLanguage();
  const featuredReview = dict.testimonials.reviews[0];

  return (
    <section
      id="top"
      className="relative scroll-mt-[72px] overflow-hidden bg-paper lg:scroll-mt-[88px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-sage/60 blur-3xl lg:-right-24 lg:top-10 lg:h-[560px] lg:w-[560px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-[280px] w-[280px] rounded-full bg-clay/10 blur-3xl"
      />

      <div className="section-x relative mx-auto max-w-[1440px] pb-14 pt-8 lg:pb-24 lg:pt-12">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20">
          <div className="relative z-10">
            <div className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-forest/25 bg-cream/70 px-4 py-2.5 text-[12px] font-bold uppercase leading-none tracking-[0.16em] text-forest shadow-[0_1px_0_rgba(17,24,21,0.03)] lg:text-[13px]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-clay" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1
              className="hero-enter type-hero-title mt-6 max-w-[680px] text-balance font-display font-black leading-[1.05] tracking-[-0.035em] text-ink lg:mt-7 lg:leading-[1.02]"
              style={{ animationDelay: "80ms" }}
            >
              {dict.hero.headlinePrefix}
              <span className="text-clay-deep">{dict.hero.headlineHighlight}</span>
              {dict.hero.headlineSuffix}
            </h1>

            <p
              className="hero-enter type-hero-subtitle mt-6 max-w-[500px] text-pretty leading-[1.55] text-[#3F4B45] lg:mt-7"
              style={{ animationDelay: "160ms" }}
            >
              {dict.hero.subheadline}
            </p>

            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row lg:mt-9"
              style={{ animationDelay: "240ms" }}
            >
              <a
                href="#contact"
                className="btn btn-primary group h-14 px-7 text-[17px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {dict.hero.cta}
                <ArrowDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </a>
              <a
                href="https://sewa.purusautama.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline group h-14 px-7 text-[17px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {dict.hero.cta2}
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span className="sr-only"> ({dict.a11y.newTab})</span>
              </a>
            </div>

            <div
              className="hero-enter mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium leading-none text-[#3F4B45]"
              style={{ animationDelay: "320ms" }}
            >
              <span className="inline-flex items-center gap-2">
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 text-clay-deep"
                />
                {dict.hero.location}
              </span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-ink/25 sm:block" />
              <span>{dict.hero.eventTypes}</span>
            </div>
          </div>

          <div
            className="hero-media relative lg:pl-2 xl:pl-6"
            style={{ animationDelay: "160ms" }}
          >
            <div
              aria-hidden="true"
              className="absolute -right-5 top-8 h-[78%] w-[88%] rotate-3 rounded-[48%_52%_44%_56%/55%_45%_55%_45%] bg-sage/80 lg:-right-2 lg:top-10"
            />

            <figure className="relative aspect-[4/4.4] overflow-hidden rounded-[32px] bg-forest shadow-[0_32px_80px_-36px_rgba(17,24,21,0.55)] ring-1 ring-ink/10 lg:aspect-[4/4.75] lg:rounded-[40px]">
              <Image
                src={media.hero.src}
                alt={media.hero.alt[language]}
                fill
                priority
                sizes="(min-width: 1440px) 620px, (min-width: 1024px) 44vw, 100vw"
                className="object-cover object-[50%_36%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0.1)_0%,rgba(17,24,21,0)_34%,rgba(17,24,21,0.42)_100%)]"
              />
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/65 px-3.5 py-2 text-[11px] font-bold uppercase leading-none tracking-[0.16em] text-cream backdrop-blur-md lg:left-6 lg:top-6 lg:text-xs">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                {dict.hero.badge}
              </div>
            </figure>

            <div className="relative z-10 mx-4 -mt-12 rounded-[24px] border border-ink/10 bg-cream/95 p-4 shadow-[0_20px_50px_-24px_rgba(17,24,21,0.45)] backdrop-blur-md sm:mx-8 lg:absolute lg:-left-10 lg:bottom-10 lg:mx-0 lg:mt-0 lg:w-[310px] lg:p-5 xl:-left-14 xl:w-[330px]">
              <div
                role="img"
                aria-label={dict.testimonials.ratingLabel}
                className="flex items-center gap-0.5 text-clay-deep"
              >
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="h-4 w-4 fill-current"
                  />
                ))}
              </div>
              <blockquote className="mt-2.5 text-[14px] font-medium leading-[1.55] text-ink lg:text-[15px]">
                {featuredReview.text}
              </blockquote>
              <div className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-forest">
                <span aria-hidden="true" className="h-px w-5 bg-clay-deep" />
                <span>{featuredReview.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
