import { cn } from "@/lib/utils";

/**
 * Meta label.
 *
 * The reference has no eyebrow pills: small type is set in the mono at
 * 13px/500, plain, with no outline and no chip. Keeping the old component
 * name means call sites don't all have to change, but the rendered thing
 * is a mono label now, not a pill.
 */
export function LabelPill({
  children,
  className,
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-block font-mono text-meta font-medium uppercase tracking-[0.02em]",
        tone === "accent" ? "text-accent" : "text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Numbered section marker: `01 — Context`, then a hairline across the
 * remaining width. The reference opens every case section this way, and
 * that is what gives a long case page its spine.
 */
export function SectionMarker({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="shrink-0 font-mono text-meta font-medium text-accent">
        {index}
      </span>
      <span className="shrink-0 font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
        {label}
      </span>
      <span className="h-px flex-1 bg-rule" aria-hidden />
    </div>
  );
}
