"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import type { gsap as GsapType } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

type Engine = {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
  lenis: Lenis;
};

/**
 * Smooth scroll + scroll-reveal.
 *
 * Split into two effects on purpose. This component lives in the root
 * layout, which survives client-side navigation, so a single mount-once
 * effect left every scene bound to the DOM of whichever page happened to
 * load first. Coming back to the home page from a case study, the new
 * elements never got their tweens while `.reveal-ready` still held them at
 * opacity 0 — the page rendered blank and scrolling appeared frozen.
 *
 * So: Lenis and the ticker are created once and kept, while the GSAP
 * scenes are torn down and rebuilt on every route change.
 */
export function MotionProvider() {
  const pathname = usePathname();
  const engineRef = useRef<Engine | null>(null);
  const [ready, setReady] = useState(false);

  // ── Engine: created once, lives for the session ──
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let killed = false;
    let teardown: (() => void) | null = null;

    (async () => {
      const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (killed) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new LenisCtor({
        // A long-ish duration with a steep ease-out is what reads as "soft":
        // the scroll leaves the wheel quickly and settles slowly, instead of
        // gliding at a constant rate the whole way.
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        // Touch is left alone: phones already have momentum scrolling, and
        // hijacking it makes the page feel detached from the finger.
        syncTouch: false,
      });

      // Drive Lenis from GSAP's ticker so scroll position and tweens are
      // read on the same frame; otherwise ScrollTrigger lags a frame behind.
      const onTick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", ScrollTrigger.update);

      // In-page anchors: the browser would jump these instantly, since the
      // CSS smooth behaviour is gone and Lenis does not intercept clicks by
      // itself. Delegated at the document so it covers links rendered later.
      const onAnchorClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;

        const link = (event.target as Element | null)?.closest?.("a");
        if (!link) return;

        const href = link.getAttribute("href");
        if (!href || !href.includes("#")) return;

        const url = new URL(href, window.location.href);
        // Only same-document hashes; let real navigations through.
        if (url.pathname !== window.location.pathname) return;
        if (url.origin !== window.location.origin) return;

        const id = url.hash.slice(1);
        const target = id ? document.getElementById(id) : null;
        if (!id || !target) return;

        event.preventDefault();
        // The fixed top bar only exists below the rail breakpoint; above it
        // the rail is a left column and needs no vertical allowance.
        const offset = window.matchMedia("(min-width: 72rem)").matches ? 0 : -72;
        lenis.scrollTo(target, { offset, duration: 1.4 });
        history.pushState(null, "", url.hash);
      };

      document.addEventListener("click", onAnchorClick);

      // Mark the document so the CSS can hide reveal targets. Done only
      // now, after GSAP is confirmed loaded, so a failed import can never
      // leave content stuck at opacity 0.
      document.documentElement.classList.add("reveal-ready");

      engineRef.current = { gsap, ScrollTrigger, lenis };
      setReady(true);

      teardown = () => {
        document.removeEventListener("click", onAnchorClick);
        gsap.ticker.remove(onTick);
        document.documentElement.classList.remove("reveal-ready");
        lenis.destroy();
        engineRef.current = null;
      };
    })();

    return () => {
      killed = true;
      teardown?.();
    };
  }, []);

  // ── Scenes: rebuilt for the DOM of each route ──
  useEffect(() => {
    const engine = engineRef.current;
    if (!ready || !engine) return;

    const { gsap, ScrollTrigger, lenis } = engine;

    const ctx = gsap.context(() => {
      // ── Hero handoff ──
      // Scrubbed across the hero's scroll length: the copy fades and lifts
      // away while the rail cards assemble in, so the hero visibly hands
      // over to the rest of the page.
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const heroFades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
      const railBreakpoint = window.matchMedia("(min-width: 72rem)").matches;

      // The hero clears as you scroll off it.
      //
      // The reference drives this off its own scroll position: the
      // wordmark lifts and fades while the field behind it stays, so the
      // page empties out rather than simply scrolling away. Scrubbed, so
      // it tracks the scroll instead of running on a trigger.
      //
      // This used to be half of a handoff to the fixed left rail, keyed
      // `top top` → `bottom bottom` across a hero that was 175svh tall to
      // give that handoff room. The rail is gone and the hero is one
      // viewport, so those two points resolved to the same scroll offset:
      // a zero-length range, and no fade at all. `bottom top` is the one
      // viewport of travel the hero actually has.
      if (hero) {
        gsap.to(heroFades, {
          opacity: 0,
          y: -90,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }

      // Masked line reveals for display headings.
      //
      // fromTo, never from: the CSS parks these at opacity 0, and `from`
      // reads the *current* value as its destination — so it animated
      // 0 → 0 and the whole page stayed blank. The end state has to be
      // stated explicitly.
      gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset.revealIndex ?? 0) * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // Everything else fades up, staggered by its group.
      gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: (i % 4) * 0.06,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      // Project rows drift sideways as they pass.
      //
      // The reference gives each row its own translate3d at its own rate,
      // which is what stops the list reading as a stack of identical
      // cards — they arrive at slightly different moments. `data-drift`
      // carries the direction (+1 / -1) and the row's own travel is a
      // fraction of the viewport, so it never opens a horizontal
      // scrollbar on the document.
      //
      // Replaces the pinned sideways gallery that used to live here: it
      // hid most of the work behind an interaction, and on a trackpad it
      // fought the user's own scrolling.
      if (railBreakpoint) {
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((row) => {
          const dir = Number(row.dataset.drift ?? 1) || 1;
          const travel = Math.min(90, window.innerWidth * 0.06) * dir;
          gsap.fromTo(
            row,
            { x: travel },
            {
              x: -travel,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }

      // Experience rows reveal in sequence rather than together: the
      // reference staggers them off the list's own entrance, so the
      // shape of a career assembles instead of appearing.
      const rows = gsap.utils.toArray<HTMLElement>("[data-reveal-row]");
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            delay: Number(row.dataset.revealRow ?? 0) * 0.07,
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          },
        );
      });
    });

    // The new document is a different height, and Lenis caches its
    // dimensions — without this the wheel maps onto the old page's extent
    // and the scroll runs out early.
    lenis.resize();
    ScrollTrigger.refresh();

    // Fonts and images settle a frame or two after the route paints, which
    // moves every trigger start. Refresh once more after that.
    const settle = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(settle);
      // revert() kills this route's triggers and strips the inline styles
      // GSAP wrote, so the next route starts from the stylesheet.
      ctx.revert();
    };
  }, [pathname, ready]);

  return null;
}
