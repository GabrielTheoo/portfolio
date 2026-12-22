import Image from "next/image";

import { Shell } from "@/components/ui/shell";
import { about } from "@/content/about";
import { profile } from "@/content/profile";

/**
 * About, after the reference's own.
 *
 * One statement set large in weight 300 with tight negative tracking,
 * and the portrait dropped inline as a round chip inside the sentence —
 * the face arrives where the name does, rather than as a photo in a
 * column beside three paragraphs.
 *
 * What the old version carried in supporting paragraphs and a facts grid
 * is either already visible in the work or belongs in the experience list
 * below. The reference's About is one idea long, and that is the point.
 */
export function About() {
  return (
    <section id="about" className="px-5 py-[var(--section-gap)] rail:px-10">
      <Shell>
        <h2 className="mb-10 font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
          {about.eyebrow}
        </h2>

        <p className="max-w-[60rem] font-display text-[clamp(1.75rem,3.4vw,2.72rem)] font-light leading-[1.02] tracking-[-0.038em] text-ink">
          {"I'm "}
          {profile.shortName}
          <span className="relative mx-2 inline-block size-[0.78em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
            <Image
              src={about.portrait.src}
              alt={about.portrait.alt}
              fill
              sizes="64px"
              className="object-cover"
            />
          </span>
          {about.statement}
        </p>
      </Shell>
    </section>
  );
}
