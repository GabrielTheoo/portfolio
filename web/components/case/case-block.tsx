import { LabelPill } from "@/components/ui/label-pill";
import { Shell } from "@/components/ui/shell";
import { cn } from "@/lib/utils";

/**
 * Splits a heading on `\n` so display type breaks where it was written to.
 */
export function DisplayHeading({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-display font-light leading-[0.95] tracking-[-0.03em] text-ink",
        className ?? "text-[clamp(1.75rem,3vw,2.75rem)]",
      )}
    >
      {text.split("\n").map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </h2>
  );
}

/**
 * One block of a case page.
 *
 * Every block sits on the same two-column spine: a narrow label column
 * carrying the eyebrow, the heading and any intro, and a wide content
 * column carrying the thing itself. That one rule is what holds a long
 * page of otherwise unrelated blocks — prose, swatches, galleries, stat
 * cards — together, and it is what the left-aligned version was missing
 * once the rail stopped supplying a left margin.
 *
 * The label column sticks while its content scrolls past, so on a tall
 * block the reader never loses what they are looking at. Below the rail
 * breakpoint the two columns simply stack.
 */
export function CaseBlock({
  eyebrow,
  heading,
  intro,
  children,
  className,
  /** Drops the label column and runs the content the full measure. */
  full,
  tone = "page",
}: {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  children?: React.ReactNode;
  className?: string;
  full?: boolean;
  tone?: "page" | "card";
}) {
  const head = eyebrow || heading || intro;

  return (
    <section
      className={cn(
        "px-5 py-20 rail:px-10 rail:py-[var(--section-gap)]",
        tone === "card" ? "bg-card" : "bg-page",
        className,
      )}
    >
      <Shell>
        {full || !head ? (
          <>
            {head ? <BlockHead {...{ eyebrow, heading, intro }} /> : null}
            {children}
          </>
        ) : (
          <div className="grid gap-y-0 rail:grid-cols-[minmax(0,var(--case-label))_minmax(0,1fr)] rail:gap-x-16">
            <div className="rail:sticky rail:top-[5.5rem] rail:self-start">
              <BlockHead {...{ eyebrow, heading, intro }} />
            </div>
            <div className="min-w-0">{children}</div>
          </div>
        )}
      </Shell>
    </section>
  );
}

function BlockHead({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow?: string;
  heading?: string;
  intro?: string;
}) {
  return (
    <div className="mb-10 rail:mb-0">
      {eyebrow ? (
        <div className="mb-5">
          <LabelPill tone="accent">{eyebrow}</LabelPill>
        </div>
      ) : null}
      {heading ? <DisplayHeading text={heading} /> : null}
      {intro ? (
        <p className="mt-5 text-sm font-normal leading-relaxed text-ink-80">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
