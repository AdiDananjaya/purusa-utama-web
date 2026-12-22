"use client";

import { Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Testimonials() {
  const { dict } = useLanguage();

  return (
    <section
      id="reviews"
      className="relative z-10 -mt-8 scroll-mt-[72px] rounded-t-[32px] bg-paper text-ink lg:-mt-10 lg:scroll-mt-[88px] lg:rounded-t-[48px]"
    >
      <div className="section-x mx-auto max-w-[1440px] pb-20 pt-16 lg:pb-28 lg:pt-24">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow eyebrow-light lg:text-[13px]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay-deep" />
                {dict.testimonials.eyebrow}
              </p>
              <h2 className="type-review-title mt-5 max-w-[620px] text-balance font-display font-black leading-[1.05] tracking-[-0.03em] text-ink">
                {dict.testimonials.title}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="hidden shrink-0 pb-1 font-display text-[44px] font-black leading-none tracking-[-0.04em] text-clay-deep lg:block"
            >
              03
            </span>
          </div>
        </Reveal>

        <div aria-hidden="true" className="mt-8 h-px w-full bg-ink/10 lg:mt-10" />

        <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5 xl:gap-6">
          {dict.testimonials.reviews.map((review, index) => (
            <Reveal key={review.id} delay={index * 80} className="h-full">
              <figure className="relative flex h-full min-h-[270px] flex-col rounded-[28px] border border-ink/10 bg-cream p-6 shadow-[0_1px_0_rgba(17,24,21,0.03)] lg:min-h-[330px] lg:rounded-[32px] lg:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-3 select-none font-display text-[88px] font-black leading-none text-clay-deep/15 lg:text-[104px]"
                >
                  “
                </span>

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

                <blockquote className="type-review-quote mt-5 text-pretty font-display font-medium leading-[1.55] text-ink">
                  {review.text}
                </blockquote>

                <figcaption className="mt-auto flex items-center gap-3 pt-7">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-display text-sm font-bold tracking-[0.04em] text-cream"
                  >
                    {getInitials(review.name)}
                  </span>
                  <span className="type-review-author font-sans font-bold uppercase leading-[1.4] tracking-[0.12em] text-forest">
                    {review.name}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
