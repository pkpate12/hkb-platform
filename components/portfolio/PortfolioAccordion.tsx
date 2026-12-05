"use client";

import { useEffect, useState } from "react";

export interface AccordionSection {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

interface Props {
  sections: AccordionSection[];
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        flexShrink: 0,
      }}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function PortfolioAccordion({ sections }: Props) {
  const [openId, setOpenId] = useState<string>("");

  // LOCAL PREVIEW — deep links: /portfolio?section=residential opens + scrolls to that section
  // (used by the Investment asset-class tiles). Read on the client so the page stays static-friendly.
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("section");
    if (!want || !sections.some((s) => s.id === want)) return;
    setOpenId(want);
    const t = window.setTimeout(() => {
      document.getElementById(`portfolio-${want}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => window.clearTimeout(t);
  }, [sections]);

  return (
    <div className="w-full px-4 md:px-12 lg:px-12 xl:px-[120px]">
      {sections.map((section, i) => {
        const isOpen = openId === section.id;
        const isLast = i === sections.length - 1;

        return (
          <div key={section.id} id={`portfolio-${section.id}`} className="border-t border-hkb-border-divider scroll-mt-28">
            {/* ── Header ──────────────────────────────────────────────── */}
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : section.id)}
              aria-expanded={isOpen}
              className="w-full flex items-start gap-6 lg:gap-10 py-10 lg:py-12 text-left cursor-pointer bg-transparent border-none group"
            >
              {/* Index */}
              <span
                className="font-display font-bold text-[48px] md:text-[60px] lg:text-[72px] leading-none shrink-0 transition-colors duration-300"
                style={{
                  color: isOpen
                    ? "rgba(59, 117, 242, 0.75)"
                    : "rgba(209, 213, 219, 0.45)",
                }}
                aria-hidden="true"
              >
                {section.index}
              </span>

              {/* Text */}
              <div className="flex-1 pt-3">
                <p className="font-sans font-bold text-[13px] text-hkb-silver-light uppercase tracking-[0.20em] mb-2">
                  {section.eyebrow}
                </p>
                <h2 className="font-display font-bold italic text-[28px] md:text-[32px] leading-[1.3] text-hkb-white mb-2 group-hover:text-hkb-white transition-colors duration-300">
                  {section.title}
                </h2>
                <p className="font-sans font-normal text-[15px] leading-[1.6] text-hkb-text-body max-w-125">
                  {section.subtitle}
                </p>
              </div>

              {/* Chevron */}
              <div
                className="self-center mt-3 transition-colors duration-300"
                style={{ color: isOpen ? "#3B75F2" : "rgba(255,255,255,0.35)" }}
              >
                <ChevronIcon open={isOpen} />
              </div>
            </button>

            {/* ── Animated content (CSS grid trick — perfectly smooth) ─── */}
            <div
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition:
                  "grid-template-rows 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <div
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateY(0)" : "translateY(-8px)",
                    transition:
                      "opacity 0.35s ease, transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    transitionDelay: isOpen ? "0.1s" : "0s",
                    paddingBottom: isLast ? "var(--hkb-section)" : "var(--hkb-block)",
                  }}
                >
                  {section.children}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom border */}
      <div className="border-t border-hkb-border-divider" />
    </div>
  );
}
