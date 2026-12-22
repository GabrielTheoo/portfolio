import { ShaderBackground } from "@/components/ui/hero-shader";
import { LocalClock } from "@/components/ui/local-clock";
import { hero, profile } from "@/content/profile";

/** Inline turbulence, same one the ambient backdrop uses. A few hundred
 *  bytes, and no network request for a tiling PNG. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Letterforms lit from the upper third and falling away to nothing at the
 *  foot, painted into the glyphs rather than over them. The reference's
 *  wordmark does this, and it is what keeps the word reading as part of
 *  the field instead of white type sitting on top of a gradient. */
const WORDMARK_FILL =
  "linear-gradient(to bottom, rgb(246 239 237 / 0.42) 0%, rgb(255 255 255 / 0.97) 26%, rgb(246 239 237 / 0.52) 60%, rgb(246 239 237 / 0.08) 88%, rgb(246 239 237 / 0) 100%)";

/**
 * Hero, after the reference's own.
 *
 * Four layers, back to front. A red field; the name set so large it runs
 * off both edges, clipped rather than fitted — the word is the image, and
 * reading all of it is not the point; a dark grainy mass rising from the
 * bottom that takes the letters' feet; and the only sentence above the
 * fold, with the local time and availability opposite.
 */
export function Hero() {
  return (
    <section
      id="top"
      data-hero
      data-topbar-band="var(--color-ink)"
      className="relative flex min-h-svh flex-col justify-end overflow-clip"
    >
      <ShaderBackground className="absolute inset-0" />

      {/* The name. Sized off the viewport with no upper bound, so it
          overruns both edges at every width — the bleed is the effect,
          not an accident of a long name. aria-hidden because the page's
          accessible name is the h1 below. */}
      <div
        aria-hidden
        data-hero-fade
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      >
        <span
          className="-translate-y-[4%] whitespace-nowrap font-gothic leading-[0.82] tracking-[-0.03em]"
          style={{
            fontSize: "max(7rem, 48vw)",
            backgroundImage: WORDMARK_FILL,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {profile.shortName}
        </span>
      </div>

      {/* The dissolve. In the reference the letters do not end on a
          baseline: a soft dark mass rises from the bottom and takes them,
          grainy along the boundary. Overlapping radial blobs give that
          edge its irregular silhouette — a single linear fade would read
          as a horizon line. Painted over the name, under the copy. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[72%]"
      >
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(66% 62% at 11% 101%, var(--color-page) 52%, transparent 86%)",
              "radial-gradient(48% 80% at 35% 106%, var(--color-page) 50%, transparent 84%)",
              "radial-gradient(60% 52% at 58% 98%, var(--color-page) 54%, transparent 85%)",
              "radial-gradient(54% 72% at 79% 104%, var(--color-page) 50%, transparent 84%)",
              "radial-gradient(62% 56% at 98% 99%, var(--color-page) 52%, transparent 85%)",
              "linear-gradient(to top, var(--color-page) 20%, transparent 64%)",
            ].join(","),
          }}
        />

        {/* Grain, carried only across the band where the mass is actually
            dissolving — on the solid part there is nothing to break up,
            and above it there is no mass to be grainy. */}
        <div
          className="absolute inset-0 opacity-[0.22] mix-blend-overlay"
          style={{
            backgroundImage: GRAIN,
            backgroundRepeat: "repeat",
            maskImage:
              "linear-gradient(to top, transparent 0%, #000 18%, #000 62%, transparent 96%)",
            WebkitMaskImage:
              "linear-gradient(to top, transparent 0%, #000 18%, #000 62%, transparent 96%)",
          }}
        />
      </div>

      <div className="relative z-30 flex flex-col gap-8 px-5 pb-10 pt-8 rail:flex-row rail:items-end rail:justify-between rail:px-10 rail:pb-12">
        <h1 className="max-w-[24ch] text-lead font-normal text-ink">
          {hero.sub}
        </h1>

        <div className="flex flex-col items-start gap-2 font-mono text-meta font-medium text-ink-80 rail:items-end">
          <LocalClock location={profile.location} />
          <p className="flex items-center gap-2">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {hero.eyebrow}
          </p>
        </div>
      </div>
    </section>
  );
}
