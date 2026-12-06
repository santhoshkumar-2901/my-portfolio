import { CheckCircle2, MinusCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProjectItem } from "@/content/projects";

interface ProjectOverviewProps {
  project: ProjectItem;
  sectionNumber?: string;
  surface?: "default" | "low";
}

export function ProjectOverview({
  project,
  sectionNumber = "01",
  surface = "low",
}: ProjectOverviewProps) {
  const { overview, problemContext, roleSummary, responsibilities, facts } =
    project.caseStudy;

  if (!overview && !problemContext && !roleSummary && !facts?.length) {
    return null;
  }

  const performed = responsibilities?.performed ?? [];
  const excluded = responsibilities?.excluded ?? [];
  const hasResponsibilities = performed.length > 0 || excluded.length > 0;
  const hasRoleBlock = Boolean(roleSummary) || hasResponsibilities;
  const hasProblemBlock = Boolean(problemContext);
  const sectionBg =
    surface === "low" ? "bg-surface-container-low" : "bg-surface";

  return (
    <section
      aria-labelledby="overview-title"
      className={`w-full ${sectionBg} px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <SectionHeader
            eyebrow={`${sectionNumber} // OVERVIEW & FACTS`}
            title="Overview & Project Facts"
            description={overview}
            titleId="overview-title"
          />
        </Reveal>

        {facts && facts.length > 0 && (
          <Reveal delayMs={60}>
            <dl className="grid grid-cols-1 border-y border-surface-container-highest sm:grid-cols-2 lg:grid-cols-5">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col justify-between gap-space-xs border-b border-surface-container-highest py-space-md sm:border-r sm:px-space-md sm:last:border-r-0 lg:border-b-0"
                >
                  <dt className="font-label-code text-label-code uppercase text-tertiary">
                    {fact.label}
                  </dt>
                  <dd className="break-words font-body-md text-body-md font-medium text-on-surface">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {(hasProblemBlock || hasRoleBlock) && (
          <Reveal delayMs={100}>
            <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
              {hasProblemBlock && (
                <article
                  className={`flex flex-col gap-space-sm border-t border-surface-container-highest pt-space-md ${
                    hasRoleBlock ? "lg:col-span-5" : "lg:col-span-12"
                  }`}
                >
                  <h3 className="font-serif text-headline-md font-medium text-on-surface">
                    Problem &amp; Context
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {problemContext}
                  </p>
                </article>
              )}

              {hasRoleBlock && (
                <article
                  className={`flex flex-col gap-space-sm border-t border-surface-container-highest pt-space-md ${
                    hasProblemBlock ? "lg:col-span-7" : "lg:col-span-12"
                  }`}
                >
                  <h3 className="font-serif text-headline-md font-medium text-on-surface">
                    My Role &amp; Responsibilities
                  </h3>
                  {roleSummary && (
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {roleSummary}
                    </p>
                  )}

                  {hasResponsibilities && (
                    <div
                      className={`grid grid-cols-1 gap-space-md border-t border-surface-container pt-space-md ${
                        performed.length > 0 && excluded.length > 0
                          ? "md:grid-cols-2"
                          : ""
                      }`}
                    >
                      {performed.length > 0 && (
                        <div className="flex flex-col gap-space-sm">
                          <h4 className="font-label-caps text-label-caps uppercase text-primary">
                            Performed Personally
                          </h4>
                          <ul className="space-y-space-xs">
                            {performed.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {excluded.length > 0 && (
                        <div className="flex flex-col gap-space-sm">
                          <h4 className="font-label-caps text-label-caps uppercase text-tertiary">
                            Not Responsible For
                          </h4>
                          <ul className="space-y-space-xs">
                            {excluded.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 font-body-sm text-body-sm text-on-surface-variant"
                              >
                                <MinusCircle
                                  className="mt-0.5 h-4 w-4 shrink-0 text-tertiary"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
