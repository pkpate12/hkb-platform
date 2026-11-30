// ─── Brand categories ──────────────────────────────────────────────────────────
export const BRAND_CATEGORIES = [
  {
    title: "Full Service",
    count: "6 Properties",
    brands: [
      { name: "Holiday Inn", src: "/brands/holiday-inn.png" },
      { name: "Crowne Plaza", src: "/brands/crowne-plaza.png" },
      { name: "Radisson", src: "/brands/radisson.png" },
      { name: "Wyndham", src: "/brands/wyndham.png" },
      { name: "12-midtown", src: "/brands/12-midtown.png" },
      { name: "12-downtown", src: "/brands/12-downtown.jpeg" },
    ],
  },
  {
    title: "Select Service",
    count: "13 Properties",
    brands: [
      { name: "Hyatt Place", src: "/brands/hyatt.png" },
      { name: "Courtyard by Marriott", src: "/brands/courtyard.png" },
      { name: "Sonesta Select", src: "/brands/sonesta.png" },
      { name: "Holiday Inn Express", src: "/brands/holiday-inn-express.png" },
      { name: "Best Western", src: "/brands/best-western.png" },
      { name: "Ramada by Wyndham", src: "/brands/ramada.png" },
      { name: "Bhagat Hotels", src: "/brands/bhagat-hotels.png" },
    ],
  },
  {
    title: "Economy / Midscale",
    count: "17 Properties",
    brands: [
      { name: "Baymont by Wyndham", src: "/brands/baymont.png" },
      { name: "Best Western", src: "/brands/best-western.png" },
      { name: "Comfort Inn", src: "/brands/comfort.png" },
      { name: "Country Inn & Suites", src: "/brands/country-inn.png" },
      { name: "Days Inn by Wyndham", src: "/brands/days-inn.png" },
      { name: "Motel 6", src: "/brands/motel6.png" },
      { name: "Quality Inn & Suites", src: "/brands/quality.png" },
      { name: "Red Roof PLUS+", src: "/brands/red-roof.png" },
      { name: "WoodSpring Suites", src: "/brands/woodspring.png" },
      { name: "Wingate by Wyndham", src: "/brands/wingate.png" },
    ],
  },
] as const;

// ─── Property grid data ────────────────────────────────────────────────────────
export type PropertyStatus = "Active" | "Sold";

export interface Property {
  name: string;
  location: string;
  status: PropertyStatus;
  src: string;
  alt: string;
}

export const RESIDENTIAL_PROPERTIES: Property[] = [
  {
    name: "Atlantis Apartments",
    location: "Clarksville, IN",
    status: "Active",
    src: "/portfolio/atlantis.jpg", // Update with your actual filename
    alt: "Atlantis Apartments — Clarksville, IN",
  },
  {
    name: "The Rise Living Community",
    location: "Conyers, GA",
    status: "Sold",
    src: "/portfolio/rise.jpg", // Update with your actual filename
    alt: "The Rise Living Community — Conyers, GA",
  },
  {
    name: "Lake Oconee",
    location: "Greene County, GA",
    status: "Sold",
    src: "/portfolio/lake.jpg", // Update with your actual filename
    alt: "Single Family Lake Front Homes at Lake Oconee",
  },
  {
    name: "Pendergrass Luxury Apartments",
    location: "Pendergrass, GA",
    status: "Sold",
    src: "/portfolio/pendergrass.jpg",
    alt: "Single Family Lake Front Homes — Pendergrass",
  },
];

export const COMMERCIAL_PROPERTIES: Property[] = [
  {
    name: "Public Storage Self-Storage",
    location: "Sandy Springs, GA",
    status: "Sold", // LOCAL PREVIEW: 400 Carpenter Dr NE self storage, sold 2026 (Prem, Nov 30 2026)
    src: "/portfolio/self-storage.jpg",
    alt: "Public Storage Self-Storage — Sandy Springs, GA",
  },
  {
    name: "Park Central",
    location: "Atlanta, GA",
    status: "Active",
    src: "/portfolio/park-central.jpg",
    alt: "Park Central — Atlanta, GA",
  },
  {
    name: "Mayfair",
    location: "Atlanta, GA",
    status: "Active",
    src: "/portfolio/mayfair.webp",
    alt: "Mayfair — Atlanta, GA",
  },
  {
    name: "Lake Hartwell Apartments",
    location: "Atlanta, GA",
    status: "Active",
    src: "/portfolio/hartwell.webp",
    alt: "Lake Hartwell Apartments — Atlanta, GA",
  },
];

