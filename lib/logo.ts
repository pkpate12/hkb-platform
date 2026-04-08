/**
 * Hierarchical logo resolution.
 *
 * Priority (highest → lowest):
 *   1. Path-based override  — /capital  → logo-capital.svg
 *                           — /ventures → logo-ventures.svg
 *   2. Domain-based default — investment domain → logo-investment.svg
 *   3. Fallback             — hotel domain (or any other) → hkb-hotel-group.svg
 *
 * Used by both Navbar and Footer so the hierarchy is defined once.
 *
 * Assets in /public:
 *   /hkb-hotel.png
 *   /hkb-investment.png
 *   /hkb-capital.png
 *   /hkb-venture.png
 */

export type Domain = "investment" | "hotel";

export interface LogoConfig {
  src: string;
  alt: string;
}

export function getLogoConfig(pathname: string, domain: Domain): LogoConfig {
  // Level 1 — path wins regardless of domain
  if (pathname.startsWith("/capital")) {
    return { src: "/hkb-capital (1).png", alt: "HKB Capital Logo" };
  }
  if (pathname.startsWith("/ventures")) {
    return { src: "/hkb-ventures (1).png", alt: "HKB Ventures Logo" };
  }
  // Level 2 — domain fallback
  if (domain === "investment") {
    return { src: "/hkb-investment (1).png", alt: "HKB Investments Logo" };
  }
  // Level 3 — default
  return { src: "/hkb-hotel-group.png", alt: "HKB Hotel Group" };
}
