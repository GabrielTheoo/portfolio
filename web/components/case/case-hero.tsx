import Link from "next/link";

import { Shell } from "@/components/ui/shell";

import type { Project } from "@/content/types";

/**
 * Case hero, after the reference's own.
 *
 * Two parts. A full-bleed band in the project's colour, carrying the
 * project name at a size that deliberately overruns both edges — the name
 * is not meant to fit, and clipping it is the effect. Then a two-column
 * intro: breadcrumb, title and meta on the left, a short lede on the
 * right, both on the project's ground rather than the site's.
 *
 * A project with no `brand` falls back to the site's own red, so a case
 * can be written before its colour has been decided.
 */
export function CaseHero({ project }: { project: Project }) {
  const title = `${project.title.lead} ${project.title.rest}`.trim();
  const bg = project.brand?.bg ?? "var(--color-accent)";
  const ink = project.brand?.ink ?? "#ffffff";

  return (
    <header data-topbar-band={ink} style={{ backgroundColor: bg, color: ink }}>
      {/* The name, overrunning the viewport on purpose. `clip` rather than
          `hidden` so no scroll container is created by the overflow. */}
      <div className="relative overflow-clip pb-8 pt-24 rail:pt-20">
        <p
          aria-hidden
          data-case-wordmark
          className="whitespace-nowrap text-center font-display font-light leading-[0.82] tracking-[-0.055em]"
          style={{ fontSize: "clamp(5rem, 19vw, 20rem)" }}
        >
          {title}
        </p>
      </div>

      {/* The intro sits on the same centred measure as the case body, so
          the title under the band lines up with everything below it. */}
      <div className="px-5 pb-20 pt-4 rail:px-10">
        <Shell className="grid gap-10 rail:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] rail:gap-20">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 font-mono text-meta font-medium"
            >
              <Link href="/#work" className="opacity-60 hover:opacity-100">
                Work
              </Link>
              <span aria-hidden className="opacity-40">
                ›
              </span>
              <span>{title}</span>
            </nav>

            <h1 className="font-display text-huge font-light">{title}</h1>

            <p className="mt-4 font-mono text-meta font-medium opacity-70">
              {project.category}, {project.year}
            </p>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 border-b pb-1 font-mono text-meta font-medium transition-opacity duration-[var(--duration-fast)] hover:opacity-70"
                style={{ borderColor: "currentColor" }}
              >
                {project.liveLabel ?? "Open the live product"}
                <span aria-hidden>↗</span>
              </a>
            ) : null}
          </div>

          <p className="text-lead font-light [text-wrap:balance] rail:pt-1">
            {project.summary}
          </p>
        </Shell>
      </div>
    </header>
  );
}