// ─── Map dots ─────────────────────────────────────────────────────────────────
// Coordinates are percentages of the 960×600 SVG viewBox
export type MapCategory = "all" | "lifestyle" | "resort" | "full" | "select";

export interface MapDot {
  id: string;
  name: string;
  location: string;
  rooms: number;
  category: Exclude<MapCategory, "all">;
  top: number; // % of canvas height
  left: number; // % of canvas width
}

export const MAP_DOTS: MapDot[] = [
  {
    id: "orlando",
    name: "Hyatt Place",
    location: "Orlando, FL",
    rooms: 168,
    category: "select",
    top: 61.7,
    left: 72.9,
  },
  {
    id: "tampa",
    name: "Hampton Inn",
    location: "Tampa, FL",
    rooms: 142,
    category: "select",
    top: 66.7,
    left: 75.0,
  },
  {
    id: "jacksonville",
    name: "Marriott Courtyard",
    location: "Jacksonville, FL",
    rooms: 210,
    category: "full",
    top: 58.3,
    left: 71.9,
  },
  {
    id: "miami",
    name: "The Goodtime Hotel",
    location: "Miami Beach, FL",
    rooms: 266,
    category: "lifestyle",
    top: 70.0,
    left: 76.0,
  },
  {
    id: "atlanta",
    name: "Hilton Garden Inn",
    location: "Atlanta, GA",
    rooms: 195,
    category: "full",
    top: 50.0,
    left: 66.7,
  },
  {
    id: "savannah",
    name: "Embassy Suites",
    location: "Savannah, GA",
    rooms: 158,
    category: "resort",
    top: 46.7,
    left: 64.6,
  },
  {
    id: "charleston",
    name: "DoubleTree",
    location: "Charleston, SC",
    rooms: 220,
    category: "full",
    top: 41.7,
    left: 62.5,
  },
  {
    id: "charlotte",
    name: "Courtyard",
    location: "Charlotte, NC",
    rooms: 180,
    category: "full",
    top: 36.7,
    left: 60.4,
  },
  {
    id: "raleigh",
    name: "Westin",
    location: "Raleigh, NC",
    rooms: 302,
    category: "resort",
    top: 33.3,
    left: 58.3,
  },
  {
    id: "nashville",
    name: "Hyatt Regency",
    location: "Nashville, TN",
    rooms: 380,
    category: "resort",
    top: 36.7,
    left: 44.8,
  },
  {
    id: "dc",
    name: "Crowne Plaza",
    location: "Washington, DC",
    rooms: 340,
    category: "full",
    top: 23.3,
    left: 60.4,
  },
  {
    id: "philly",
    name: "Delta Hotels",
    location: "Philadelphia, PA",
    rooms: 275,
    category: "full",
    top: 16.7,
    left: 64.6,
  },
  {
    id: "newyork",
    name: "W Hotels",
    location: "New York, NY",
    rooms: 310,
    category: "lifestyle",
    top: 11.7,
    left: 67.7,
  },
  {
    id: "boston",
    name: "Kimpton",
    location: "Boston, MA",
    rooms: 245,
    category: "lifestyle",
    top: 8.3,
    left: 70.8,
  },
  {
    id: "la",
    name: "Thompson",
    location: "Los Angeles, CA",
    rooms: 288,
    category: "lifestyle",
    top: 26.7,
    left: 10.4,
  },
  {
    id: "sf",
    name: "Autograph",
    location: "San Francisco, CA",
    rooms: 195,
    category: "lifestyle",
    top: 21.7,
    left: 9.4,
  },
  {
    id: "austin",
    name: "Indigo",
    location: "Austin, TX",
    rooms: 152,
    category: "lifestyle",
    top: 75.0,
    left: 18.8,
  },
  {
    id: "dallas",
    name: "Courtyard",
    location: "Dallas, TX",
    rooms: 198,
    category: "select",
    top: 73.3,
    left: 21.9,
  },
];

export const MAP_FILTERS: { label: string; value: MapCategory }[] = [
  { label: "All", value: "all" },
  { label: "Full Service", value: "full" },
  { label: "Resort", value: "resort" },
  { label: "Select Service", value: "select" },
];

// Public figures shared with the hotel hero and investment stats.
// Named map pins are a subset: 28 assets in FL, GA, IN, KS, NC, NE, OH, SC, TX, VA.
export const MAP_STATS = [
  { value: "50+", label: "Properties" },
  { value: "10+", label: "States" },
  { value: "3,500+", label: "Guest Rooms" },
];
