"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PLAIN_HKB } from "@/lib/logo";

/**
 * First-visit HKB mark intro.
 *
 * Mounts only after hydration, over a page that has already rendered, so it
 * does not block LCP or shift layout. The plain HKB logo faces the viewer
 * dead-on (no tilt). Stacked Steel Blue / Dark Navy slabs give it thickness,
 * then collapse so the face is flat before it lands on the navbar mark.
 *
 * The flying element is sized and placed on the navbar logo's box and moved
 * with translate and scale only. At rest the transform is identity, so the
 * last frame occupies the same rectangle as [data-hkb-nav-logo].
 *
 * Once per browser via localStorage. ?intro=1 plays it again.
 * prefers-reduced-motion gets a short fade with no travel.
 */

const STORAGE_KEY = "hkb-intro-seen";
/** Keep in sync with the flight/shade durations in globals.css. */
const FULL_MS = 2600;
const REDUCED_MS = 850;
/** Front slab is Steel Blue, back slab is Dark Navy, with Navy in between. */
const SLABS = 11;

function slabColor(index: number) {
  const t = index / (SLABS - 1);
  const mix = (a: number[], b: number[], u: number) =>
    a.map((channel, i) => Math.round(channel + (b[i] - channel) * u));
  const steel = [0x4e, 0x7f, 0xa0];
  const navy = [0x04, 0x4b, 0x7f];
  const dark = [0x0e, 0x27, 0x45];
  const rgb = t < 0.4 ? mix(steel, navy, t / 0.4) : mix(navy, dark, (t - 0.4) / 0.6);
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

type Phase = "pending" | "full" | "reduced" | "closed";

function heroScale(rect: DOMRect) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const wide = vw >= 768;
  const desired = Math.min(vw * (wide ? 0.4 : 0.7), wide ? 500 : 320);
  let scale = desired / rect.width;
  scale = Math.min(scale, (vh * 0.38) / rect.height);
  const peak = scale * 1.055 * rect.width;
  const maxW = vw - (wide ? 96 : 40);
  if (peak > maxW) scale *= maxW / peak;
  return Math.max(1.45, scale);
}

