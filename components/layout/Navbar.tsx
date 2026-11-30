"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { getLogoConfig } from "@/lib/logo";
import type { Domain } from "@/lib/logo";

/**
 * Ecosystem dropdown items are domain-aware.
 *
 * On hkbhotelgroup.com  — first link crosses to hkbinvestmentgroup.com (absolute).
 * On hkbinvestmentgroup.com — first link crosses to hkbhotelgroup.com (absolute).
 * Relative links (/ventures, /capital) work identically on both domains.
 *
 * `external: true` causes the link to render as a plain <a> tag so the
 * browser performs a full navigation instead of a client-side SPA transition,
 * which would fail silently for cross-origin URLs.
 *
 * Localhost testing: add ?domain=investment to the URL to simulate the
 * investment domain and verify the correct item set renders.
 */
type EcosystemItem = { label: string; href: string; external?: true };

const HOTEL_ECOSYSTEM: EcosystemItem[] = [
  { label: "HKB Investments", href: "https://hkbinvestmentgroup.com", external: true },
  { label: "HKB Ventures",    href: "/ventures" },
  { label: "HKB Capital",     href: "/capital"  },
];

const INVESTMENT_ECOSYSTEM: EcosystemItem[] = [
  { label: "HKB Hotel Group", href: "https://hkbhotelgroup.com", external: true },
  { label: "HKB Ventures",    href: "/ventures" },
  { label: "HKB Capital",     href: "/capital"  },
];

interface NavbarProps {
  domain: Domain;
}

