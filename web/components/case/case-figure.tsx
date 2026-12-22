import Image from "next/image";

import type { Media } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * One screen, then one line saying what is on it.
 *
 * The reference's case pages are mostly figures: a screen at full column
 * width and a caption in the pattern "<which screen> — <what is in it>".
 * The caption is the whole argument for the figure being there, so a
 * figure without one is a decoration and should not be used.
 *
 * `width` picks the frame: `wide` for 16:9 product screens, `tall` for
 * portrait documentation pages, `half` for two side by side.
 */
export function CaseFigure({
  item,
  width = "wide",
  priority = false,
  className,
}: {
  item: Media;
  width?: "wide" | "tall" | "half";
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-md)] bg-white/[0.03] ring-1 ring-white/10",
          width === "tall" ? "aspect-[4/5]" : "aspect-[16/9]",
        )}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={
            width === "half"
              ? "(max-width: 1152px) 100vw, 31rem"
              : "(max-width: 1152px) 100vw, 62rem"
          }
          priority={priority}
          className="object-cover object-top"
        />
      </div>

      {item.caption ? (
        <figcaption className="mt-3 font-mono text-meta font-medium text-ink-muted">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Several figures stacked at column width, the reference's default run. */
export function CaseFigures({
  items,
  className,
}: {
  items: Media[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-12", className)}>
      {items.map((item) => (
        <CaseFigure key={item.src} item={item} />
      ))}
    </div>
  );
}
