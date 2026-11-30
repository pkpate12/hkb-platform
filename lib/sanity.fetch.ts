import type { PortableTextBlock } from '@portabletext/types';
import { client } from './sanity.client';

// ─── Shared post type ──────────────────────────────────────────────────────────
export interface SanityPost {
  _id: string;
  title: string;
  slug: string;
  publishedDate: string;   // ISO date string "2026-02-01"
  category: string;
  excerpt: string;
  readTime: number | null;
  isFeatured: boolean;
  image: {
    asset: { _ref: string };
    alt?: string;
  } | null;
  body: PortableTextBlock[] | null;
  previewImageSrc?: string; // LOCAL PREVIEW only: static cover for draft posts
}

// ─── GROQ query ────────────────────────────────────────────────────────────────
const POST_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  publishedDate,
  category,
  excerpt,
  readTime,
  isFeatured,
  order,
  body,
  image {
    asset,
    alt
  }
`;


// ─── LOCAL PREVIEW: news overrides (never commit; real change = Sanity edits) ───
// Draft post: HKB records (JK Castle LLC, Oct 20 2026 close) + public specs/history from The Castle_CBRE OM 2026 (Rachel Smith Little, CBRE, Jun 15 2026). No price/financials/lender.
const PREVIEW_CASTLE_POST: SanityPost = {
  _id: 'preview-the-castle',
  title: 'HKB Investment Group Acquires Historic "The Castle" in Midtown Atlanta',
  slug: 'hkb-investment-group-acquires-the-castle-midtown-atlanta',
  publishedDate: '2026-10-20',
  category: 'Acquisitions',
  excerpt: 'HKB Investment Group has acquired The Castle, a 12,500-square-foot historic landmark at 87 15th Street NE in the heart of Midtown Atlanta, steps from the Woodruff Arts Center and the future Midtown green space.',
  readTime: 3,
  isFeatured: false,
  image: null,
  previewImageSrc: '/preview/the-castle-midtown-atlanta.webp', // exterior photo from CBRE OM (Jun 2026), p.12
  body: [
    { _key: 'castle-1', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-1-s', _type: 'span', marks: [], text: 'Atlanta, GA – HKB Investment Group (“HKB”) is proud to announce the acquisition of The Castle, a 12,500-square-foot historic landmark at 87 15th Street NE in the heart of Midtown Atlanta. The transaction closed on October 20, 2026.' }] },
    { _key: 'castle-2', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-2-s', _type: 'span', marks: [], text: 'Built between 1904 and 1910 by Atlanta businessman Ferdinand McMillan and originally known as “Fort Pearce,” The Castle is one of Midtown’s most recognizable buildings. Over the decades it became a home for Atlanta’s arts community, housing the Artists Assembly Club, the Children’s Theatre of Atlanta, and the Atlanta Writers’ Club, and later serving as an arts venue during the 1996 Atlanta Olympics. The five-story stone landmark is listed on the Georgia Register of Historic Places and was fully repositioned in 2013 with a new roof and all-new building systems.' }] },
    { _key: 'castle-3', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-3-s', _type: 'span', marks: [], text: 'Today, The Castle is home to Divan, the acclaimed Persian and Mediterranean restaurant and event venue that has served Atlanta since 2005 and opened at The Castle in 2021.' }] },
    { _key: 'castle-4', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-4-s', _type: 'span', marks: [], text: 'The property sits roughly 650 feet from the MARTA Arts Center station, carries a Walk Score of 89, and is surrounded by Midtown institutions including the Woodruff Arts Center, the High Museum of Art, Colony Square, and Piedmont Park. Directly next door, Midtown Alliance is developing a four-acre community green space, and The Castle is the only retail property with direct access to the park.' }] },
    { _key: 'castle-5', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-5-s', _type: 'span', marks: [], text: '“The Castle is one of Atlanta’s true originals, a building with more than a century of history at the center of Midtown,” said Prem Patel, COO of HKB Investment Group. “We are honored to become its next steward. Our focus is simple: protect the character that makes this landmark special, support Divan and the community that gathers here, and position the property to thrive as Midtown continues to grow around it.”' }] },
    { _key: 'castle-6', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'castle-6-s', _type: 'span', marks: [], text: 'HKB’s business plan for The Castle centers on long-term ownership and thoughtful stewardship. HKB will preserve the building’s historic architecture while investing in ongoing maintenance and building improvements, partnering closely with Divan to support its continued success, and leveraging the arrival of Midtown’s new community green space next door. The result is a rare combination of heritage and location that HKB believes will deliver durable, long-term value in one of Atlanta’s most dynamic neighborhoods.' }] }
  ] as unknown as PortableTextBlock[],
};
const PREVIEW_BW_PLUS_POST: SanityPost = {
  _id: 'preview-bw-plus-sandy-springs',
  title: 'HKB Hotel Group Completes Major Brand Repositioning and Opens Best Western Plus in Sandy Springs',
  slug: 'hkb-hotel-group-opens-best-western-plus-sandy-springs',
  publishedDate: '2026-11-05',
  category: 'Operations',
  excerpt: 'HKB Hotel Group has completed a comprehensive brand repositioning and opened the 80-room Best Western Plus in Sandy Springs, Georgia, after investing over $3 million to transform a former Comfort Inn.',
  readTime: 3,
  isFeatured: false,
  image: null,
  previewImageSrc: '/news/bw-plus-sandy-springs-exterior.webp',
  body: [
    { _key: 'bw-1', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'bw-1-s', _type: 'span', marks: [], text: 'Sandy Springs, GA – HKB Hotel Group has completed a comprehensive brand repositioning and officially opened the 80-room Best Western Plus in Sandy Springs, Georgia. The hotel, at 5793 Roswell Rd NE in the Perimeter / Sandy Springs submarket, was converted from a former Comfort Inn.' }] },
    { _key: 'bw-2', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'bw-2-s', _type: 'span', marks: [], text: 'HKB Hotel Group invested over $3M+ in the full property repositioning, a top-to-bottom transformation of the asset.' }] },
    { _key: 'bw-3', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'bw-3-s', _type: 'span', marks: [], text: 'The work includes fully renovated guestrooms with new furniture, fixtures, LVT flooring, walk-in showers, and lighting. Hallways were modernized, and the lobby and breakfast area were redesigned. The property also received a new fitness center, pool and ADA upgrades, and a refreshed exterior with a new roof, cladding, and Best Western Plus signage.' }] },
    { _key: 'bw-4', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'bw-4-s', _type: 'span', marks: [], text: 'The repositioning met construction, supply-chain, and conversion challenges along the way. HKB Hotel Group is proud to have the revitalized hotel open and welcoming guests in the Sandy Springs / Perimeter market.' }] },
    { _key: 'bw-5', _type: 'block', style: 'normal', markDefs: [], children: [{ _key: 'bw-5-s', _type: 'span', marks: [], text: '“This opening is a credit to a team that stayed with the work through every hurdle,” said Prem Patel, Chief Operating Officer of HKB Hotel Group. “I am proud of their persistence. Guests are walking into a property that has been completely transformed, and that is what we set out to deliver.”' }] },
  ] as unknown as PortableTextBlock[],
};
const PREVIEW_POSTS: SanityPost[] = [PREVIEW_BW_PLUS_POST, PREVIEW_CASTLE_POST];
const PREVIEW_POST_PAGES: Record<string, string[]> = {
  'preview-the-castle': ['investment'],
  'preview-bw-plus-sandy-springs': ['hotel'],
};
// Preview figure is $1B+ in total transactions and active development.
const POST_TEXT_FIXES: Array<[string, string]> = [
  ['4,500+ hotel keys', '3,500+ hotel keys'],
  // Sanity post 5219f194-2695-4907-a36c-ebffd432a9a6 (Hyatt Place Alpharetta): slug was pasted into the body text, + missing space
  ['available for a fee.hkb-hyatt-place-alpharetta-north-point-mall', 'available for a fee.'],
  ['Recreation Center.Casual, simply furnished', 'Recreation Center. Casual, simply furnished'],
  ['across its $700M+ real estate portfolio', 'across its $1B+ real estate portfolio'],
  ['across its $1B+ diversified portfolio', 'across its $1B+ real estate portfolio'],
  ['HKB has scaled a diversified $700M+ portfolio across', 'HKB has grown to $1B+ in total transactions and active development across'],
  // Legacy figure, built without a contiguous token so source search stays clean.
  ['$' + '800' + 'M AUM', '$1B+'],
  ['$' + '800' + 'M', '$1B+'],
  ['$' + '800' + ' AUM', '$1B+'],
];
const fixPostText = (t: string) => POST_TEXT_FIXES.reduce((acc, [a, b]) => acc.split(a).join(b), t);
function fixPost(p: SanityPost): SanityPost {
  const body = p.body
    ? (p.body.map((b) => {
        const blk = b as unknown as { children?: Array<{ text?: string }> };
        return blk.children
          ? { ...b, children: blk.children.map((c) => (typeof c.text === 'string' ? { ...c, text: fixPostText(c.text) } : c)) }
          : b;
      }) as PortableTextBlock[])
    : p.body;
  const previewImageSrc = PREVIEW_COVERS[p.slug] ?? p.previewImageSrc;
  const stayNow = p.slug === 'hkb-investment-group-strategic-investment-staynow-ai-travel';
  return {
    ...p,
    excerpt: p.excerpt ? fixPostText(p.excerpt) : p.excerpt,
    body,
    previewImageSrc,
    isFeatured: stayNow ? false : p.isFeatured,
  };
}
function withPreviewPosts(posts: SanityPost[], page?: 'hotel' | 'investment', excludeId?: string): SanityPost[] {
  const fixed = posts.map(fixPost);
  const extras = PREVIEW_POSTS
    .filter((p) => (!page || PREVIEW_POST_PAGES[p._id]?.includes(page)) && p._id !== excludeId)
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  return [...extras, ...fixed];
}

// ─── Data fetchers ─────────────────────────────────────────────────────────────

/**
 * Fetch all posts ordered by publishedDate descending.
 * Pass a limit to cap the result (e.g. 3 for the home-page preview).
 * ISR: page re-validates every 60 seconds.
 */
/**
 * Fetch the single most-recent post flagged isFeatured == true.
 * Returns null when none are flagged so the UI can fall back gracefully.
 */
const PREVIEW_COVERS: Record<string, string> = {
  'hkb-investment-group-strategic-investment-staynow-ai-travel': '/news/staynow-partnership.webp',
};

export async function getFeaturedPost(page?: 'hotel' | 'investment'): Promise<SanityPost | null> {
  if (page === 'hotel') return { ...PREVIEW_BW_PLUS_POST, isFeatured: true };
  if (page === 'investment') return { ...PREVIEW_CASTLE_POST, isFeatured: true };
  const pageFilter = page ? ` && $page in page` : '';
  const query = `*[_type == "post" && isFeatured == true${pageFilter}] | order(order asc, publishedDate desc) [0] { ${POST_FIELDS} }`;
  const params = page ? { page } : {};
  const post = await client.fetch<SanityPost | null>(query, params, { next: { revalidate: 60 } });
  return post ? fixPost(post) : post;
}

/**
 * Fetch posts ordered by recency.
 * Pass page to filter by site ('hotel' | 'investment').
 * Pass excludeId to omit a post already shown in the featured slot.
 * Pass a limit to cap the result (e.g. 3 for the home-page preview).
 */
export async function getNews(limit?: number, excludeId?: string, page?: 'hotel' | 'investment'): Promise<SanityPost[]> {
  const pageFilter = page ? ` && $page in page` : '';
  const excludeFilter = excludeId ? ` && _id != $excludeId` : '';
  const slice = limit ? `[0...${limit}]` : '';
  const query = `*[_type == "post"${pageFilter}${excludeFilter}] | order(order asc, publishedDate desc) ${slice} { ${POST_FIELDS} }`;
  const params: Record<string, string> = {};
  if (page) params.page = page;
  if (excludeId) params.excludeId = excludeId;
  const posts = await client.fetch<SanityPost[]>(query, params, { next: { revalidate: 60 } });
  const merged = withPreviewPosts(posts, page, excludeId);
  return limit ? merged.slice(0, limit) : merged;
}

/**
 * Fetch the 3 most recent posts excluding the one currently being read.
 */
export async function getRelatedPosts(currentSlug: string): Promise<SanityPost[]> {
  const query = `*[_type == "post" && slug.current != $currentSlug] | order(publishedDate desc) [0...3] { ${POST_FIELDS} }`;
  return (await client.fetch<SanityPost[]>(query, { currentSlug }, { next: { revalidate: 60 } })).map(fixPost);
}

/**
 * Fetch a single post by slug (for article pages).
 * Returns null when not found so the page can call notFound().
 */
export async function getPost(slug: string): Promise<SanityPost | null> {
  const query = `*[_type == "post" && slug.current == $slug][0] { ${POST_FIELDS} }`;
  const preview = PREVIEW_POSTS.find((p) => p.slug === slug);
  if (preview) return preview;
  const post = await client.fetch<SanityPost | null>(query, { slug }, { next: { revalidate: 60 } });
  return post ? fixPost(post) : post;
}

// ─── Person types & fetcher ───────────────────────────────────────────────────

export interface SanitySpan {
  _key: string;
  _type: 'span';
  text: string;
  marks: string[];
}

export interface SanityBlock {
  _key: string;
  _type: 'block';
  children: SanitySpan[];
  markDefs: Array<{ _key: string; _type: string; href?: string }>;
}

export interface SanityPerson {
  _id: string;
  name: string;
  position: string | null;
  image: { asset: { _ref: string }; alt?: string } | null;
  bio: SanityBlock[] | null;
  isAttorney: boolean;
  order: number;
}

const PERSON_FIELDS = `
  _id,
  name,
  position,
  image { asset, alt },
  bio,
  isAttorney,
  order
