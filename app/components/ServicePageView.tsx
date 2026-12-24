"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { bookingUrl, whatsappUrl } from "../data/business";
import {
  getRelatedServicePages,
  type Localized,
  type ServicePageData,
} from "../data/servicePages";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Reveal from "./Reveal";

export default function ServicePageView({ page }: { page: ServicePageData }) {
  const { language, dict } = useLanguage();
  const text = (value: Localized) => value[language];
  const related = getRelatedServicePages(page);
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

          <div className="section-x relative mx-auto max-w-[1440px] pb-14 pt-6 lg:pb-20 lg:pt-8">
            <nav
              aria-label={isIndonesian ? "Breadcrumb" : "Breadcrumb"}
              className="hero-enter flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-[#3F4B45]"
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
              <a
                href="/layanan"
                className="inline-flex min-h-11 items-center rounded-full transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {isIndonesian ? "Layanan" : "Services"}
              </a>
              <span aria-hidden="true" className="text-ink/30">
                /
              </span>
              <span aria-current="page" className="inline-flex min-h-11 items-center text-ink">
                {page.navLabel[language]}
              </span>
            </nav>

            <div className="mt-5 grid items-center gap-12 lg:mt-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20">
              <div className="relative z-10">
                <div
                  className="hero-enter inline-flex items-center gap-2.5 rounded-full border border-forest/25 bg-cream/70 px-4 py-2.5 text-[12px] font-bold uppercase leading-none tracking-[0.16em] text-forest shadow-[0_1px_0_rgba(17,24,21,0.03)] lg:text-[13px]"
                  style={{ animationDelay: "40ms" }}
                >
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-clay" />
                  <span>{text(page.eyebrow)}</span>
                </div>

                <h1
                  className="hero-enter type-page-title mt-6 max-w-[680px] text-balance font-display font-black leading-[1.05] tracking-[-0.035em] text-ink lg:mt-7 lg:leading-[1.02]"
                  style={{ animationDelay: "90ms" }}
                >
                  {text(page.h1)}
                </h1>

                <p
                  className="hero-enter type-hero-subtitle mt-6 max-w-[540px] text-pretty leading-[1.55] text-[#3F4B45] lg:mt-7"
                  style={{ animationDelay: "170ms" }}
                >
                  {text(page.lead)}
                </p>

                <div
                  className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row lg:mt-9"
                  style={{ animationDelay: "250ms" }}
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
                    href={bookingUrl}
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
                  style={{ animationDelay: "330ms" }}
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
                  <span>{isIndonesian ? "Melayani Seririt, Buleleng & Bali" : "Serving Seririt, Buleleng & Bali"}</span>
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
                <figure className="relative aspect-[4/4.4] overflow-hidden rounded-[32px] bg-forest shadow-[0_32px_80px_-36px_rgba(17,24,21,0.55)] ring-1 ring-ink/10 lg:aspect-[4/4.5] lg:rounded-[40px]">
                  <Image
                    src={page.image.src}
                    alt={page.image.alt[language]}
                    fill
                    priority
                    sizes="(min-width: 1440px) 620px, (min-width: 1024px) 44vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: page.image.position ?? "50% 50%" }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0.12)_0%,rgba(17,24,21,0)_36%,rgba(17,24,21,0.46)_100%)]"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/65 px-3.5 py-2 text-[11px] font-bold uppercase leading-none tracking-[0.16em] text-cream backdrop-blur-md lg:left-6 lg:top-6 lg:text-xs">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {text(page.eyebrow)}
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-paper text-ink">
          <div className="section-x mx-auto max-w-[1440px] pb-16 pt-4 lg:pb-24 lg:pt-8">
            <div aria-hidden="true" className="h-px w-full bg-ink/10" />

            <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
              <Reveal>
                <div>
                  <p className="eyebrow eyebrow-light lg:text-[13px]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                    {text(page.navLabel)}
                  </p>
                  <h2 className="type-section-title mt-5 max-w-[720px] text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink">
                    {text(page.introTitle)}
                  </h2>
                  <div className="mt-6 max-w-[620px] space-y-4 text-base leading-[1.65] text-[#3F4B45] lg:mt-7 lg:text-[17px]">
                    {page.intro.map((paragraph, index) => (
                      <p key={index}>{text(paragraph)}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <aside
                  aria-labelledby="service-glance-title"
                  className="rounded-[32px] bg-forest p-6 text-cream lg:rounded-[36px] lg:p-8 xl:p-10"
                >
                  <p className="eyebrow eyebrow-dark lg:text-[13px]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {isIndonesian ? "SEKILAS" : "AT A GLANCE"}
                  </p>
                  <h2
                    id="service-glance-title"
                    className="mt-5 font-display text-[28px] font-black leading-[1.1] tracking-[-0.02em] text-cream lg:text-[34px]"
                  >
                    {text(page.navLabel)}
                  </h2>
                  <ul className="mt-6 space-y-3">
                    {page.highlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[15px] leading-[1.5] text-[#EDE8DC] lg:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-clay text-ink"
                        >
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span>{text(highlight)}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary group mt-7 h-12 w-full px-5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                  >
                    <MessageCircle aria-hidden="true" strokeWidth={1.75} className="h-[18px] w-[18px]" />
                    {dict.footer.cta}
                    <span className="sr-only"> ({dict.a11y.newTab})</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </a>
                </aside>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
              {page.sections.map((section, index) => {
                const spansFullRow =
                  page.sections.length % 2 === 1 && index === page.sections.length - 1;

                return (
                  <Reveal
                    key={index}
                    delay={(index % 2) * 80}
                    className={spansFullRow ? "md:col-span-2" : undefined}
                  >
                    <article className="flex h-full flex-col rounded-[28px] border border-ink/10 bg-cream p-6 lg:rounded-[32px] lg:p-8">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-fit min-w-11 items-center justify-center rounded-full bg-clay px-3 text-[13px] font-bold leading-none text-ink"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-5 max-w-[620px] text-balance font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[28px]">
                        {text(section.title)}
                      </h3>
                      <p className="mt-3 max-w-[700px] text-[15px] leading-[1.65] text-[#3F4B45] lg:text-base">
                        {text(section.body)}
                      </p>
                      {section.bullets && (
                        <ul
                          className={`mt-5 grid gap-2.5 border-t border-ink/10 pt-5 ${
                            spansFullRow ? "sm:grid-cols-2" : ""
                          }`}
                        >
                          {section.bullets.map((bullet, bulletIndex) => (
                            <li
                              key={bulletIndex}
                              className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-ink"
                            >
                              <Check
                                aria-hidden="true"
                                strokeWidth={2}
                                className="mt-0.5 h-4 w-4 shrink-0 text-clay-deep"
                              />
                              <span>{text(bullet)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="bg-paper text-ink">
          <div className="section-x mx-auto max-w-[1440px] pb-16 lg:pb-24">
            <div aria-hidden="true" className="h-px w-full bg-ink/10" />
            <Reveal>
              <div className="mt-10 flex items-end justify-between gap-6 lg:mt-14">
                <div>
                  <p className="eyebrow eyebrow-light lg:text-[13px]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                    FAQ
                  </p>
                  <h2
                    id="faq-heading"
                    className="type-review-title mt-5 max-w-[640px] text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink"
                  >
                    {isIndonesian
                      ? "Pertanyaan yang Sering Diajukan"
                      : "Frequently Asked Questions"}
                  </h2>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden shrink-0 pb-1 font-display text-[44px] font-black leading-none tracking-[-0.04em] text-clay-deep lg:block"
                >
                  ?
                </span>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-3 lg:mt-10 lg:max-w-[960px]">
              {page.faqs.map((faq, index) => (
                <Reveal key={index} delay={index * 50}>
                  <details className="group rounded-[24px] border border-ink/10 bg-cream transition-colors duration-200 open:border-ink/20">
                    <summary className="faq-summary flex min-h-[60px] cursor-pointer items-center justify-between gap-4 rounded-[24px] px-5 py-4 text-left text-[16px] font-bold leading-[1.4] text-ink transition-colors duration-150 hover:text-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:px-7 lg:py-5 lg:text-[18px]">
                      <span>{text(faq.question)}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                      >
                        <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </summary>
                    <div className="px-5 pb-5 text-[15px] leading-[1.65] text-[#3F4B45] lg:px-7 lg:pb-7 lg:text-base">
                      {text(faq.answer)}
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="related-heading" className="bg-paper text-ink">
          <div className="section-x mx-auto max-w-[1440px] pb-20 lg:pb-28">
            <div aria-hidden="true" className="h-px w-full bg-ink/10" />
            <Reveal>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-5 lg:mt-14">
                <div>
                  <p className="eyebrow eyebrow-light lg:text-[13px]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                    {isIndonesian ? "LAYANAN LAINNYA" : "MORE SERVICES"}
                  </p>
                  <h2
                    id="related-heading"
                    className="type-section-title mt-5 max-w-[640px] text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink"
                  >
                    {isIndonesian ? "Layanan Lainnya" : "Explore Other Services"}
                  </h2>
                </div>
                <a
                  href="/layanan"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-cream px-5 text-sm font-bold leading-none text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {dict.footer.allServices}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-10 lg:gap-5">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 80} className="h-full">
                  <a
                    href={`/layanan/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-cream transition-colors duration-200 hover:border-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:rounded-[32px]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-sage">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt[language]}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                        className="media-zoom object-cover"
                        style={{ objectPosition: item.image.position ?? "50% 50%" }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 lg:p-6">
                      <h3 className="font-display text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[24px]">
                        {item.navLabel[language]}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.55] text-[#3F4B45]">
                        {text(item.cardSummary)}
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
