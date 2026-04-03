"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

const lineReveal = {
  hidden: { scaleX: 0, opacity: 0 },
  show: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export default function NotFoundContent() {
  return (
    <main
      className="min-h-screen bg-hkb-black flex flex-col items-center justify-center px-6 py-16 relative"
      role="main"
      aria-label="404 — Page not found"
    >
      {/* Ambient gold radial glow */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 48%, rgba(197, 160, 89, 0.07) 0%, transparent 72%)",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center w-full max-w-[600px]"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Logo */}
        <motion.div variants={fadeUp} className="mb-10">
          <Image
            src="/hkb-main.png"
            alt="HKB Group"
            width={160}
            height={56}
            priority
            className="h-11 w-auto object-contain opacity-85"
          />
        </motion.div>

        {/* Gold accent divider */}
        <motion.div
          variants={lineReveal}
          className="w-10 h-px bg-hkb-gold mb-10"
          style={{ transformOrigin: "left" }}
          aria-hidden="true"
        />

        {/* 404 numeral */}
        <motion.span
          variants={fadeUp}
          className="font-display font-bold text-hkb-gold leading-none select-none"
          style={{ fontSize: "clamp(72px, 14vw, 136px)" }}
          aria-hidden="true"
        >
          404
        </motion.span>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="font-display font-bold text-hkb-white mt-5 mb-4"
          style={{ fontSize: "clamp(22px, 3.5vw, 34px)", lineHeight: 1.2 }}
        >
          Page Not Found
        </motion.h1>

        {/* Body copy */}
        <motion.p
          variants={fadeUp}
          className="font-sans text-hkb-text-body text-[15px] leading-[1.7] mb-12 max-w-[440px]"
        >
          The resource you are looking for might have been moved or is
          temporarily unavailable.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
        >
          {/* Primary — Investment Group */}
          <a
            href="https://hkbinvestmentgroup.com"
            className="inline-flex items-center justify-center px-8 py-[14px] border border-hkb-gold text-hkb-gold font-sans font-semibold text-[12px] tracking-[0.18em] uppercase transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:bg-hkb-gold hover:text-hkb-black focus:outline-none focus-visible:ring-2 focus-visible:ring-hkb-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hkb-black"
          >
            Return to HKB Investment Group
          </a>

          {/* Secondary — Hotel Group */}
          <a
            href="https://hkbhotelgroup.com"
            className="inline-flex items-center justify-center px-8 py-[14px] border border-hkb-border-light text-hkb-text-muted font-sans font-semibold text-[12px] tracking-[0.18em] uppercase transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:border-hkb-white hover:text-hkb-white focus:outline-none focus-visible:ring-2 focus-visible:ring-hkb-white focus-visible:ring-offset-2 focus-visible:ring-offset-hkb-black"
          >
            Visit HKB Hotel Group
          </a>
        </motion.div>
      </motion.div>
    </main>
  );
}
