import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Enables global-not-found.tsx — a layout-bypassing 404 page for
    // unmatched routes. Introduced in Next.js 15.4 (stable in v16).
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
