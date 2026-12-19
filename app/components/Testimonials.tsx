"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Testimonials() {
  const { dict } = useLanguage();

  return (
    <section id="reviews" className="scroll-mt-6 bg-ink text-cream">
      <div className="section-x mx-auto max-w-[1440px] pb-[68px] pt-[100px] lg:pb-[26px] lg:pt-[110px]">
        <p className="font-sans text-[13px] font-bold leading-[1.4] tracking-[0.2em] text-clay lg:text-[15px]">
          {dict.testimonials.eyebrow}
        </p>
        <h2 className="type-review-title mt-2 max-w-[342px] text-balance font-display font-normal leading-[1.02] tracking-[-0.02em] text-[#F6F1E7] lg:mt-1 lg:max-w-none lg:leading-[1.05] lg:text-cream">
          {dict.testimonials.title}
        </h2>

        <div className="mt-[41px] h-px w-full bg-clay lg:hidden" aria-hidden="true" />

        <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-[104px] lg:grid-cols-3 lg:gap-6">
          {dict.testimonials.reviews.map((review) => (
            <figure
              key={review.id}
              className="flex min-h-[272px] flex-col rounded-[24px] bg-forest p-[26px] pb-8 lg:min-h-[384px] lg:rounded-[28px] lg:p-8 lg:pb-12"
            >
              <div
                role="img"
                aria-label={dict.testimonials.ratingLabel}
                className="font-sans text-base leading-[1.4] tracking-[0.1em] text-clay lg:text-[20px] lg:tracking-[0.15em]"
              >
                <span aria-hidden="true">★★★★★</span>
              </div>

              <blockquote className="type-review-quote mt-3.5 font-display font-normal leading-[1.5] text-[#F6F1E7] lg:mt-6 lg:text-cream">
                {review.text}
              </blockquote>

              <figcaption className="mt-auto pt-6 lg:pt-8">
                <div className="h-px w-full bg-clay lg:w-20" aria-hidden="true" />
                <div className="type-review-author mt-[19px] font-sans font-bold uppercase leading-[1.4] tracking-[0.14em] text-sage lg:mt-[17px] lg:tracking-[0.16em]">
                  {review.name}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
