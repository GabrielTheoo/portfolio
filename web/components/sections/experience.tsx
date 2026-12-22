import { Shell } from "@/components/ui/shell";
import { experience } from "@/content/experience";

/**
 * Experience, after the reference's own.
 *
 * A list, not a timeline. Each role is one row on a hairline: company on
 * the left, title and years on the right, and nothing else. Rows reveal
 * in sequence as the list comes into view — `data-reveal-row` with its
 * index, which the motion provider staggers.
 *
 * The résumé section this replaces printed every bullet of every job on
 * the home page. The full history still exists in the content and can
 * have its own page; what belongs here is the shape of a career, which
 * reads in about four seconds.
 */
export function Experience() {
  return (
    <section
      id="experience"
      className="px-5 py-[var(--section-gap)] rail:px-10"
    >
      <Shell>
        <h2 className="mb-12 text-huge font-light text-accent">
          {experience.heading.replace(/\.$/, "")}
        </h2>

        <ul>
          {experience.roles.map((role, i) => (
            <li
              key={`${role.company}-${role.period}`}
              data-reveal-row={i}
              className="grid grid-cols-1 gap-2 border-t border-rule py-7 rail:grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto] rail:items-baseline rail:gap-8"
            >
              <h3 className="text-item font-normal text-ink">
                {role.company}
                {role.current ? (
                  <span
                    aria-label="current role"
                    className="ml-2 inline-block size-1.5 translate-y-[-0.35em] rounded-full bg-accent align-middle"
                  />
                ) : null}
              </h3>

              <p className="text-[0.9375rem] font-normal text-ink-80">
                {role.title}
              </p>

              <p className="font-mono text-meta font-medium text-ink-muted">
                {role.period}
              </p>
            </li>
          ))}
        </ul>
      </Shell>
    </section>
  );
}
