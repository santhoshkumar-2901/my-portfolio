import Link from "next/link";
import { ArrowRight, CheckCircle2, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { ProjectItem } from "@/content/projects";

interface ProjectCardProps {
  project: ProjectItem;
  reversed?: boolean;
}

export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  return (
    <article
      className={`card-interactive group flex flex-col items-stretch gap-space-lg rounded-lg border border-surface-container-highest bg-surface-container-lowest p-space-md lg:p-space-lg ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <div className="flex w-full flex-col justify-between gap-space-md lg:w-1/2">
        <div className="flex flex-col gap-space-sm">
          <div className="flex flex-wrap items-center justify-between gap-space-xs">
            <span className="font-label-code text-label-code font-bold uppercase text-primary">
              {project.indexLabel} {"//"} {project.statusLabel}
            </span>
            <Badge variant="default" className="uppercase">
              {project.category}
            </Badge>
          </div>

          <h3 className="font-headline-md text-headline-md text-on-surface">
            {project.name}
          </h3>

          <p className="font-body-md text-body-md text-on-surface-variant">
            {project.summary}
          </p>

          {project.highlights.length > 0 && (
            <ul className="space-y-2 pt-space-xs">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-space-sm border-t border-surface-container pt-space-md">
          <div className="flex flex-wrap gap-space-xs">
            {project.stackTags.map((tag) => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-space-md pt-space-xs">
            <Link
              href={project.ctaHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm font-label-caps text-label-caps uppercase tracking-wider text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest"
            >
              {project.ctaLabel}
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      <Link
        href={project.ctaHref}
        aria-label={`${project.ctaLabel}: ${project.name}`}
        className="flex w-full flex-col justify-between rounded-lg border border-surface-container-highest bg-surface-container p-space-md transition-colors group-hover:border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-lowest lg:w-1/2"
      >
        <div className="flex items-center justify-between border-b border-surface-container-highest pb-space-sm text-tertiary">
          <span className="font-label-code text-label-code uppercase">
            {project.indexLabel}
          </span>
          <span className="font-label-code text-label-code uppercase">
            PREVIEW
          </span>
        </div>

        <div className="mt-space-md flex aspect-video min-h-[240px] w-full flex-1 flex-col items-center justify-center gap-space-sm rounded-md border border-surface-container-highest bg-surface-container-lowest p-space-md text-center">
          <ImageIcon className="h-8 w-8 text-tertiary" aria-hidden="true" />
          <p className="max-w-xs font-label-code text-label-code text-on-surface-variant">
            {project.screenshotLabel}
          </p>
        </div>
      </Link>
    </article>
  );
}
