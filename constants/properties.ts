// ─── Carousel slides ──────────────────────────────────────────────────────────
export const CAROUSEL_SLIDES = [
  {
    label: 'THE GOODTIME HOTEL | MIAMI BEACH, FL',
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
    alt: 'The Goodtime Hotel — Miami Beach',
  },
  {
    label: 'OCEANA RESORT & SPA | HILTON HEAD, SC',
    src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=85',
    alt: 'Oceana Resort — Hilton Head',
  },
  {
    label: 'MARRIOTT GRAND | NASHVILLE, TN',
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85',
    alt: 'Marriott Grand — Nashville',
  },
  {
    label: 'HYATT PLACE DOWNTOWN | ATLANTA, GA',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
    alt: 'Hyatt Place — Atlanta',
  },
  {
    label: 'HAMPTON INN UPTOWN | CHARLOTTE, NC',
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=85',
    alt: 'Hampton Inn — Charlotte',
  },
] as const;

// ─── Brand categories ──────────────────────────────────────────────────────────
export const BRAND_CATEGORIES = [
  {
    title: 'Lifestyle & Luxury',
    count: '8 Properties',
    brands: ['W Hotels', 'Autograph', 'Curio', 'Tribute', 'Tapestry', 'Indigo', 'Kimpton', 'Thompson'],
  },
  {
    title: 'Resort',
    count: '6 Properties',
    brands: ['Marriott Resort', 'Hilton Resort', 'Hyatt Regency', 'Westin', 'Sheraton', 'Embassy Suites'],
  },
  {
    title: 'Full Service Branded',
    count: '18 Properties',
    brands: ['Marriott', 'Hilton', 'Hyatt', 'IHG', 'Courtyard', 'DoubleTree', 'Crowne Plaza', 'Delta Hotels'],
  },
] as const;

// ─── Property grid data ────────────────────────────────────────────────────────
export type PropertyStatus = 'Active' | 'Sold';

export interface Property {
  name: string;
  location: string;
  status: PropertyStatus;
  src: string;
  alt: string;
}

export const RESIDENTIAL_PROPERTIES: Property[] = [
  {
    name: 'The Residences at Riverstone',
    location: 'Clarksville, IN',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=85',
    alt: 'Modern residential property exterior',
  },
  {
    name: 'Magnolia Heights Estates',
    location: 'Franklin, TN',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    alt: 'Luxury home exterior with landscaping',
  },
  {
    name: 'Westbrook Commons',
    location: 'Alpharetta, GA',
    status: 'Active',
    src: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=85',
    alt: 'Contemporary townhome development',
  },
  {
    name: 'Cedar Pointe Landing',
    location: 'Mount Pleasant, SC',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85',
    alt: 'Upscale residential community aerial',
  },
];

export const COMMERCIAL_PROPERTIES: Property[] = [
  {
    name: 'One Brickell Tower',
    location: 'Miami, FL',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=85',
    alt: 'Modern commercial office tower',
  },
  {
    name: 'Midtown Exchange',
    location: 'Charlotte, NC',
    status: 'Active',
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=85',
    alt: 'Retail mixed-use development',
  },
  {
    name: 'Peachtree Retail Center',
    location: 'Atlanta, GA',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1554435493-93422e8220c8?auto=format&fit=crop&w=600&q=85',
    alt: 'Contemporary retail storefront complex',
  },
  {
    name: 'Galleria Office Park',
    location: 'Nashville, TN',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=600&q=85',
    alt: 'Class A office building',
  },
  {
    name: 'The Hub at Waterfront',
    location: 'Tampa, FL',
    status: 'Active',
    src: 'https://images.unsplash.com/photo-1464938050520-ef2571e9b4f3?auto=format&fit=crop&w=600&q=85',
    alt: 'Mixed-use urban development',
  },
  {
    name: 'Cypress Creek Plaza',
    location: 'Fort Lauderdale, FL',
    status: 'Sold',
    src: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=85',
    alt: 'Suburban commercial complex',
  },
];