export default function Navbar({ domain }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [investmentOpen, setInvestmentOpen] = useState(false);
  const [mobileInvestmentOpen, setMobileInvestmentOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Logo: path-based override (Level 1) takes priority over domain (Level 2).
  // Both pathname and domain are available at first render — no flicker.
  const logo = getLogoConfig(pathname ?? '/', domain);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled((prev) => {
        const next = window.scrollY > 20;
        return next === prev ? prev : next;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setMenuOpen(false);
    setInvestmentOpen(false);
    setMobileInvestmentOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setInvestmentOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const ecosystemActive =
    !!pathname &&
    (pathname.startsWith("/investment") ||
    pathname.startsWith("/capital") ||
    pathname.startsWith("/ventures"));

  const linkClass = (href: string) => {
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(href));
    return `relative font-sans font-normal text-[13px] uppercase tracking-[0.06em] no-underline transition-colors duration-300 pb-1 ${
      isActive
        ? "text-hkb-silver-light border-b border-[#3B75F2]"
        : "text-hkb-white/80 hover:text-hkb-silver-light"
    }`;
  };

  // Active ecosystem item set — driven by the server-resolved domain prop.
  // No useEffect needed: domain is known before the first render.
  const ecosystemItems = domain === 'investment' ? INVESTMENT_ECOSYSTEM : HOTEL_ECOSYSTEM;

  // LOCAL PREVIEW: navy links over the bright Hotel home-hero sky; white again once the dark scrolled bar appears.
  const onSky = domain === 'hotel' && pathname === '/' && !isScrolled && !menuOpen;

  return (
    <>
      {/* Main Nav */}
      <nav
        className={`${onSky ? "hkb-nav-sky " : ""}fixed top-0 left-0 right-0 z-100 flex justify-between items-center px-6 md:px-12 lg:px-12 xl:px-[120px] transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-hkb-black/85 backdrop-blur-md py-4 shadow-[0_1px_0_rgba(255,255,255,0.06)]"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        {/* Logo — resolves via hierarchy: path override → domain → default */}
        <span className="hkb-logo3d-stage shrink-0 block">
          <Link
            href="/"
            data-tilt="12"
            className={`hkb-logo3d block transition-[width,height] duration-500 ease-in-out ${
              isScrolled ? "h-[56px] w-[128px] md:h-[72px] md:w-[164px]" : "h-[64px] w-[146px] md:h-[96px] md:w-[219px]"
            }`}
            style={{ ["--logo-mask" as string]: `url("${logo.src}")` }}
            aria-label={`${logo.alt} — Home`}
          >
            <span className="relative block w-full h-full">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                priority
                loading="eager"
                sizes="219px"
                className="object-contain object-left"
              />
            </span>
          </Link>
        </span>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-10 list-none m-0 p-0">
          <li>
            <Link href="/about" className={linkClass("/about")}>
              About Us
            </Link>
          </li>
          <li>
            <Link href="/portfolio" className={linkClass("/portfolio")}>
              Portfolio
            </Link>
          </li>

          {/* Investment Dropdown — investment domain only */}
          {domain === 'investment' && (
            <li ref={dropdownRef} className="relative">
              <button
                onClick={() => setInvestmentOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={investmentOpen}
                aria-label="Ecosystem menu"
                className={`font-sans font-normal text-[13px] uppercase tracking-[0.06em] transition-colors duration-300 pb-1 inline-flex items-center gap-2 bg-transparent border-none cursor-pointer leading-none ${
                  ecosystemActive
                    ? "text-hkb-silver-light border-b border-[#3B75F2]"
                    : "text-hkb-white/80 hover:text-hkb-silver-light"
                }`}
              >
                Ecosystem
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  aria-hidden="true"
                  className={`block shrink-0 transition-transform duration-300 ${investmentOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Updated Dropdown Menu */}
              <div
                className={`absolute top-full right-1/2 translate-x-1/2 pt-6 w-55 transition-all duration-300 ${
                  investmentOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="bg-[rgba(5,5,5,0.99)] border border-white/10 py-2 shadow-2xl">
                  {ecosystemItems.map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-hkb-white/70 hover:text-hkb-silver-light hover:bg-white/5 transition-colors no-underline"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="block px-6 py-4 font-sans text-[12px] uppercase tracking-widest text-hkb-white/70 hover:text-hkb-silver-light hover:bg-white/5 transition-colors no-underline"
                      >
                        {item.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </li>
          )}

          <li>
            <Link href="/news" className={linkClass("/news")}>
              News
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-white/20 text-hkb-white hover:border-[#3B75F2] hover:text-hkb-silver-light transition-all duration-300 no-underline"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden flex flex-col justify-center gap-1.5 p-3 -mr-3 min-w-11 min-h-11 bg-transparent border-none cursor-pointer z-101"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span
            className={`w-6 h-px bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.75" : ""}`}
          />
          <span
            className={`w-6 h-px bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-px bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.75" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-99 bg-black flex flex-col justify-center px-10 transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="list-none p-0 flex flex-col gap-10">
          <li>
            <Link
              href="/about"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-silver-light transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/portfolio"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-silver-light transition-colors"
            >
              Portfolio
            </Link>
          </li>

          {/* Mobile Investment Accordion — investment domain only */}
          {domain === 'investment' && (
            <li>
              <button
                onClick={() => setMobileInvestmentOpen(!mobileInvestmentOpen)}
                aria-expanded={mobileInvestmentOpen}
                aria-label="Toggle Ecosystem links"
                className="w-full text-left font-display text-4xl text-hkb-white bg-transparent border-none p-0 flex items-center justify-between"
              >
                Ecosystem
                <span
                  className={`text-2xl transition-transform duration-300 ${mobileInvestmentOpen ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${mobileInvestmentOpen ? "max-h-60 mt-6" : "max-h-0"}`}
              >
                <ul className="list-none p-0 flex flex-col gap-5 pl-4">
                  {ecosystemItems.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          className="font-sans text-sm uppercase tracking-widest text-hkb-white/60 no-underline hover:text-hkb-silver-light transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="font-sans text-sm uppercase tracking-widest text-hkb-white/60 no-underline hover:text-hkb-silver-light transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )}

          <li>
            <Link
              href="/news"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-silver-light transition-colors"
            >
              News
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-silver-light transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
