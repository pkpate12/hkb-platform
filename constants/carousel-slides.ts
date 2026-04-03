// Slim data module for the Portfolio Hero carousel.
// Kept separate from constants/properties.ts so PortfolioHero's client bundle
// only evaluates these 3 objects instead of the full 314-line properties file.
export const CAROUSEL_SLIDES = [
  {
    label: "RADISSON | CLARKSVILLE, IN",
    src: "/portfolio/radisson.webp",
    alt: "Radisson — Clarksville, IN",
  },
  {
    label: "HYATT PLACE | ALPHARETTA, GA",
    src: "/portfolio/hyatt.webp",
    alt: "Hyatt Place — Alpharetta, GA",
  },
  {
    label: "HOLIDAY INN | MIAMI, FL",
    src: "/portfolio/holiday-inn.jpeg",
    alt: "Holiday Inn — Miami, FL",
  },
] as const;
