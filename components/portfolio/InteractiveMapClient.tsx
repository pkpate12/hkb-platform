'use client';

// next/dynamic with ssr:false must live inside a Client Component boundary —
// it cannot be called from a Server Component (the portfolio page).
// This wrapper is the Client Component that owns the dynamic import.
import dynamic from 'next/dynamic';

const InteractiveMap = dynamic(
  () => import('@/components/portfolio/InteractiveMap'),
  { ssr: false },
);

export default function InteractiveMapClient() {
  return <InteractiveMap />;
}
