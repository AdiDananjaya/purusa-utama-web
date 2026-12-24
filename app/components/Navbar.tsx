"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { language, toggleLanguage, dict } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);

  const links = [
    { href: isHome ? "#services" : "/#services", label: dict.nav.services },
    { href: isHome ? "#gallery" : "/#gallery", label: dict.nav.gallery },
    { href: isHome ? "#reviews" : "/#reviews", label: dict.nav.reviews },
  ];
  const homeHref = isHome ? "#top" : "/";
  const contactHref = "#contact";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutsidePointer = (event: PointerEvent) => {
      if (!headerBarRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleOutsideFocus = (event: FocusEvent) => {
      if (!headerBarRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("focusin", handleOutsideFocus);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("focusin", handleOutsideFocus);
    };
  }, [mobileMenuOpen]);

  const languageLabel = language === "id" ? "ID" : "EN";
  const languageAria =
    language === "id" ? "Ganti bahasa ke Inggris" : "Switch language to Indonesian";
  const menuLabel = mobileMenuOpen
    ? language === "id"
      ? "Tutup menu"
      : "Close menu"
    : language === "id"
      ? "Buka menu"
      : "Open menu";

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50">
        <a href="#main-content" className="skip-link">
          {dict.nav.skip}
        </a>

        <div
          ref={headerBarRef}
          className={`relative border-b backdrop-blur-xl transition-colors duration-200 ${
            scrolled
              ? "border-ink/10 bg-paper/[0.92] shadow-[0_8px_30px_-24px_rgba(17,24,21,0.45)]"
              : "border-transparent bg-paper/85"
          }`}
        >
          <div className="section-x mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 lg:h-[88px]">
            <a
              href={homeHref}
              translate="no"
              aria-label={dict.nav.home}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-paper lg:gap-3"
            >
              <Image
                src="/images/logo-bulat.png"
                alt=""
                width={512}
                height={512}
                priority
                className="h-10 w-10 shrink-0 rounded-full object-contain transition-transform duration-200 group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 sm:h-11 sm:w-11"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-black uppercase tracking-[0.08em] text-ink sm:text-[17px] lg:text-[19px]">
                  Purusa Utama
                </span>
                <span className="mt-1 hidden text-[9.5px] font-medium uppercase tracking-[0.2em] text-ink/60 sm:block lg:text-[10px]">
                  {language === "id" ? "Bali · Sejak 2000" : "Bali · Since 2000"}
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-6 lg:flex xl:gap-10">
              <nav aria-label={language === "id" ? "Navigasi utama" : "Main navigation"}>
                <ul className="flex items-center gap-0.5 xl:gap-1">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="group relative inline-flex h-11 items-center rounded-full px-3.5 text-[15px] font-medium leading-none text-ink/75 transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper xl:px-4"
                      >
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-2 h-[2px] origin-left scale-x-0 rounded-full bg-clay-deep transition-transform duration-200 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none xl:inset-x-4"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleLanguage}
                  aria-label={languageAria}
                  className="inline-flex h-11 min-w-[60px] items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-cream/70 px-4 text-sm font-bold leading-none text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  <span translate="no">{languageLabel}</span>
                </button>
                <a
                  href={contactHref}
                  className="btn btn-primary group h-11 px-5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {dict.nav.contact}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={languageAria}
                className="inline-flex h-11 min-w-[56px] items-center justify-center rounded-full border border-ink/15 bg-cream/70 px-3.5 text-sm font-bold leading-none text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <span translate="no">{languageLabel}</span>
              </button>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label={menuLabel}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-cream/70 text-ink transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <span
                  className="relative flex h-4 w-5 flex-col justify-between"
                  aria-hidden="true"
                >
                  <span
                    className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                      mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-5 rounded-full bg-current transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                      mobileMenuOpen ? "opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${
                      mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                id="mobile-menu"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: -8,
                  scale: 0.99,
                  transition: { duration: 0.15, ease: "easeOut" },
                }}
                transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
                className="absolute inset-x-3 top-full z-50 mt-2 origin-top-right rounded-[28px] border border-ink/10 bg-cream p-4 shadow-[0_24px_80px_-24px_rgba(17,24,21,0.35)] lg:hidden"
              >
                <nav aria-label={language === "id" ? "Navigasi seluler" : "Mobile navigation"}>
                  <ul className="flex flex-col">
                    {links.map((link) => (
                      <li key={link.href} className="border-b border-ink/10 last:border-b-0">
                        <a
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex min-h-12 items-center justify-between rounded-xl px-2 py-3 text-[17px] font-medium leading-none text-ink transition-colors duration-150 hover:text-clay-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink/40" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <a
                  href={contactHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-primary group mt-4 h-14 w-full px-6 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                >
                  {dict.nav.contact}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </MotionConfig>
  );
}
