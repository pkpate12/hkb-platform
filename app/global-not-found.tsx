/**
 * global-not-found.tsx
 *
 * Handles all 404s at the routing level — before the root layout renders —
 * so the Navbar and Footer are intentionally absent. This keeps the page clean
 * and contextual navigation is instead surfaced via the two CTA buttons.
 *
 * Requires `experimental.globalNotFound: true` in next.config.ts.
 * Must return a full HTML document (html + body) and import all styles/fonts
 * itself since the root layout is bypassed.
 */

import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import NotFoundContent from "./not-found-content";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Page Not Found — HKB Group",
  description:
    "The resource you are looking for might have been moved or is temporarily unavailable.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable}`}
    >
      <body>
        <NotFoundContent />
      </body>
    </html>
  );
}
