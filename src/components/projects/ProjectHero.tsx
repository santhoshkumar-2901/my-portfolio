import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/content/projects";

interface ProjectHeroProps {
  project: ProjectItem;
}

function CaseStudyVisual({ slug }: { slug: string }) {
  if (slug === "axdoro") {
    return (
      <div className="bg-arch-grid relative w-full max-w-[520px] overflow-hidden rounded-2xl">
        <Image
          src="/images/case-axdoro-hq.jpg"
          alt="Monochrome editorial fashion portrait representing Axdoro visual direction"
          width={1200}
          height={896}
          priority
          sizes="(max-width: 1024px) 100vw, 520px"
          className="h-auto w-full object-contain"
        />
      </div>
    );
  }

  if (slug === "topgud") {
    return (
      <div className="relative w-full max-w-[520px] overflow-hidden rounded-2xl bg-surface-container-low">
        <Image
          src="/images/work-topgud-hq.jpg"
          alt="Architectural multi-vendor marketplace atrium representing TopGud"
          width={1024}
          height={576}
          priority
          sizes="(max-width: 1024px) 100vw, 520px"
          className="h-auto w-full origin-top-left scale-[1.08] object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[520px] overflow-hidden rounded-2xl bg-inverse-surface">
      <Image
        src="/images/work-bda-hq.jpg"
        alt="Architectural fleet hub representing Book Driver Anna car and van booking service"
        width={1024}
        height={576}
        priority
        sizes="(max-width: 1024px) 100vw, 520px"
        className="h-auto w-full origin-top-left scale-[1.08] object-cover"
      />
    </div>
  );
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const { liveUrl, repoUrl, heroLiveCtaLabel } = project.caseStudy;

  return (
    <section
      aria-labelledby="project-hero-title"
      className="w-full border-b border-surface-container-highest bg-surface px-margin pt-space-lg pb-space-xl lg:px-margin-desktop"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg">
        {/* Top Utility Bar */}
        <nav
          aria-label="Project Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-space-sm"
        >
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-label-code text-label-code uppercase tracking-wider text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Work</span>
          </Link>

          {project.statusLabel === "LIVE" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-on-primary">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-primary-container"
              />
              <span>Live</span>
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-surface-container-low px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-on-surface-variant">
              <span>In Progress</span>
            </span>
          )}
        </nav>

        {/* Editorial Split Hero matching 03-axdoro-case-study.png */}
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <div className="animate-fade-in-up flex flex-col gap-space-md lg:col-span-5">
            <h1
              id="project-hero-title"
              className="font-serif text-display-hero-mobile font-medium tracking-tight text-on-surface md:text-display-hero"
            >
              {project.name}
            </h1>

            <p className="font-serif text-headline-md font-normal italic text-on-surface/90">
              {project.category}
            </p>

            <p className="max-w-md font-body-lg text-body-lg text-on-surface-variant">
              {project.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-sm border-t border-on-surface/25 pt-space-md">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit live ${project.name} website (opens in a new tab)`}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-body-sm text-body-sm font-medium text-on-primary transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>{heroLiveCtaLabel ?? "Visit Live Website"}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              <a
                href="#overview-title"
                className="group inline-flex min-h-[44px] items-center gap-1.5 font-body-sm text-body-sm font-medium text-on-surface underline decoration-on-surface/40 underline-offset-4 transition-colors hover:decoration-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>How It Works</span>
                <ArrowDown
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0"
                  aria-hidden="true"
                />
              </a>

              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} repository (opens in a new tab)`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-label-code text-label-code uppercase tracking-wider text-on-surface-variant underline-offset-4 hover:text-on-surface hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div
            style={{ animationDelay: "120ms" }}
            className="animate-fade-in-up flex items-center justify-center lg:col-span-7 lg:justify-end"
          >
            <CaseStudyVisual slug={project.slug} />
          </div>
        </div>

        {/* Bottom Index Strip matching 03-axdoro-case-study.png */}
        <div className="flex items-center justify-between border-t border-surface-container-highest pt-space-md font-label-code text-label-code text-tertiary">
          <div className="flex flex-col">
            <span className="font-medium text-on-surface">Project Overview</span>
            <span>{project.category}</span>
          </div>
          <span>{project.indexLabel} / 03</span>
        </div>
      </div>
    </section>
  );
}
