"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { servicePages } from "../data/servicePages";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Reveal from "./Reveal";

export default function ServicesHubView() {
  const { language, dict } = useLanguage();
  const isIndonesian = language === "id";

  return (
    <>
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen scroll-mt-[72px] bg-paper outline-none lg:scroll-mt-[88px]"
      >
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

          <div className="section-x relative mx-auto max-w-[1440px] pb-12 pt-6 lg:pb-16 lg:pt-8">
            <nav
              aria-label="Breadcrumb"
              className="hero-enter flex flex-wrap items-center gap-x-2 text-sm font-medium text-[#3F4B45]"
            >
              <a
                href="/"
                className="inline-flex min-h-11 items-center rounded-full transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {isIndonesian ? "Beranda" : "Home"}
              </a>
              <span aria-hidden="true" className="text-ink/30">
                /
              </span>
              <span aria-current="page" className="inline-flex min-h-11 items-center text-ink">
                {isIndonesian ? "Layanan" : "Services"}
              </span>
            </nav>

            <div className="mt-6 max-w-[860px] lg:mt-8">
              <div
                className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-forest/25 bg-cream/70 px-4 py-2.5 text-[12px] font-bold uppercase leading-none tracking-[0.16em] text-forest shadow-[0_1px_0_rgba(17,24,21,0.03)] lg:text-[13px]"
                style={{ animationDelay: "40ms" }}
              >
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-clay" />
                <span>{dict.services.eyebrow}</span>
              </div>

              <h1
                className="hero-enter type-page-title mt-6 max-w-[820px] text-balance font-display font-black leading-[1.05] tracking-[-0.035em] text-ink lg:mt-7 lg:leading-[1.02]"
                style={{ animationDelay: "90ms" }}
              >
                {isIndonesian
                  ? "Layanan Sewa Tenda & Dekorasi Elegan di Seririt, Buleleng & Bali"
                  : "Elegant Tent Rental & Decoration Services in Seririt, Buleleng & Bali"}
              </h1>

              <p
                className="hero-enter mt-6 max-w-[580px] text-pretty text-[17px] leading-[1.55] text-[#3F4B45] lg:mt-7 lg:text-[19px]"
                style={{ animationDelay: "170ms" }}
              >
                {isIndonesian
                  ? "Dari tenda VIP hingga dekorasi pernikahan dan perlengkapan acara, pilih layanan yang sesuai dengan kebutuhan acara Anda. Purusa Utama melayani sewa tenda di Seririt, Buleleng, dan berbagai wilayah Bali sejak tahun 2000."
                  : "From VIP tents to wedding decoration and complete event equipment, choose the service that fits your celebration. Purusa Utama has provided tent rentals in Seririt, Buleleng, and locations across Bali since 2000."}
              </p>

              <div
                className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "250ms" }}
              >
                <a
                  href="#services-list"
                  className="btn btn-primary group h-14 px-7 text-[17px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {isIndonesian ? "Lihat layanan" : "View services"}
                  <ArrowDown
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
                <a
                  href="#contact"
                  className="btn btn-outline group h-14 px-7 text-[17px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {dict.nav.contact}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="services-list"
          aria-labelledby="services-list-heading"
          className="scroll-mt-[72px] bg-paper text-ink lg:scroll-mt-[88px]"
        >
          <div className="section-x mx-auto max-w-[1440px] pb-20 lg:pb-28">
            <div aria-hidden="true" className="h-px w-full bg-ink/10" />

            <Reveal>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-5 lg:mt-14">
                <div>
                  <p className="eyebrow eyebrow-light lg:text-[13px]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                    {isIndonesian ? "PILIH KEBUTUHAN ANDA" : "CHOOSE YOUR NEEDS"}
                  </p>
                  <h2
                    id="services-list-heading"
                    className="type-section-title mt-5 max-w-[700px] text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink"
                  >
                    {isIndonesian ? "Layanan Kami" : "Our Services"}
                  </h2>
                </div>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#3F4B45]">
                  <li className="inline-flex items-center gap-2">
                    <Check aria-hidden="true" strokeWidth={2} className="h-4 w-4 text-clay-deep" />
                    {isIndonesian ? "Sejak tahun 2000" : "Since 2000"}
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check aria-hidden="true" strokeWidth={2} className="h-4 w-4 text-clay-deep" />
                    {isIndonesian ? "Satu koordinasi" : "One coordination"}
                  </li>
                </ul>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
              {servicePages.map((page, index) => (
                <Reveal key={page.slug} delay={(index % 3) * 70} className="h-full">
                  <a
                    href={`/layanan/${page.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-cream transition-colors duration-200 hover:border-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:rounded-[32px]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-sage">
                      <Image
                        src={page.image.src}
                        alt={page.image.alt[language]}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                        className="media-zoom object-cover"
                        style={{ objectPosition: page.image.position ?? "50% 50%" }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-4 inline-flex h-8 min-w-11 items-center justify-center rounded-full bg-cream/95 px-3 text-[13px] font-bold leading-none text-ink"
                      >
                        {String(page.order).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 lg:p-6">
                      <h3 className="font-display text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[25px]">
                        {page.navLabel[language]}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.55] text-[#3F4B45]">
                        {page.cardSummary[language]}
                      </p>
                      <span className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-sm font-bold leading-none text-clay-deep transition-colors duration-150 group-hover:text-ink">
                        {isIndonesian ? "Lihat detail" : "View details"}
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                        />
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
