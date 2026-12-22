import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseBlock, DisplayHeading } from "@/components/case/case-block";
import { CaseGallery } from "@/components/case/case-gallery";
import { CaseHero } from "@/components/case/case-hero";
import { BeforeAfter } from "@/components/case/before-after";
import { Shell } from "@/components/ui/shell";
import { getNeighbours, getProject, projects } from "@/content/projects";
import { lakesideComparison } from "@/content/projects/lakeside";
import { lifethrivePrinciples } from "@/content/projects/lifethrive";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title.lead} ${project.title.rest}`;
  return {
    title: `${title} — Case Study`,
    description: project.summary,
    openGraph: { title, description: project.summary, type: "article" },
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getNeighbours(slug);
  const isLakeside = slug === "lakeside-dream-companies";
  const isLifethrive = slug === "life-thrive-solutions";

  return (
    <article className="bg-page">
      <CaseHero project={project} />

      {/* ─── Cover ───
          The case body opens on the project's own cover, run the full
          measure. It is the widest thing on the page on purpose: it sets
          the measure everything below is read against. */}
      <section className="px-5 pt-14 rail:px-10">
        <Shell>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-md)] bg-card">
            {project.cover.kind === "video" ? (
              <video
                src={project.cover.src}
                poster={project.cover.poster}
                muted
                loop
                autoPlay
                playsInline
                aria-label={project.cover.alt}
                className="size-full object-cover"
              />
            ) : (
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                priority
                sizes="(max-width: 1344px) 100vw, 1344px"
                className="object-cover"
              />
            )}
          </div>
        </Shell>
      </section>

      {/* ─── Before / after, Lakeside only ─── */}
      {isLakeside ? (
        <CaseBlock full>
          <BeforeAfter
            before={lakesideComparison.before}
            after={lakesideComparison.after}
            hint={lakesideComparison.hint}
          />
        </CaseBlock>
      ) : null}

      {/* ─── Narrative sections ───
          Prose runs at a reading measure inside the content column; the
          figure below it takes the column's full width, so the screen the
          section is about is seen rather than described. */}
      {project.sections.map((section) => (
        <CaseBlock
          key={section.eyebrow}
          eyebrow={section.eyebrow}
          heading={section.heading}
        >
          <div className="max-w-[44rem] space-y-5">
            {section.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm font-normal leading-relaxed text-ink-80"
              >
                {paragraph}
              </p>
            ))}

            {section.callout ? (
              <p className="rounded-sm bg-accent-dim/60 p-6 text-sm font-normal leading-relaxed text-ink">
                {section.callout}
              </p>
            ) : null}
          </div>

          {section.media ? (
            <figure className="mt-12">
              <div className="relative overflow-hidden rounded-sm bg-white p-2">
                <Image
                  src={section.media.src}
                  alt={section.media.alt}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 1152px) 100vw, 60rem"
                  className="h-auto w-full rounded-xs"
                />
              </div>
              {section.media.caption ? (
                <figcaption className="mt-3 text-xs text-ink-muted">
                  {section.media.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </CaseBlock>
      ))}

      {/* ─── Pull quote ───
          The one block with no label column: it is centred on the measure
          so the page breathes once between argument and evidence. */}
      {project.pull ? (
        <CaseBlock tone="card" full>
          <div className="mx-auto max-w-[46rem] text-center">
            <p className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-light italic leading-[1.1] text-ink">
              &ldquo;{project.pull.quote}&rdquo;
            </p>
            <p className="mt-8 font-mono text-meta font-medium uppercase tracking-[0.02em] text-accent">
              {project.pull.attribution}
            </p>
          </div>
        </CaseBlock>
      ) : null}

      {/* ─── UX principles, Life Thrive only ─── */}
      {isLifethrive ? (
        <CaseBlock
          eyebrow="— UX Principles"
          heading={"Six decisions\nthat earn trust."}
        >
          <div className="grid gap-5 sm:grid-cols-2 rail:grid-cols-3">
            {lifethrivePrinciples.map((principle) => (
              <div key={principle.title} className="glass-solid rounded-sm p-7">
                <h3 className="font-display text-lg leading-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-ink-80">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </CaseBlock>
      ) : null}

      {/* ─── Palette ─── */}
      {project.palette ? (
        <CaseBlock
          eyebrow={project.palette.eyebrow}
          heading={project.palette.heading}
        >
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 rail:grid-cols-5">
            {project.palette.swatches.map((swatch) => (
              <div key={swatch.hex}>
                <div
                  className="aspect-square rounded-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-3 text-sm font-normal text-ink">
                  {swatch.name}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {swatch.hex}
                </p>
                <p className="mt-1 text-xs font-normal text-ink-80">
                  {swatch.role}
                </p>
              </div>
            ))}
          </div>
        </CaseBlock>
      ) : null}

      {/* ─── Typography ─── */}
      {project.typography ? (
        <CaseBlock eyebrow="— Typography" heading={project.typography.name}>
          <div className="grid gap-10 rail:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] rail:gap-16">
            <div>
              <p className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-ink">
                {project.typography.specimen.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-8 font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
                {project.typography.meta}
              </p>
            </div>

            <p className="text-sm font-normal leading-relaxed text-ink-80">
              {project.typography.rationale}
            </p>
          </div>
        </CaseBlock>
      ) : null}

      {/* ─── Process ─── */}
      {project.process ? (
        <CaseBlock
          eyebrow={project.process.eyebrow}
          heading={project.process.heading}
          intro={project.process.intro}
        >
          <ol className="grid gap-5 sm:grid-cols-2">
            {project.process.steps.map((step) => (
              <li key={step.index} className="glass-solid rounded-sm p-7">
                <span className="font-mono text-meta font-medium text-accent">
                  {step.index}
                </span>
                <h3 className="mt-3 font-display text-xl leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-ink-80">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </CaseBlock>
      ) : null}

      {/* ─── Gallery ─── */}
      {project.gallery ? (
        <CaseBlock
          eyebrow={project.gallery.eyebrow}
          heading={project.gallery.heading}
          intro={project.gallery.intro}
        >
          <CaseGallery items={project.gallery.items} />
        </CaseBlock>
      ) : null}

      {/* ─── Design system ─── */}
      {project.components ? (
        <CaseBlock
          eyebrow={project.components.eyebrow}
          heading={project.components.heading}
          intro={project.components.intro}
        >
          <CaseGallery items={project.components.items} fit="contain" />
        </CaseBlock>
      ) : null}

      {/* ─── Results ───
          The argument runs in the content column; the numbers break out
          across the full measure under it, which is where the eye goes. */}
      <CaseBlock
        eyebrow={project.results.eyebrow}
        heading={project.results.heading}
      >
        <div className="max-w-[44rem] space-y-5">
          {project.results.body.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm font-normal leading-relaxed text-ink-80"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-5 rail:grid-cols-4">
          {project.results.stats.map((stat) => (
            <div key={stat.label} className="glass-solid rounded-sm p-7">
              <dt className="font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-none text-ink">
                {stat.value}
                {stat.unit ? (
                  <span className="text-[0.6em] text-accent">{stat.unit}</span>
                ) : null}
              </dt>
              <dd className="mt-3 font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-80">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

        {project.liveLabel && project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block font-mono text-meta font-medium text-accent transition-opacity hover:opacity-70"
          >
            {project.liveLabel} ↗
          </a>
        ) : null}
      </CaseBlock>

      {/* ─── Stack ─── */}
      <CaseBlock
        eyebrow={project.stack.eyebrow}
        heading={project.stack.heading}
      >
        <ul className="grid gap-3 sm:grid-cols-2 rail:grid-cols-3">
          {project.stack.tools.map((tool) => (
            <li
              key={tool.name}
              className="flex items-baseline justify-between gap-4 rounded-sm bg-card px-5 py-4"
            >
              <span className="font-display text-lg leading-none text-ink">
                {tool.name}
              </span>
              <span className="text-right font-mono text-meta font-medium text-ink-muted">
                {tool.role}
              </span>
            </li>
          ))}
        </ul>
      </CaseBlock>

      {/* ─── CTA + prev/next ─── */}
      <section className="bg-page px-5 pb-16 pt-20 rail:px-10 rail:pt-[var(--section-gap)]">
        <Shell>
          <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-card px-8 py-14 text-center md:px-16 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[110px]"
            />
            <div className="relative mx-auto max-w-[36rem]">
              <DisplayHeading
                text={project.cta.heading}
                className="text-[clamp(1.75rem,3.4vw,3rem)]"
              />
              <p className="mt-5 text-sm font-normal leading-relaxed text-ink-80">
                {project.cta.body}
              </p>
              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-xs font-normal text-white transition-colors duration-200 hover:bg-accent-bright"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>

          <nav className="mt-4 grid gap-3 md:grid-cols-2">
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="group glass-solid rounded-sm p-7 transition-colors duration-300 hover:bg-card"
              >
                <p className="font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
                  ← Previous
                </p>
                <p className="mt-2 font-display text-xl leading-none text-ink transition-colors group-hover:text-accent">
                  {prev.title.lead} {prev.title.rest}
                </p>
              </Link>
            ) : null}
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="group glass-solid rounded-sm p-7 text-right transition-colors duration-300 hover:bg-card md:col-start-2"
              >
                <p className="font-mono text-meta font-medium uppercase tracking-[0.02em] text-ink-muted">
                  Next →
                </p>
                <p className="mt-2 font-display text-xl leading-none text-ink transition-colors group-hover:text-accent">
                  {next.title.lead} {next.title.rest}
                </p>
              </Link>
            ) : null}
          </nav>

          <footer className="mt-16 border-t border-rule pt-8">
            <p className="text-xs font-normal text-ink-muted">
              © 2026 Gabriel Teobaldo. All rights reserved.
            </p>
          </footer>
        </Shell>
      </section>
    </article>
  );
}
