"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { NAV_ITEMS } from "@/content/nav";
import { profile } from "@/content/profile";

/**
 * Top bar, after the reference's own.
 *
 * Fixed, 50px tall, no background: it sits over whatever is beneath it.
 * Wordmark left, nav right, and each nav item carries a superscript count
 * of what is behind it — `work (7)` tells you how much work there is
 * before you click.
 *
 * This replaces the fixed left rail the site used to carry, which came
 * from a different reference and took 237px of every viewport with it.
 *
 * Colour is not fixed, because what is under the bar is not. It watches
 * the band at the top of the page — the hero here, the brand-coloured
 * header on a case — and takes that band's own ink while it is covering
 * the bar. SellScout's header is lime with near-black type; a bar hard-
 * coded to white type vanishes on it. Past the band it reverts to white
 * on a scrim, because project covers run to the gutter and white type on
 * a photograph is not legible either.
 */
export function TopBar({ counts }: { counts?: Record<string, number> }) {
  const [ink, setInk] = useState<string | null>(null);
  const [past, setPast] = useState(false);

  useEffect(() => {
    const read = () => {
      const band = document.querySelector<HTMLElement>("[data-topbar-band]");
      // 50px is the bar's own height: the band stops being "under" it
      // once its bottom edge passes that line.
      const covering = !!band && band.getBoundingClientRect().bottom > 50;
      setPast(!covering);
      setInk(covering ? (band?.dataset.topbarBand || null) : null);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <header
      style={ink ? { color: ink } : undefined}
      className={
        "fixed inset-x-0 top-0 z-40 flex h-[50px] items-center justify-between px-5 transition-[background-color] duration-[var(--duration-mid)] ease-[var(--ease-ui)] rail:px-10 " +
        (ink ? "" : "text-ink ") +
        (past ? "bg-page/80 backdrop-blur-md" : "bg-transparent")
      }
    >
      <Link
        href="/"
        aria-label={`${profile.name}, back to top`}
        className="font-display text-[1.125rem] font-medium leading-none tracking-[-0.03em]"
      >
        {profile.shortName}
        <span className={ink ? "opacity-60" : "text-accent"}>.</span>
      </Link>

      {/* On a phone the four labels and the wordmark compete for 375px, so
          the counts come off and the gaps tighten. The nav itself stays:
          four sections do not need a menu button. */}
      <nav aria-label="Main" className="flex items-center gap-3.5 rail:gap-7">
        {NAV_ITEMS.filter((item) => item.id !== "top").map((item) => {
          const count = counts?.[item.id];
          return (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className="text-[0.8125rem] font-normal leading-none tracking-[-0.01em] transition-opacity duration-[var(--duration-fast)] hover:opacity-60 rail:text-[1.125rem]"
            >
              {item.label}
              {count ? (
                <sup className="ml-0.5 hidden text-[0.625rem] opacity-60 rail:inline">
                  ({count})
                </sup>
              ) : null}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
