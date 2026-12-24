"use client";

import Image from "next/image";
import { ArrowUp, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";
import { servicePages } from "../data/servicePages";
import Reveal from "./Reveal";

export default function Footer() {
  const { language, dict } = useLanguage();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-[72px] overflow-hidden bg-ink text-cream lg:scroll-mt-[88px]"
    >
      <div className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-4 lg:px-8 lg:pt-6">
        <div className="relative h-[190px] overflow-hidden rounded-[28px] bg-forest sm:h-[240px] lg:h-[320px] lg:rounded-[40px]">
          <Image
            src={media.footerBand.src}
            alt={media.footerBand.alt[language]}
            fill
            sizes="100vw"
            className="object-cover object-[50%_48%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0.04)_0%,rgba(17,24,21,0.58)_100%)]"
          />
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2.5 text-xs font-bold uppercase leading-none tracking-[0.14em] text-ink backdrop-blur-sm lg:bottom-6 lg:left-6">
            <MapPin aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 text-clay-deep" />
            {dict.hero.location}
          </div>
        </div>
      </div>

      <div className="section-x mx-auto max-w-[1440px] pb-10 pt-10 lg:pb-8 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
          <Reveal>
            <div>
              <div className="flex items-start gap-3 lg:gap-5">
                <Image
                  src="/images/logo-bulat.png"
                  alt=""
                  width={512}
                  height={512}
                  sizes="(min-width: 1024px) 80px, 48px"
                  className="mt-1 h-12 w-12 shrink-0 rounded-full object-contain lg:mt-2 lg:h-20 lg:w-20"
                />
                <h2
                  translate="no"
                  className="type-footer-brand font-display font-black uppercase leading-[0.92] tracking-[-0.04em] text-cream"
                >
                  Purusa{" "}
                  <br />
                  Utama
                </h2>
              </div>
              <p className="type-footer-copy mt-5 flex max-w-[440px] items-start gap-2.5 text-pretty leading-[1.55] text-sage/90 lg:mt-6">
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="mt-1 h-4 w-4 shrink-0 text-clay"
                />
                <span>{dict.footer.address}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href="http://wa.me/+6289505880643"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary group h-14 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-[60px] lg:px-7"
              >
                <MessageCircle aria-hidden="true" strokeWidth={1.75} className="h-[18px] w-[18px]" />
                <span className="type-footer-cta">{dict.footer.cta}</span>
                <span className="sr-only"> ({dict.a11y.newTab})</span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </a>
              <a
                href="https://sewa.purusautama.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light group h-14 px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-[60px] lg:px-7"
              >
                <span className="type-footer-cta">{dict.footer.cta2}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                />
                <span className="sr-only"> ({dict.a11y.newTab})</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-8 lg:mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase leading-none tracking-[0.16em] text-sage/75">
              {dict.footer.servicesLabel}
            </p>
            <a
              href="/layanan"
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-full text-sm font-bold leading-none text-cream transition-colors duration-150 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {dict.footer.allServices}
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </a>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <a
                  href={`/layanan/${page.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-cream/20 px-4 text-sm font-medium leading-none text-cream transition-colors duration-150 hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  {page.navLabel[language]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-cream/10 pt-5 text-sm leading-none text-sage/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="hidden sm:inline">Bali, Indonesia</span>
            <a
              href="#top"
              className="group inline-flex min-h-11 items-center gap-1.5 font-bold text-cream transition-colors duration-150 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {dict.footer.backToTop}
              <ArrowUp
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
