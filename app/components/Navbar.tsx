"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { language, toggleLanguage, dict } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { href: "#services", label: dict.nav.services },
    { href: "#gallery", label: dict.nav.gallery },
    { href: "#reviews", label: dict.nav.reviews },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [mobileMenuOpen]);

  const languageLabel = language === "id" ? "ID" : "EN";
  const languageAria =
    language === "id" ? "Ganti bahasa ke Inggris" : "Switch language to Indonesian";

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-cream focus:px-5 focus:text-sm focus:font-bold focus:text-ink"
      >
        {dict.nav.skip}
      </a>

      <div className="flex items-center justify-between pl-6 pr-4 pt-5 lg:px-16 lg:pt-[30px]">
        <a
          href="#top"
          className="relative font-sans text-[16px] font-bold leading-none tracking-[0.18em] text-[#F6F1E7] transition-colors hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-ink lg:-top-[5px] lg:text-[22px] lg:text-cream"
        >
          PURUSA UTAMA
        </a>

        <div className="hidden items-center lg:flex lg:gap-6 xl:gap-[76px]">
          <nav
            aria-label={language === "id" ? "Navigasi utama" : "Main navigation"}
            className="flex items-center lg:gap-5 xl:gap-[10px]"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex h-11 items-center font-sans text-[17px] font-medium leading-[1.4] text-cream transition-colors hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-ink xl:w-[100px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 xl:gap-5">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={languageAria}
              className="inline-flex h-11 w-16 items-center justify-center rounded-[22px] bg-ink/[0.55] font-sans text-[15px] font-bold leading-[1.4] text-cream backdrop-blur-sm transition-colors hover:bg-ink/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {languageLabel}
            </button>
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-clay px-6 font-sans text-base font-bold leading-[1.4] tracking-[0.02em] text-ink transition-colors hover:bg-[#e17b56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink xl:h-[52px] xl:w-[164px] xl:px-0"
            >
              {dict.nav.contact}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageAria}
            className="inline-flex h-8 w-12 items-center justify-center rounded-[16px] bg-[#3A423E] font-sans text-[13px] font-bold leading-[1.4] text-[#F6F1E7] transition-colors hover:bg-[#48524d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {languageLabel}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={
              mobileMenuOpen
                ? language === "id"
                  ? "Tutup menu"
                  : "Close menu"
                : language === "id"
                  ? "Buka menu"
                  : "Open menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-[16px] bg-[#3A423E] text-[#F6F1E7] transition-colors hover:bg-[#48524d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <span className="relative flex h-4 w-5 flex-col justify-between" aria-hidden="true">
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-opacity duration-200 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-200 ${
                  mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="menu-rise absolute inset-x-3 top-[64px] rounded-[24px] border border-sage/15 bg-ink/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-md lg:hidden"
        >
          <nav aria-label={language === "id" ? "Navigasi seluler" : "Mobile navigation"}>
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href} className="border-b border-sage/15 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 font-sans text-base font-medium text-cream transition-colors hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-clay font-sans text-base font-bold text-white transition-colors hover:bg-[#e17b56] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {dict.nav.contact}
          </a>
        </div>
      )}
    </header>
  );
}