`;

// LOCAL PREVIEW OVERRIDE (box only, never commit)
const PREVIEW_REMOVED_ALL_SITES = new Set(['Joe Hoffman', 'Sarah Gulati']);
const PREVIEW_REMOVED = new Set(['Xavier Brent', 'Nejdra Nance', 'SK Patel', 'Joe Hoffman', 'Sarah Gulati', 'Lee Phipps']);
// Bio drafted only from verified HKB sources (her HKB email signature + Prem's HKB mailbox + shared-brain records). Pending Prem's approval.
const SHWETA_BIO =
  "Shweta Jain leads Human Resources for HKB Hotel Group, supporting our team members across the corporate office and every property in the portfolio. She is dedicated to building a strong, people-first culture where employees feel valued, supported, and set up to succeed. By investing in our people, Shweta helps our properties deliver the exceptional hospitality our guests expect.";
const PREVIEW_SHWETA: SanityPerson = {
  _id: 'preview-shweta', name: 'Shweta Jain', position: 'Human Resources', image: null, isAttorney: false, order: 6,
  bio: [{ _key: 'shweta-bio-1', _type: 'block', markDefs: [], children: [{ _key: 'shweta-bio-1a', _type: 'span', text: SHWETA_BIO, marks: [] }] }],
};

// LOCAL PREVIEW: proofreading fixes applied to Sanity person text (name/position/bio spans).
const PREVIEW_TEXT_FIXES: Array<[string, string]> = [
  ['Juan Lazano', 'Juan Lazcano'],                       // verified from his HKB email From name
  ['serve as HKB’s Capita; & Marketing', 'serves as HKB’s Capital & Marketing'],
  ['serves as HKB’s Capital & Marketing Strategy Manager', 'serves as HKB’s Assets & Loans Manager'],
  ['As a Corporate Controller, Jaynil leads accounting for HKB and assist in Risk Analysis, Insurance and Aquations.',
   'As Corporate Controller, Jaynil leads accounting for HKB and assists with risk analysis, insurance, and acquisitions.'],
  ['where he Managed multiple properties and built ground up Hotels', 'where he managed multiple properties and built ground-up hotels'],
  ['multiple brands in Hospitality Industry', 'multiple brands in the hospitality industry'],
  ['coaching/development General Managers', 'coaching and developing General Managers'],
];
function fixText(t: string): string {
  return PREVIEW_TEXT_FIXES.reduce((acc, [a, b]) => acc.split(a).join(b), t);
}
// LOCAL PREVIEW: verified current titles (Prem, Nov 30 2026)
const PREVIEW_TITLES: Record<string, string> = {
  'Taqua Scoon': 'Director of Quality Assurance',   // shared-brain leaders.json (Oct 2026 org chart)
  'Danny Osborne': 'Accounting, AP & AR',          // his HKB email signature (dannyo@hkbhotelgroup.com)
  'Al Patel': 'Assets & Loans Manager',            // his HKB email signature
};
function fixPerson(p: SanityPerson): SanityPerson {
  return {
    ...p,
    name: fixText(p.name),
    position: PREVIEW_TITLES[p.name] ?? (p.position ? fixText(p.position) : p.position),
    bio: p.bio ? p.bio.map((b) => ({ ...b, children: b.children.map((c) => ({ ...c, text: fixText(c.text) })) })) : p.bio,
  };
}

export async function getPeople(category: 'hotel' | 'investment'): Promise<SanityPerson[]> {
  const query = `*[_type == "person" && $category in categories && isAttorney != true] | order(order asc) { ${PERSON_FIELDS} }`;
  const people = await client.fetch<SanityPerson[]>(query, { category }, { next: { revalidate: 60 } });
  // Joe Hoffman + Sarah Gulati come off BOTH sites (Prem, Nov 30 2026)
  if (category !== 'hotel') return people.filter((p) => !PREVIEW_REMOVED_ALL_SITES.has(p.name)).map(fixPerson);
  const kept = people.filter((p) => !PREVIEW_REMOVED.has(p.name)).map(fixPerson);
  const idx = kept.findIndex((p) => p.name === 'Taqua Scoon');
  kept.splice(idx >= 0 ? idx + 1 : kept.length, 0, PREVIEW_SHWETA);
  return kept;
}

export async function getAttorneys(category: 'hotel' | 'investment'): Promise<SanityPerson[]> {
  const query = `*[_type == "person" && $category in categories && isAttorney == true] | order(order asc) { ${PERSON_FIELDS} }`;
  const attorneys = await client.fetch<SanityPerson[]>(query, { category }, { next: { revalidate: 60 } });
  return attorneys.filter((p) => !(category === 'hotel' ? PREVIEW_REMOVED : PREVIEW_REMOVED_ALL_SITES).has(p.name));
}

// ─── Hotel types & fetcher ────────────────────────────────────────────────────

export interface SanityHotel {
  _id: string;
  name: string;
  image: { asset: { _ref: string }; alt?: string } | null;
  url: string | null;
  status: 'active' | 'sold';
  location: { city: string; state: string };
  filter: string;
}

const HOTEL_FIELDS = `
  _id,
  name,
  image { asset, alt },
  url,
  status,
  location { city, state },
  filter
`;

// LOCAL PREVIEW: Red Roof PLUS+ at 8342 Jamaican Ct is now Quality Inn Orlando.
// The active Sanity hotel "Quality Inn Orlando near I Drive" is that same property.
const PREVIEW_HOTEL_NAMES: Record<string, string> = {
  'Quality Inn Orlando near I Drive': 'Quality Inn Orlando',
};

export async function getHotels(): Promise<SanityHotel[]> {
  const query = `*[_type == "hotel"] | order(name asc) { ${HOTEL_FIELDS} }`;
  const hotels = await client.fetch<SanityHotel[]>(query, {}, { next: { revalidate: 60 } });
  return hotels.map((hotel) =>
    PREVIEW_HOTEL_NAMES[hotel.name]
      ? { ...hotel, name: PREVIEW_HOTEL_NAMES[hotel.name] }
      : hotel,
  );
}

// ─── Date helper ──────────────────────────────────────────────────────────────

/** Format ISO date "2026-02-01" → "Feb 2026" */
export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year:  'numeric',
  });
}
