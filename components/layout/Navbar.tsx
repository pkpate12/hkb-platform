"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const ECOSYSTEM_ITEMS = [
  { label: "HKB Investment", href: "/ecosystem/investment" },
  { label: "HKB Ventures", href: "/ecosystem/ventures" },
  { label: "HKB Capital", href: "/ecosystem/capital" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [mobileEcosystemOpen, setMobileEcosystemOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close everything on route change
  useEffect(() => {
    setMenuOpen(false);
    setEcosystemOpen(false);
    setMobileEcosystemOpen(false);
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
        setEcosystemOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const ecosystemActive =
    pathname.startsWith("/ecosystem") ||
    pathname.startsWith("/capital") ||
    pathname.startsWith("/ventures");

  const linkClass = (href: string) => {
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(href));
    return `relative font-sans font-normal text-[13px] uppercase tracking-[0.06em] no-underline transition-colors duration-300 pb-1 ${
      isActive
        ? "text-hkb-gold border-b border-hkb-gold"
        : "text-white/80 hover:text-hkb-gold"
    }`;
  };

  return (
    <>
      {/* Main Nav: Standardized with scrim gradient for high-end legibility */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 md:px-12 lg:px-[120px] py-5 lg:py-8 bg-gradient-to-b from-black/70 via-black/20 to-transparent border-b border-white/10">
        {/* Logo */}
        <Link
          href="/"
          className="font-display font-bold text-[20px] lg:text-[22px] text-white uppercase tracking-[0.04em] no-underline shrink-0 drop-shadow-md"
        >
          HKB<span className="text-hkb-gold">.</span> Hotel Group
        </Link>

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

          {/* Ecosystem Dropdown — Anchored to Right for better alignment */}
          <li ref={dropdownRef} className="relative">
            <button
              onClick={() => setEcosystemOpen((o) => !o)}
              className={`font-sans font-normal text-[13px] uppercase tracking-[0.06em] transition-colors duration-300 pb-1 flex items-center gap-2 bg-transparent border-none cursor-pointer p-0 ${
                ecosystemActive
                  ? "text-hkb-gold border-b border-hkb-gold"
                  : "text-white/80 hover:text-hkb-gold"
              }`}
            >
              Ecosystem
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                className={`transition-transform duration-300 ${ecosystemOpen ? "rotate-180" : ""}`}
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

            {/* Dropdown Panel: right-0 ensures perfect visual alignment with the button's edge */}
            <div
              className={`absolute top-[calc(100%+24px)] right-0 w-[220px] bg-black/95 border border-white/10 py-2 transition-all duration-300 ${
                ecosystemOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              {ECOSYSTEM_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block px-6 py-4 font-sans text-[12px] uppercase tracking-[0.1em] text-white/70 hover:text-hkb-gold hover:bg-white/5 transition-colors no-underline"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          <li>
            <Link href="/news" className={linkClass("/news")}>
              News
            </Link>
          </li>

          {/* Contact Button */}
          <li>
            <Link
              href="/contact"
              className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-white/20 text-white hover:border-hkb-gold hover:text-hkb-gold transition-all duration-300 no-underline"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer z-[101]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span
            className={`w-6 h-[1px] bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`w-6 h-[1px] bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-[1px] bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-[99] bg-black flex flex-col justify-center px-10 transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="list-none p-0 flex flex-col gap-10">
          <li>
            <Link
              href="/about"
              className="font-display text-4xl text-white no-underline hover:text-hkb-gold transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/portfolio"
              className="font-display text-4xl text-white no-underline hover:text-hkb-gold transition-colors"
            >
              Portfolio
            </Link>
          </li>

          {/* Mobile Ecosystem Accordion */}
          <li>
            <button
              onClick={() => setMobileEcosystemOpen(!mobileEcosystemOpen)}
              className="w-full text-left font-display text-4xl text-white bg-transparent border-none p-0 flex items-center justify-between"
            >
              Ecosystem
              <span
                className={`text-2xl transition-transform ${mobileEcosystemOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${mobileEcosystemOpen ? "max-h-60 mt-6" : "max-h-0"}`}
            >
              <ul className="list-none p-0 flex flex-col gap-5 pl-4">
                {ECOSYSTEM_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="font-sans text-sm uppercase tracking-widest text-white/60 no-underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li>
            <Link
              href="/news"
              className="font-display text-4xl text-white no-underline hover:text-hkb-gold transition-colors"
            >
              News
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="font-display text-4xl text-white no-underline hover:text-hkb-gold transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
