import Image from "next/image";
import Link from "next/link";

import { Shell } from "@/components/ui/shell";
import { projects, work } from "@/content/projects";

/**
 * Work index, after the reference's own.
 *
 * Each project is a row: a narrow meta column (title, category, year)
 * right-aligned against a wide 16:9 card. Rows alternate which side the
 * card sits on, and each one drifts horizontally as you scroll — the
 * `data-drift` hook the motion provider reads, with a per-row rate so
 * they never move as a block.
 *
 * The strip this replaces pinned the viewport and scrolled sideways,
 * which hid most of the work behind an interaction. Here every project is
 * on the page and scrolling is just scrolling.
 */
export function Work() {
  return (
    // overflow-clip, because the drift below moves each row past the
    // gutter on purpose. Without it those few pixels extend the document
    // and the whole page gains a horizontal scrollbar.
    <section
      id="work"
      className="overflow-clip px-5 py-[var(--section-gap)] rail:px-10"
    >
      <Shell>
        <div className="mb-16 flex items-end justify-between gap-6">
          <h2 className="text-huge font-light text-ink">
            {work.heading.split("\n")[0]}
          </h2>

          <Link
            href="#contact"
            className="shrink-0 font-mono text-meta font-medium text-ink-80 transition-opacity duration-[var(--duration-fast)] hover:opacity-60"
          >
            {projects.length} projects ↓
          </Link>
        </div>

        <ul className="space-y-20 rail:space-y-[7rem]">
          {projects.map((project, i) => {
            const title = `${project.title.lead} ${project.title.rest}`.trim();
            const flip = i % 2 === 1;

            return (
              <li
                key={project.slug}
                data-drift={flip ? "-1" : "1"}
                className={
                  "flex flex-col gap-5 rail:items-center rail:justify-center rail:gap-10 " +
                  (flip ? "rail:flex-row-reverse" : "rail:flex-row")
                }
              >
                {/* Meta column: narrow, and aligned towards the card. */}
                <div
                  className={
                    "shrink-0 rail:w-[14rem] " +
                    (flip ? "rail:text-left" : "rail:text-right")
                  }
                >
                  <h3 className="text-[1.125rem] font-normal tracking-[-0.01em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-1 font-mono text-meta font-medium text-ink-muted">
                    {project.category}
                  </p>
                  <p className="font-mono text-meta font-medium text-ink-muted">
                    {project.year}
                  </p>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`${title}: open project`}
                  className="group relative block aspect-[16/9] w-full overflow-clip rounded-[var(--radius-card)] bg-card rail:max-w-[60rem]"
                >
                  {/* One case leads with a video rather than a still. The
                    reference does the same on its own rows, and the frame
                    is identical either way. */}
                  {project.cover.kind === "video" ? (
                    <video
                      src={project.cover.src}
                      poster={project.cover.poster}
                      muted
                      loop
                      autoPlay
                      playsInline
                      aria-label={project.cover.alt}
                      className="size-full object-cover transition-transform duration-[var(--duration-enter)] ease-[var(--ease-ui)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(max-width: 1152px) 100vw, 60rem"
                      priority={i < 2}
                      className="object-cover transition-transform duration-[var(--duration-enter)] ease-[var(--ease-ui)] group-hover:scale-[1.03]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </Shell>
    </section>
  );
}
