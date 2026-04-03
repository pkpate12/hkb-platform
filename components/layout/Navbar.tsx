"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const ECOSYSTEM_ITEMS = [
  { label: "HKB Investments", href: "/investment" },
  { label: "HKB Capital", href: "/capital" },
  { label: "HKB Ventures", href: "/ventures" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [investmentOpen, setInvestmentOpen] = useState(false);
  const [mobileInvestmentOpen, setMobileInvestmentOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => {
      // Functional updater: returns the current value unchanged when the
      // threshold hasn't flipped. React treats an identical reference return
      // as a bail-out — no re-render is scheduled, no virtual-DOM diff runs.
      // Without this guard, every scroll event past 20px queued a Navbar
      // re-render even when isScrolled was already true.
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
    pathname.startsWith("/investment") ||
    pathname.startsWith("/capital") ||
    pathname.startsWith("/ventures");

  const linkClass = (href: string) => {
    const isActive =
      pathname === href || (href !== "/" && pathname.startsWith(href));
    return `relative font-sans font-normal text-[13px] uppercase tracking-[0.06em] no-underline transition-colors duration-300 pb-1 ${
      isActive
        ? "text-hkb-gold border-b border-hkb-gold"
        : "text-hkb-white/80 hover:text-hkb-gold"
    }`;
  };

  return (
    <>
      {/* Main Nav */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 md:px-12 lg:px-12 xl:px-[120px] transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-[#050505]/70 backdrop-blur-md  py-4"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="relative shrink-0 block h-14 w-[160px]"
          aria-label="HKB Investment Group — Home"
        >
          <Image
            src="/logo.png"
            alt="HKB Investment Group"
            fill
            priority
            className="object-contain object-left"
          />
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

          {/* Investment Dropdown */}
          <li ref={dropdownRef} className="relative">
            <button
              onClick={() => setInvestmentOpen((o) => !o)}
              className={`font-sans font-normal text-[13px] uppercase tracking-[0.06em] transition-colors duration-300 pb-1 inline-flex items-center gap-2 bg-transparent border-none cursor-pointer p-0 leading-none ${
                ecosystemActive
                  ? "text-hkb-gold border-b border-hkb-gold"
                  : "text-hkb-white/80 hover:text-hkb-gold"
              }`}
            >
              Ecosystem
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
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
              className={`absolute top-full right-1/2 translate-x-1/2 pt-6 w-[220px] transition-all duration-300 ${
                investmentOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-[rgba(5,5,5,0.98)] border border-white/10 py-2 shadow-2xl backdrop-blur-md">
                {ECOSYSTEM_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block px-6 py-4 font-sans text-[12px] uppercase tracking-[0.1em] text-hkb-white/70 hover:text-hkb-gold hover:bg-white/5 transition-colors no-underline"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </li>

          <li>
            <Link href="/news" className={linkClass("/news")}>
              News
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className="font-sans font-medium text-[11px] uppercase tracking-[0.15em] px-6 py-3 border border-white/20 text-hkb-white hover:border-hkb-gold hover:text-hkb-gold transition-all duration-300 no-underline"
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
            className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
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
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-gold transition-colors"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              href="/portfolio"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-gold transition-colors"
            >
              Portfolio
            </Link>
          </li>

          {/* Mobile Investment Accordion */}
          <li>
            <button
              onClick={() => setMobileInvestmentOpen(!mobileInvestmentOpen)}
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
                {ECOSYSTEM_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="font-sans text-sm uppercase tracking-widest text-hkb-white/60 no-underline hover:text-hkb-gold transition-colors"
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
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-gold transition-colors"
            >
              News
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="font-display text-4xl text-hkb-white no-underline hover:text-hkb-gold transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
