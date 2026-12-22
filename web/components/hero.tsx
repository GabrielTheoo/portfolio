import { ShaderBackground } from "@/components/ui/hero-shader";
import { LocalClock } from "@/components/ui/local-clock";
import { hero, profile } from "@/content/profile";

/**
 * Hero, after the reference's own.
 *
 * Three layers. A red field at the back; the name set so large it runs
 * off both edges, clipped rather than fitted — the word is the image, and
 * reading all of it is not the point; and a bottom row carrying the only
 * sentence above the fold, with the local time and availability opposite.
 *
 * The hero this replaces stacked an eyebrow, a three-line headline, a
 * subhead and two buttons: four messages competing for the space the
 * reference gives to one.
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

      {/* The name, overrunning the viewport on purpose. aria-hidden
          because the page's accessible name is the h1 below it. */}
      <div
        aria-hidden
        data-hero-fade
        className="pointer-events-none relative z-10 flex justify-center"
      >
        <span
          className="whitespace-nowrap font-display font-light leading-[0.78] tracking-[-0.055em] text-ink"
          style={{ fontSize: "clamp(8rem, 34vw, 34rem)" }}
        >
          {profile.shortName}
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-8 px-5 pb-10 pt-8 rail:flex-row rail:items-end rail:justify-between rail:px-10 rail:pb-12">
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
