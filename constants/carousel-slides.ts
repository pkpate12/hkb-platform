// Slim data module for the Portfolio Hero carousel.
// Kept separate from constants/properties.ts so PortfolioHero's client bundle
// only evaluates these objects instead of the full 314-line properties file.
export const CAROUSEL_SLIDES = [
  {
    label: "Hyatt Place | ALPHARETTA, GA",
    src: "/portfolio/hero/01-hyatt-place-alpharetta.webp",
    alt: "Hyatt Place — Alpharetta, GA",
  },
  {
    label: "Holiday Inn | MIAMI, FL",
    src: "/portfolio/holiday-inn.jpeg",
    alt: "Holiday Inn — Miami, FL",
  },
  {
    label: "Courtyard by Marriott | Tucker, GA",
    src: "/portfolio/hero/02-courtyard-atlanta-northlake.webp",
    alt: "Courtyard by Marriott — Tucker, GA",
  },
  {
    label: "Radisson Hotel Louisville North | Clarksville, IN",
    src: "/portfolio/hero/03-radisson-louisville-north.webp",
    alt: "Radisson Hotel Louisville North — Clarksville, IN",
  },
  {
    label: "Sonesta Select Atlanta Duluth | Duluth, GA",
    src: "/portfolio/hero/04-sonesta-select-duluth.webp",
    alt: "Sonesta Select Atlanta Duluth — Duluth, GA",
  },
  {
    label: "Wingate by Wyndham Atlanta Galleria/Ballpark | Atlanta, GA",
    src: "/portfolio/hero/05-wingate-atlanta-galleria.webp",
    alt: "Wingate by Wyndham Atlanta Galleria/Ballpark — Atlanta, GA",
  },
  {
    label: "Quality Inn Orlando | Orlando, FL",
    src: "/portfolio/hero/06-quality-inn-orlando.webp",
    alt: "Quality Inn Orlando — Orlando, FL",
  },
  {
    label: "Park Central | Atlanta, GA",
    src: "/portfolio/hero/07-park-central.webp",
    alt: "Park Central — Atlanta, GA",
  },
  {
    label: "Mayfair | Atlanta, GA",
    src: "/portfolio/hero/08-mayfair.webp",
    alt: "Mayfair — Atlanta, GA",
  },
  {
    label: "Best Western Aku Tiki Inn | DAYTONA BEACH, FL",
    src: "/portfolio/hero/10-bw-aku-tiki-inn.webp",
    alt: "Best Western Aku Tiki Inn — Daytona Beach, FL",
  },
  {
    label: "Crowne Plaza Cleveland Airport | MIDDLEBURG HEIGHTS, OH",
    src: "/portfolio/hero/11-crowne-plaza-middleburg-heights.webp",
    alt: "Crowne Plaza Cleveland Airport — Middleburg Heights, OH",
  },
  {
    label: "The Castle | ATLANTA, GA",
    src: "/portfolio/hero/12-the-castle-atlanta.webp",
    alt: "The Castle — Atlanta, GA",
  },
] as const;