// ─── Map dots ─────────────────────────────────────────────────────────────────
// Coordinates are percentages of the 960×600 SVG viewBox
export type MapCategory = 'all' | 'lifestyle' | 'resort' | 'full' | 'select';

export interface MapDot {
  id: string;
  name: string;
  location: string;
  rooms: number;
  category: Exclude<MapCategory, 'all'>;
  top: number;   // % of canvas height
  left: number;  // % of canvas width
}

export const MAP_DOTS: MapDot[] = [
  { id: 'orlando',      name: 'Hyatt Place',        location: 'Orlando, FL',       rooms: 168, category: 'select',    top: 61.7, left: 72.9 },
  { id: 'tampa',        name: 'Hampton Inn',         location: 'Tampa, FL',         rooms: 142, category: 'select',    top: 66.7, left: 75.0 },
  { id: 'jacksonville', name: 'Marriott Courtyard',  location: 'Jacksonville, FL',  rooms: 210, category: 'full',      top: 58.3, left: 71.9 },
  { id: 'miami',        name: 'The Goodtime Hotel',  location: 'Miami Beach, FL',   rooms: 266, category: 'lifestyle', top: 70.0, left: 76.0 },
  { id: 'atlanta',      name: 'Hilton Garden Inn',   location: 'Atlanta, GA',       rooms: 195, category: 'full',      top: 50.0, left: 66.7 },
  { id: 'savannah',     name: 'Embassy Suites',      location: 'Savannah, GA',      rooms: 158, category: 'resort',    top: 46.7, left: 64.6 },
  { id: 'charleston',   name: 'DoubleTree',          location: 'Charleston, SC',    rooms: 220, category: 'full',      top: 41.7, left: 62.5 },
  { id: 'charlotte',    name: 'Courtyard',           location: 'Charlotte, NC',     rooms: 180, category: 'full',      top: 36.7, left: 60.4 },
  { id: 'raleigh',      name: 'Westin',              location: 'Raleigh, NC',       rooms: 302, category: 'resort',    top: 33.3, left: 58.3 },
  { id: 'nashville',    name: 'Hyatt Regency',       location: 'Nashville, TN',     rooms: 380, category: 'resort',    top: 36.7, left: 44.8 },
  { id: 'dc',           name: 'Crowne Plaza',        location: 'Washington, DC',    rooms: 340, category: 'full',      top: 23.3, left: 60.4 },
  { id: 'philly',       name: 'Delta Hotels',        location: 'Philadelphia, PA',  rooms: 275, category: 'full',      top: 16.7, left: 64.6 },
  { id: 'newyork',      name: 'W Hotels',            location: 'New York, NY',      rooms: 310, category: 'lifestyle', top: 11.7, left: 67.7 },
  { id: 'boston',       name: 'Kimpton',             location: 'Boston, MA',        rooms: 245, category: 'lifestyle', top: 8.3,  left: 70.8 },
  { id: 'la',           name: 'Thompson',            location: 'Los Angeles, CA',   rooms: 288, category: 'lifestyle', top: 26.7, left: 10.4 },
  { id: 'sf',           name: 'Autograph',           location: 'San Francisco, CA', rooms: 195, category: 'lifestyle', top: 21.7, left: 9.4  },
  { id: 'austin',       name: 'Indigo',              location: 'Austin, TX',        rooms: 152, category: 'lifestyle', top: 75.0, left: 18.8 },
  { id: 'dallas',       name: 'Courtyard',           location: 'Dallas, TX',        rooms: 198, category: 'select',    top: 73.3, left: 21.9 },
];

export const MAP_FILTERS: { label: string; value: MapCategory }[] = [
  { label: 'All',               value: 'all'      },
  { label: 'Lifestyle & Luxury', value: 'lifestyle' },
  { label: 'Resort',            value: 'resort'   },
  { label: 'Full Service',      value: 'full'     },
  { label: 'Select Service',    value: 'select'   },
];

export const MAP_STATS = [
  { value: '32',    label: 'Properties' },
  { value: '12',    label: 'States'     },
  { value: '4,500+', label: 'Rooms'    },
];
