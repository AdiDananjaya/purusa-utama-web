"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import { media } from "../data/media";

export default function Footer() {
  const { language, dict } = useLanguage();

  return (
    <>
      <div className="mx-auto max-w-[1440px]">
        <div className="relative h-[150px] w-full overflow-hidden border-y-2 border-clay lg:h-[200px] lg:border-y">
          <Image
            src={media.footerBand.mobile.src}
            alt={media.footerBand.mobile.alt[language]}
            fill
            sizes="(max-width: 1023px) 100vw, 0vw"
            className="object-cover lg:hidden"
          />
          <Image
            src={media.footerBand.desktop.src}
            alt={media.footerBand.desktop.alt[language]}
            fill
            sizes="(min-width: 1024px) 100vw, 0vw"
            className="hidden object-cover object-[50%_45%] lg:block"
          />
          <div className="absolute inset-0 bg-[#5A2A1A]/60 lg:bg-[#3A1A10]/[0.62]" aria-hidden="true" />
        </div>
      </div>

      <footer id="contact" className="scroll-mt-6 bg-ink text-cream">
        <div className="section-x mx-auto max-w-[1440px] pb-[92px] pt-10 lg:pb-7 lg:pt-12">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <div>
              <h2 className="type-footer-brand font-display font-normal leading-[1.05] tracking-normal text-[#F6F1E7] lg:tracking-[-0.02em] lg:text-cream">
                PURUSA UTAMA
              </h2>
              <p className="type-footer-copy mt-[15px] max-w-[320px] font-sans font-normal leading-[1.5] text-sage lg:mt-5 lg:max-w-[720px] lg:leading-[1.4]">
                {dict.footer.address}
              </p>
            </div>

            <div className="mt-[59px] flex flex-col gap-3 lg:mt-6 lg:flex-row lg:gap-4">
              <a
                href="http://wa.me/+6289505880643"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-cta-primary type-footer-cta inline-flex h-14 items-center justify-center rounded-[28px] bg-clay px-6 font-sans font-bold leading-[1.4] tracking-[0.01em] text-white transition-colors hover:bg-[#e17b56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-[60px] lg:rounded-[30px] lg:text-ink"
              >
                {dict.footer.cta}
              </a>
              <a
                href="https://pos.purusautama.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-cta-secondary type-footer-cta inline-flex h-14 items-center justify-center rounded-[28px] bg-cream px-6 font-sans font-bold leading-[1.4] tracking-[0.01em] text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink lg:h-[60px] lg:rounded-[30px]"
              >
                {dict.footer.cta2}
              </a>
            </div>
          </div>

          <div className="mt-9 border-t border-[#3A5A4E] pt-[19px] lg:mt-[30px] lg:border-[#35574B] lg:pt-4">
            <p className="font-sans text-[13px] font-normal leading-[1.4] text-[#8FA095] lg:text-sm lg:text-[#9AA89F]">
              {dict.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
