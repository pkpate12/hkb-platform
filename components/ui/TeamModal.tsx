"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { SanityBlock, SanitySpan } from "@/lib/sanity.fetch";

export interface TeamMember {
  name: string;
  role: string;
  src: string | null;
  alt: string;
  bio: SanityBlock[] | null;
  linkedIn?: string;
}

// ── Minimal Portable Text renderer ───────────────────────────────────────────
// Handles: normal paragraphs, em, strong, links — matches the person schema.
function renderSpan(span: SanitySpan, markDefs: SanityBlock['markDefs']) {
  let content: React.ReactNode = span.text;

  for (const mark of span.marks) {
    if (mark === 'em')     { content = <em key={mark}>{content}</em>; continue; }
    if (mark === 'strong') { content = <strong key={mark}>{content}</strong>; continue; }
    // Link annotation — look up the markDef by _key
    const def = markDefs?.find((d) => d._key === mark);
    if (def?._type === 'link' && def.href) {
      content = (
        <a key={mark} href={def.href} target="_blank" rel="noopener noreferrer"
          className="text-hkb-silver-light underline underline-offset-2 hover:opacity-80 transition-opacity">
          {content}
        </a>
      );
    }
  }
  return content;
}

function PortableTextBio({ blocks }: { blocks: SanityBlock[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block) => (
        <p key={block._key} className="font-sans font-normal text-[15px] md:text-[16px] leading-[1.8] text-hkb-text-body max-w-100">
          {block.children.map((span) => (
            <span key={span._key}>{renderSpan(span, block.markDefs)}</span>
          ))}
        </p>
      ))}
    </div>
  );
}

interface Props {
  member: TeamMember;
  memberIndex: number;
  totalMembers: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

// Chevron SVGs — 1px stroke, minimalist
function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M13 4l-6 6 6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TeamModal({ member, memberIndex, totalMembers, onClose, onPrev, onNext }: Props) {
  // Esc key to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  return (
    // Backdrop
    <motion.div
      className="fixed inset-0 z-200 flex items-center justify-center px-4 md:px-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Click-to-close scrim */}
      <div
        className="absolute inset-0 bg-[rgba(5,5,5,0.90)] backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Prev arrow — left edge of modal container ─────────────── */}
      <button
        onClick={onPrev}
        aria-label="Previous team member"
        className="absolute left-4 md:left-8 z-20 w-10 h-10 flex items-center justify-center border border-white/15 text-hkb-white/40 hover:text-hkb-white hover:border-white/40 transition-all duration-300"
      >
        <ChevronLeft />
      </button>

      {/* ── Modal container ───────────────────────────────────────── */}
      <motion.div
        /*
         * key changes on memberIndex so Framer Motion re-runs the enter
         * animation when navigating between members.
         */
        key={memberIndex}
        className="relative z-10 w-full max-w-225 grid grid-cols-1 lg:grid-cols-2 bg-[#080909] border border-white/8 overflow-hidden max-h-[90vh]"
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Close button — top-right of the container */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center text-hkb-white/30 hover:text-hkb-white transition-colors duration-300 text-[22px] leading-none"
        >
          ✕
        </button>

        {/* ── Left: Portrait ────────────────────────────────────────── */}
        <div className="relative aspect-3/4 lg:aspect-auto lg:min-h-130 overflow-hidden">
          {member.src ? (
            <>
              <Image
                src={member.src}
                alt={member.alt}
                fill
                priority
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover object-top"
              />
              {/* Right-edge fade into the dark content panel */}
              <div
                className="hidden lg:block absolute inset-y-0 right-0 w-20 pointer-events-none"
                style={{ background: "linear-gradient(to right, transparent, #080909)" }}
              />
            </>
          ) : (
            <div className="w-full h-full bg-[#111827] flex items-center justify-center">
              <span className="font-display font-bold text-[96px] leading-none text-hkb-silver select-none">
                {(member.name.trim().split(/\s+/)[0]?.[0] ?? '') +
                 (member.name.trim().split(/\s+/).at(-1)?.[0] ?? '')}
              </span>
            </div>
          )}
        </div>

        {/* ── Right: Info ───────────────────────────────────────────── */}
        <div className="flex flex-col px-8 md:px-10 pt-10 pb-8 min-h-0 max-h-[90vh] overflow-y-auto">
          {/* Role */}
          <p className="font-sans font-bold text-[11px] text-hkb-silver-light uppercase tracking-[0.25em] mb-5 shrink-0">
            {member.role}
          </p>

          {/* Name */}
          <h2 className="font-display font-bold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.01em] text-hkb-white mb-5 shrink-0">
            {member.name}
          </h2>

          {/* Gold rule */}
          <div className="w-8 h-0.5 bg-blue-accent mb-7 shrink-0" />

          {/* Bio */}
          {member.bio && member.bio.length > 0 && (
            <PortableTextBio blocks={member.bio} />
          )}

         
        </div>
      </motion.div>

      {/* ── Next arrow — right edge of modal container ────────────── */}
      <button
        onClick={onNext}
        aria-label="Next team member"
        className="absolute right-4 md:right-8 z-20 w-10 h-10 flex items-center justify-center border border-white/15 text-hkb-white/40 hover:text-hkb-white hover:border-white/40 transition-all duration-300"
      >
        <ChevronRight />
      </button>
    </motion.div>
  );
}
