import { NextStudioLayout } from 'next-sanity/studio';
import { metadata as studioMetadata, viewport as studioViewport } from 'next-sanity/studio';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  ...studioMetadata,
  title: 'HKB Studio',
};

export const viewport: Viewport = studioViewport as Viewport;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
      <NextStudioLayout>{children}</NextStudioLayout>
    </div>
  );
}
