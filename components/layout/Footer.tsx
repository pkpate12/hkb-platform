import Link from "next/link";

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const INVESTMENT_LINKS = [
  { label: "HKB Capital", href: "/capital" },
  { label: "HKB Ventures", href: "/ventures" },
];

const linkClass =
  "font-sans font-normal text-[14px] text-#F5F5F5 tracking-widest no-underline transition-colors duration-300 hover:text-hkb-gold";

const headerClass =
  "font-sans font-bold text-[16px] text-hkb-gold uppercase tracking-widest mb-7";

export default function Footer() {
  return (
    <footer className="w-full bg-hkb-black px-6 md:px-12 lg:px-[120px] pt-20 lg:pt-28 pb-0">
      {/* ── Main columns ──────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-0 lg:justify-between pb-16 lg:pb-20">
        {/* Left — Brand */}
        <div className="max-w-[340px]">
          <Link
            href="/"
            className="font-display font-bold text-[20px] text-white uppercase tracking-[0.04em] no-underline block mb-5"
          >
            HKB<span className="text-hkb-gold">.</span> Hotel Group
          </Link>
          <p className="font-sans font-normal text-[16px] leading-[1.75] text-white/70">
            A vertically integrated hospitality platform focused on value-add
            acquisitions and operational excellence.
          </p>
        </div>

        {/* Right — Nav columns */}
        <div className="flex gap-16 lg:gap-24">
          {/* Company */}
          <div>
            <p className={headerClass}>Company</p>
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Investment */}
          <div>
            <p className={headerClass}>Investment</p>
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              {INVESTMENT_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────────── */}
      <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Address */}
        <address className="not-italic font-sans text-[12px] text-gray-300 tracking-widest order-2 md:order-1 text-center md:text-left">
          2970 Clairmont Rd NE, Suite 945, Brookhaven, GA 30329
        </address>

        {/* Social icons */}
        <div className="flex items-center gap-4 order-1 md:order-2">
          {/* Facebook */}
          <Link
            href="#"
            aria-label="Facebook"
            className="text-white/35 transition-colors duration-300 hover:text-hkb-gold"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </Link>

          {/* Instagram */}
          <Link
            href="#"
            aria-label="Instagram"
            className="text-white/35 transition-colors duration-300 hover:text-hkb-gold"
          >
            <svg
              width="18"
              height="18"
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
          </Link>

          {/* LinkedIn */}
          <Link
            href="#"
            aria-label="LinkedIn"
            className="text-white/35 transition-colors duration-300 hover:text-hkb-gold"
          >
            <svg
              width="18"
              height="18"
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
        </div>
      </div>

      {/* ── Copyright ─────────────────────────────────────────────────── */}
      <div className="py-5 border-t border-white/4 text-center">
        <p className="font-sans font-normal text-[11px] text-gray-300 tracking-widest uppercase">
          &copy; 2026 HKB Hotel Group. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
