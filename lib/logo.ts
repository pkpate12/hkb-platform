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

// LOCAL PREVIEW: Prem's rule — plain blue/red/white "HKB" logo everywhere (Hotel + Investment).
// Transparent cutout. Site chrome is dark, so use the dark-background variant (blue buildings, red arrow + K, white H/B).
// /hkb-logo-plain.png = same cutout in the original navy wordmark, for light backgrounds.
export const PLAIN_HKB: LogoConfig = { src: "/hkb-logo-plain-dark.png", alt: "HKB" };
export const PLAIN_HKB_LIGHT_BG: LogoConfig = { src: "/hkb-logo-plain.png", alt: "HKB" };

export function getLogoConfig(pathname: string, domain: Domain): LogoConfig {
  void pathname; void domain;
  return PLAIN_HKB;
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
