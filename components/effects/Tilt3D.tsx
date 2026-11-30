"use client";

import { useEffect } from "react";

/**
 * LOCAL PREVIEW — CSS 3D tilt for every [data-tilt] element (ported from /workspace/hkb-site/src/main.js).
 * Delegated listeners, so tiles rendered later (modals, client lists) work without wiring.
 */
export default function Tilt3D() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !fine) return; // touch / coarse pointers and reduced-motion users: no listeners at all

    let current: HTMLElement | null = null;
    const reset = (el: HTMLElement) => { el.classList.remove("is-tilting"); el.style.transform = ""; };

    let raf = 0;
    let last: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (last) apply(last); });
    };
    const apply = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (current && current !== card) reset(current);
      current = card;
      if (!card) return;
      const max = Number(card.dataset.tilt) || 7;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.classList.add("is-tilting");
      card.style.transform = `rotateY(${((px - 0.5) * 2 * max).toFixed(2)}deg) rotateX(${((0.5 - py) * 2 * max).toFixed(2)}deg) translateZ(10px)`;
      card.style.setProperty("--gx", `${px * 100}%`);
      card.style.setProperty("--gy", `${py * 100}%`);
    };
    const onLeave = () => { if (current) reset(current); current = null; };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
