import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/content/site";
import type { ProjectItem } from "@/content/projects";

interface ProjectNavigationProps {
  previous: ProjectItem;
  next: ProjectItem;
  surface?: "default" | "low";
  ctaHeading?: string;
  ctaDescription?: string;
  ctaLabel?: string;
  backLabel?: string;
}

export function ProjectNavigation({
  previous,
  next,
  surface = "low",
  ctaHeading = "Interested in a similar build?",
  ctaDescription,
  ctaLabel = "Discuss Your Project",
  backLabel = "Return to Selected Work",
}: ProjectNavigationProps) {
  const sectionBg =
    surface === "low" ? "bg-surface-container-low" : "bg-surface";

  return (
    <section
      className={`w-full ${sectionBg} px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <div className="card-editorial flex flex-col items-start justify-between gap-space-md rounded-lg bg-surface-container-lowest p-space-lg sm:flex-row sm:items-center">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-caps text-label-caps uppercase text-primary">
                NEXT STEP {"//"} LET&apos;S TALK
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {ctaHeading}
              </h2>
              {ctaDescription && (
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {ctaDescription}
                </p>
              )}
            </div>

            <ButtonLink href={`mailto:${siteConfig.email}`} variant="primary" className="shrink-0">
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <nav
            aria-label="Project Navigation"
            className="grid grid-cols-1 items-stretch gap-space-md sm:grid-cols-2 md:grid-cols-3"
          >
            <Link
              href={`/projects/${previous.slug}`}
              className="card-interactive order-2 flex min-h-[44px] flex-col justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:order-1 md:order-1"
            >
              <div className="flex items-center justify-between gap-space-xs">
                <span className="inline-flex items-center gap-1.5 font-label-caps text-label-caps uppercase text-tertiary">
                  <ArrowLeft
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Previous Project</span>
                </span>
                <span className="font-label-code text-label-code text-tertiary">
                  {previous.indexLabel}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  {previous.name}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {previous.category}
                </span>
              </div>
            </Link>

            <div className="order-3 flex flex-col items-center justify-center gap-space-xs sm:col-span-2 md:order-2 md:col-span-1">
              <ButtonLink
                href="/#projects"
                variant="secondary"
                className="min-h-[44px] w-full md:w-auto"
              >
                {backLabel}
              </ButtonLink>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-sm px-2 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                Homepage
              </Link>
            </div>

            <Link
              href={`/projects/${next.slug}`}
              className="card-interactive order-1 flex min-h-[44px] flex-col justify-between gap-space-sm rounded-lg bg-surface-container-lowest p-space-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:order-2 md:order-3 md:text-right"
            >
              <div className="flex items-center justify-between gap-space-xs md:flex-row-reverse">
                <span className="inline-flex items-center gap-1.5 font-label-caps text-label-caps uppercase text-primary md:justify-end">
                  <span>Next Project</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-label-code text-label-code text-tertiary">
                  {next.indexLabel}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  {next.name}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {next.category}
                </span>
              </div>
            </Link>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
