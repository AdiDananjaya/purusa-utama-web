"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import Navbar from "./Navbar";
import { media } from "../data/media";

export default function Hero() {
  const { language, dict } = useLanguage();

  return (
    <section id="top" className="bg-ink">
      <div className="mx-auto max-w-[1440px] px-3 pb-2 pt-3 lg:px-8 lg:pb-[72px] lg:pt-8">
        <div className="relative isolate min-h-[1090px] overflow-hidden rounded-[30px] bg-ink lg:min-h-[1136px] lg:rounded-[36px]">
          <Image
            src={media.hero.src}
            alt={media.hero.alt[language]}
            fill
            priority
            sizes="(min-width: 1440px) 1376px, 100vw"
            className="object-cover object-[50%_38%]"
          />

          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0.72)_0%,rgba(17,24,21,0.08)_30%,rgba(17,24,21,0.22)_52%,rgba(17,24,21,0.92)_100%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(17,24,21,0.86)_0%,rgba(17,24,21,0.46)_46%,rgba(17,24,21,0.08)_100%)] lg:block"
            aria-hidden="true"
          />

          <Navbar />

          <div className="absolute inset-x-0 bottom-12 px-6 lg:bottom-[104px] lg:px-16">
            <div
              className="hero-rise inline-flex items-center gap-3 rounded-full bg-[#26302C] px-3.5 py-[9px] lg:w-[262px] lg:justify-start lg:bg-ink/60 lg:px-5 lg:py-[11px] lg:backdrop-blur-sm"
              style={{ animationDelay: "0.05s" }}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-clay" aria-hidden="true" />
              <span className="font-sans text-xs font-bold leading-[1.4] tracking-[0.14em] text-[#F6F1E7] lg:text-sm lg:tracking-[0.08em] lg:text-cream">
                {dict.hero.badge}
              </span>
            </div>

            <h1
              className="hero-rise type-hero-title mt-5 max-w-[318px] text-balance font-display font-normal leading-[1.08] tracking-[-0.02em] text-[#F6F1E7] lg:mt-[30px] lg:max-w-[1160px] lg:leading-none lg:text-cream"
              style={{ animationDelay: "0.12s" }}
            >
              {dict.hero.headline}
            </h1>

            <p
              className="hero-rise type-hero-subtitle mt-[72px] max-w-[296px] font-sans font-normal leading-[1.5] text-[#E6E1D5] lg:mt-[36px] lg:max-w-[620px] lg:leading-[1.45] lg:text-[#EDE8DC]"
              style={{ animationDelay: "0.24s" }}
            >
              {dict.hero.subheadline}
            </p>

            <div
              className="hero-rise mt-9 flex flex-col items-center gap-3 lg:mt-[58px] lg:flex-row lg:items-start lg:gap-5"
              style={{ animationDelay: "0.36s" }}
            >
              <a
                href="#contact"
                className="inline-flex h-14 w-full max-w-[310px] items-center justify-center rounded-[28px] bg-clay px-6 font-sans text-base font-bold leading-[1.4] tracking-[0.01em] text-white transition-colors hover:bg-[#e17b56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-16 lg:w-[230px] lg:max-w-none lg:rounded-[32px] lg:text-lg lg:text-ink"
              >
                {dict.hero.cta}
              </a>
              <a
                href="https://pos.purusautama.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 w-full max-w-[310px] items-center justify-center rounded-[28px] bg-cream px-6 font-sans text-base font-bold leading-[1.4] tracking-[0.01em] text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-16 lg:w-[230px] lg:max-w-none lg:rounded-[32px] lg:text-lg"
              >
                {dict.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