export default function LogoIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("pending");
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const dismissRef = useRef<(how: "end" | "skip") => void>(() => {});

  useEffect(() => {
    if (phase !== "pending") return;
    if (pathname?.startsWith("/admin")) return;

    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    const force = new URLSearchParams(window.location.search).get("intro") === "1";
    if (!force && seen) {
      setPhase("closed");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(reduced ? "reduced" : "full");
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== "full" && phase !== "reduced") return;

    let cancelled = false;
    let closed = false;
    const site = document.getElementById("hkb-site");
    site?.setAttribute("inert", "");

    const remember = () => {
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* private mode: the visit simply is not remembered */
      }
    };

    const close = (how: "end" | "skip") => {
      if (cancelled || closed) return;
      closed = true;
      remember();
      delete document.documentElement.dataset.hkbIntro;
      site?.removeAttribute("inert");

      if (how === "end" && phase === "full" && logoRef.current) {
        const logo = logoRef.current;
        logo.style.transition = "none";
        logo.style.animation = "none";
        logo.style.transform = "none";
        logo.style.visibility = "hidden";
      }

      if (how === "skip") {
        const stage = rootRef.current;
        const fade = (el: HTMLElement | null) => {
          if (!el) return;
          const computed = getComputedStyle(el);
          el.style.animation = "none";
          el.style.transition = "none";
          el.style.opacity = computed.opacity;
          if (computed.transform && computed.transform !== "none") {
            el.style.transform = computed.transform;
          }
        };
        logoRef.current?.querySelectorAll<HTMLElement>(".hkb-intro-slab, .hkb-intro-bevel, .hkb-intro-cast").forEach((layer) => {
          layer.style.animation = "none";
          layer.style.opacity = "0";
        });
        fade(logoRef.current);
        fade(stage?.querySelector<HTMLElement>(".hkb-intro-overlay") ?? null);
        fade(stage?.querySelector<HTMLElement>(".hkb-intro-glow") ?? null);
        // Commit the frozen frame, then fade. A single style change would skip the transition.
        if (stage) void stage.offsetWidth;
        const release = (el: HTMLElement | null) => {
          if (!el) return;
          el.style.transition = "opacity 160ms ease";
          el.style.opacity = "0";
        };
        release(logoRef.current);
        release(stage?.querySelector<HTMLElement>(".hkb-intro-overlay") ?? null);
        release(stage?.querySelector<HTMLElement>(".hkb-intro-glow") ?? null);
        window.setTimeout(() => {
          if (!cancelled) setPhase("closed");
        }, 170);
        return;
      }

      setPhase("closed");
    };

    dismissRef.current = (how) => close(how);

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      close("skip");
    };
    const blockScroll = (event: Event) => event.preventDefault();
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });

    const onEnd = (event: AnimationEvent) => {
      if (event.animationName !== "hkb-intro-flight" && event.animationName !== "hkb-intro-fade") return;
      close("end");
    };
    const root = rootRef.current;
    root?.addEventListener("animationend", onEnd);

    let safety = 0;
    let readyFrame = 0;

    if (phase === "full") {
      document.documentElement.dataset.hkbIntro = "on";

      const start = async () => {
        const logo = logoRef.current;
        const stage = rootRef.current;
        const img = logo?.querySelector("img");
        if (img && !img.complete) {
          await Promise.race([
            img.decode().catch(() => undefined),
            new Promise((resolve) => window.setTimeout(resolve, 350)),
          ]);
        }
        if (cancelled || !logo || !stage) return;

        let nav: HTMLElement | null = null;
        let rect: DOMRect | null = null;
        for (let attempt = 0; attempt < 12; attempt++) {
          nav = document.querySelector<HTMLElement>("[data-hkb-nav-logo]");
          rect = nav?.getBoundingClientRect() ?? null;
          if (rect && rect.width > 8 && rect.height > 8) break;
          await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
        }
        if (cancelled || !nav || !rect || rect.width < 8) {
          delete document.documentElement.dataset.hkbIntro;
          close("end");
          return;
        }

        const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
        const dy = window.innerHeight * 0.46 - (rect.top + rect.height / 2);
        stage.style.setProperty("--hkb-x", `${dx}px`);
        stage.style.setProperty("--hkb-y", `${dy}px`);
        stage.style.setProperty("--hkb-s", heroScale(rect).toFixed(4));
        stage.style.setProperty("--hkb-left", `${rect.left}px`);
        stage.style.setProperty("--hkb-top", `${rect.top}px`);
        stage.style.setProperty("--hkb-w", `${rect.width}px`);
        stage.style.setProperty("--hkb-h", `${rect.height}px`);
        logo.classList.toggle("is-sky", Boolean(nav.closest(".hkb-nav-sky")));

        readyFrame = requestAnimationFrame(() => {
          if (cancelled) return;
          stage.classList.add("is-ready");
          skipBtnRef.current?.focus({ preventScroll: true });
        });
      };

      void start();
      safety = window.setTimeout(() => close("end"), FULL_MS + 900);
    } else {
      root?.classList.add("is-ready");
      skipBtnRef.current?.focus({ preventScroll: true });
      safety = window.setTimeout(() => close("end"), REDUCED_MS + 700);
    }

    return () => {
      cancelled = true;
      dismissRef.current = () => {};
      window.clearTimeout(safety);
      cancelAnimationFrame(readyFrame);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      root?.removeEventListener("animationend", onEnd);
      delete document.documentElement.dataset.hkbIntro;
      site?.removeAttribute("inert");
    };
  }, [phase]);

  if (phase !== "full" && phase !== "reduced") return null;

  const mask = { ["--logo-mask" as string]: `url("${PLAIN_HKB.src}")` };

  return (
    <div
      ref={rootRef}
      className={`hkb-intro${phase === "reduced" ? " is-reduced" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="HKB"
      onClick={() => dismissRef.current("skip")}
    >
      <div className="hkb-intro-overlay">
        {phase === "reduced" && (
          <img
            className="hkb-intro-reduced-logo"
            src={PLAIN_HKB.src}
            alt=""
            width={900}
            height={397}
            draggable={false}
          />
        )}
      </div>
      {phase === "full" && <div className="hkb-intro-glow" aria-hidden="true" />}
      {phase === "full" && (
        <div className="hkb-intro-stage">
          <div ref={logoRef} className="hkb-intro-logo" style={mask} aria-hidden="true">
            <div className="hkb-intro-cast" />
            {Array.from({ length: SLABS }, (_, index) => (
              <span
                key={index}
                className="hkb-intro-slab"
                style={{
                  ["--i" as string]: String(index),
                  background: slabColor(index),
                }}
              />
            ))}
            <span className="hkb-intro-bevel" />
            <span className="hkb-intro-face hkb-logo3d">
              <img src={PLAIN_HKB.src} alt="" width={900} height={397} draggable={false} />
            </span>
          </div>
        </div>
      )}
      <button
        ref={skipBtnRef}
        type="button"
        className="hkb-intro-skip"
        onClick={(event) => {
          event.stopPropagation();
          dismissRef.current("skip");
        }}
      >
        Skip
      </button>
    </div>
  );
}
