/**
 * Public Sanity read identifiers.
 *
 * Vercel sets these for Production only. Preview deployments leave them unset,
 * so fall back to the same project and dataset already shipped in the live
 * site's client bundle. These values are read-only and public.
 */
export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'snzr41v3';

export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
