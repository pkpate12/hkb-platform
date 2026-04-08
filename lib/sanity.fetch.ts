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
export async function getFeaturedPost(page?: 'hotel' | 'investment'): Promise<SanityPost | null> {
  const pageFilter = page ? ` && $page in page` : '';
  const query = `*[_type == "post" && isFeatured == true${pageFilter}] | order(order asc, publishedDate desc) [0] { ${POST_FIELDS} }`;
  const params = page ? { page } : {};
  return client.fetch<SanityPost | null>(query, params, { next: { revalidate: 60 } });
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
  return client.fetch<SanityPost[]>(query, params, { next: { revalidate: 60 } });
}

/**
 * Fetch the 3 most recent posts excluding the one currently being read.
 */
export async function getRelatedPosts(currentSlug: string): Promise<SanityPost[]> {
  const query = `*[_type == "post" && slug.current != $currentSlug] | order(publishedDate desc) [0...3] { ${POST_FIELDS} }`;
  return client.fetch<SanityPost[]>(query, { currentSlug }, { next: { revalidate: 60 } });
}

/**
 * Fetch a single post by slug (for article pages).
 * Returns null when not found so the page can call notFound().
 */
export async function getPost(slug: string): Promise<SanityPost | null> {
  const query = `*[_type == "post" && slug.current == $slug][0] { ${POST_FIELDS} }`;
  return client.fetch<SanityPost | null>(query, { slug }, { next: { revalidate: 60 } });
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

export async function getPeople(category: 'hotel' | 'investment'): Promise<SanityPerson[]> {
  const query = `*[_type == "person" && $category in categories && isAttorney != true] | order(order asc) { ${PERSON_FIELDS} }`;
  return client.fetch<SanityPerson[]>(query, { category }, { next: { revalidate: 60 } });
}

export async function getAttorneys(category: 'hotel' | 'investment'): Promise<SanityPerson[]> {
  const query = `*[_type == "person" && $category in categories && isAttorney == true] | order(order asc) { ${PERSON_FIELDS} }`;
  return client.fetch<SanityPerson[]>(query, { category }, { next: { revalidate: 60 } });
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

export async function getHotels(): Promise<SanityHotel[]> {
  const query = `*[_type == "hotel"] | order(name asc) { ${HOTEL_FIELDS} }`;
  return client.fetch<SanityHotel[]>(query, {}, { next: { revalidate: 60 } });
}

// ─── Date helper ──────────────────────────────────────────────────────────────

/** Format ISO date "2026-02-01" → "Feb 2026" */
export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    year:  'numeric',
  });
}
