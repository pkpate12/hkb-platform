"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getLogoConfig } from "@/lib/logo";
import type { Domain } from "@/lib/logo";

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "News & Press", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const HOTEL_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "News & Press", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const SHARED_ECOSYSTEM_LINKS = [
  { label: "HKB Hotel Group", href: "https://hkbhotelgroup.com", external: true },
  { label: "HKB Capital",     href: "/capital" },
  { label: "HKB Ventures",    href: "/ventures" },
];

const colHeadingClass =
  "font-sans font-bold text-[12px] text-[#2A62D4] uppercase tracking-[0.20em] mb-6";

const colLinkClass =
  "font-sans font-bold text-[14px] text-[#F5F5F5] uppercase tracking-[0.04em] no-underline transition-colors duration-300 hover:text-hkb-silver-light";

interface FooterProps {
  domain: Domain;
}

export default function Footer({ domain }: FooterProps) {
  const pathname = usePathname();
  const logo = getLogoConfig(pathname ?? "/", domain);

  return (
    <footer className="w-full bg-hkb-black">
      {/* ── Main body ─────────────────────────────────────────────────── */}
      <div className="px-6 md:px-12 lg:px-12 xl:px-[120px] py-20 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10">
        {/* Left — Brand (50%) */}
        <div className="flex flex-col">
          <Link
            href="/"
            className="block h-[88px] w-[200px] mb-6"
            aria-label={`${logo.alt} — Home`}
          >
            <span className="relative block w-full h-full">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="200px"
                className="object-contain object-left"
              />
            </span>
          </Link>
          <p className="font-sans font-normal text-[14px] leading-[1.75] text-[#F5F5F5]/70 max-w-87.5">
            A vertically integrated hospitality platform focused on value-add
            acquisitions and operational excellence.
          </p>
        </div>

        {/* Right — Link matrix (50%) */}
        <div className="flex gap-16 md:gap-12 lg:gap-20 md:justify-end">
          {/* Company */}
          <div>
            <p className={colHeadingClass}>Company</p>
            <ul className="flex flex-col space-y-4 list-none p-0 m-0">
              {(domain === "investment"
                ? COMPANY_LINKS
                : HOTEL_COMPANY_LINKS
              ).map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={colLinkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem — investment domain only */}
          {domain === "investment" && (
            <div>
              <p className={colHeadingClass}>Ecosystem</p>
              <ul className="flex flex-col space-y-4 list-none p-0 m-0">
                {SHARED_ECOSYSTEM_LINKS.map(({ label, href, external }) => (
                  <li key={label}>
                    {external ? (
                      <a href={href} className={colLinkClass}>
                        {label}
                      </a>
                    ) : (
                      <Link href={href} className={colLinkClass}>
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────────── */}
      <div className="border-t border-hkb-white/10">
        <div className="px-6 md:px-12 lg:px-12 xl:px-[120px] py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Address */}
          <address className="not-italic font-sans text-[12px] text-[#F5F5F5]/60 tracking-[0.04em]">
            2970 Clairmont Rd NE, Suite 945, Brookhaven, GA 30329
          </address>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            {/* LinkedIn */}
            <Link
              href="#"
              aria-label="LinkedIn"
              className="text-[#F5F5F5]/60 hover:text-[#F5F5F5] transition-colors duration-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </Link>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/hkbinvestmentgroup/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#F5F5F5]/50 hover:text-[#F5F5F5] transition-colors duration-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="0.5"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=100066941072757"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#F5F5F5]/50 hover:text-[#F5F5F5] transition-colors duration-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="px-6 md:px-12 lg:px-12 xl:px-[120px] pb-6 text-center">
          <p className="font-sans font-normal text-[11px] text-[#F5F5F5]/60 tracking-[0.06em] uppercase">
            &copy; 2026{" "}
            {domain === "investment"
              ? "HKB Investment Group"
              : "HKB Hotel Group"}
            . All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
