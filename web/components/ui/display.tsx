import { cn } from "@/lib/utils";

type Size = "mega" | "huge" | "display" | "item" | "card";

/**
 * Weight carries as much of the reference's voice as size does: it sets
 * display type at 300 and lets the negative tracking do the work, so the
 * same words at 700 would read like a different site.
 */
const SIZES: Record<Size, string> = {
  mega: "text-mega font-light",
  huge: "text-huge font-light",
  display: "text-display font-light",
  item: "text-item font-normal",
  card: "text-title font-normal",
};

/**
 * Display heading.
 *
 * Splits on `\n` so the line breaks are the ones the copy was written
 * for, and wraps each line in an overflow-hidden band whose inner span is
 * the reveal target — that gives GSAP a mask to slide lines up from, the
 * effect the reference gets out of SplitText.
 */
export function Display({
  text,
  as: Tag = "h2",
  size = "display",
  className,
  reveal = true,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  size?: Size;
  className?: string;
  reveal?: boolean;
}) {
  const lines = text.split("\n");

  return (
    <Tag
      className={cn("font-display text-ink", SIZES[size], className)}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span
            className="block"
            data-reveal={reveal ? "line" : undefined}
            data-reveal-index={i}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
