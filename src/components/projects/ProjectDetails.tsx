import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProjectItem } from "@/content/projects";

interface ProjectDetailsProps {
  project: ProjectItem;
  sectionNumber?: string;
  surface?: "default" | "low";
}

export function ProjectDetails({
  project,
  sectionNumber = "02",
  surface = "default",
}: ProjectDetailsProps) {
  const { workflows, techCategories, securityAndReliability } =
    project.caseStudy;

  if (
    !workflows?.length &&
    !techCategories?.length &&
    !securityAndReliability?.length
  ) {
    return null;
  }

  const hasTech = Boolean(techCategories?.length);
  const hasSecurity = Boolean(securityAndReliability?.length);
  const sectionBg =
    surface === "low" ? "bg-surface-container-low" : "bg-surface";

  return (
    <section
      aria-labelledby="details-title"
      className={`w-full ${sectionBg} px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <SectionHeader
            eyebrow={`${sectionNumber} // SOLUTION & STACK`}
            title="Solution, Workflows & Stack"
            titleId="details-title"
          />
        </Reveal>

        {workflows && workflows.length > 0 && (
          <Reveal delayMs={60}>
            <div className="flex flex-col gap-space-md">
              {workflows.map((workflow, index) => (
                <article
                  key={workflow.title}
                  className="card-editorial flex flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-lg"
                >
                  <div className="flex flex-col gap-space-xs">
                    <span className="font-label-code text-label-code font-bold uppercase text-primary">
                      WORKFLOW {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {workflow.title}
                    </h3>
                  </div>

                  <dl className="grid grid-cols-1 gap-space-md border-t border-surface-container pt-space-md md:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                        User / Business Need
                      </dt>
                      <dd className="font-body-md text-body-md text-on-surface-variant">
                        {workflow.need}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-1">
                      <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                        Behavior Implemented
                      </dt>
                      <dd className="font-body-md text-body-md text-on-surface-variant">
                        {workflow.behavior}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-1">
                      <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                        Technical Decision
                      </dt>
                      <dd className="font-body-md text-body-md text-on-surface-variant">
                        {workflow.technicalDecision}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-1">
                      <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                        Verification
                      </dt>
                      <dd className="font-body-md text-body-md text-on-surface-variant">
                        {workflow.verification}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Reveal>
        )}

        {(hasTech || hasSecurity) && (
          <Reveal delayMs={100}>
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
              {hasTech && techCategories && (
                <div
                  className={`flex flex-col gap-space-md ${
                    hasSecurity ? "lg:col-span-7" : "lg:col-span-12"
                  }`}
                >
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    Technology Stack
                  </h3>

                  <div
                    className={`grid grid-cols-1 gap-space-md sm:grid-cols-2 ${
                      hasSecurity ? "" : "lg:grid-cols-3"
                    }`}
                  >
                    {techCategories.map((group) => (
                      <div
                        key={group.category}
                        className="card-editorial flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-md"
                      >
                        <h4 className="font-label-caps text-label-caps uppercase text-tertiary">
                          {group.category}
                        </h4>
                        <div className="flex flex-wrap gap-space-xs">
                          {group.items.map((item) => (
                            <Badge key={item} variant="default">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hasSecurity && securityAndReliability && (
                <aside
                  aria-labelledby="security-reliability-title"
                  className={`card-editorial flex flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-lg ${
                    hasTech ? "lg:col-span-5" : "lg:col-span-12"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <h3
                      id="security-reliability-title"
                      className="font-headline-sm text-headline-sm text-on-surface"
                    >
                      Security &amp; Reliability
                    </h3>
                  </div>

                  <ul className="space-y-space-sm">
                    {securityAndReliability.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-body-md text-body-md text-on-surface-variant"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
