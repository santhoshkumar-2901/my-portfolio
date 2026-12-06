import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { ProjectItem } from "@/content/projects";

interface ProjectArchitectureProps {
  project: ProjectItem;
  sectionNumber?: string;
  surface?: "default" | "low";
}

export function ProjectArchitecture({
  project,
  sectionNumber = "03",
  surface = "low",
}: ProjectArchitectureProps) {
  const {
    architectureDecisions,
    challenges,
    outcomeNote,
    limitationsAndFuture,
  } = project.caseStudy;

  if (
    !architectureDecisions?.length &&
    !challenges?.length &&
    !outcomeNote &&
    !limitationsAndFuture?.length
  ) {
    return null;
  }

  const hasOutcome = Boolean(outcomeNote);
  const hasLimitations = Boolean(limitationsAndFuture?.length);
  const sectionBg =
    surface === "low" ? "bg-surface-container-low" : "bg-surface";

  return (
    <section
      aria-labelledby="architecture-title"
      className={`w-full ${sectionBg} px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <SectionHeader
            eyebrow={`${sectionNumber} // ARCHITECTURE & OUTCOMES`}
            title="Architecture, Challenges & Outcomes"
            titleId="architecture-title"
          />
        </Reveal>

        {architectureDecisions && architectureDecisions.length > 0 && (
          <Reveal delayMs={60}>
            <div className="flex flex-col gap-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Architecture Decisions
              </h3>

              <div className="card-editorial hidden overflow-x-auto rounded-lg bg-surface-container-lowest p-space-md md:block">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Architecture Decisions</caption>
                  <thead>
                    <tr className="border-b border-surface-container-highest">
                      <th
                        scope="col"
                        className="py-space-sm pr-space-md font-label-caps text-label-caps uppercase text-tertiary"
                      >
                        Decision
                      </th>
                      <th
                        scope="col"
                        className="py-space-sm pr-space-md font-label-caps text-label-caps uppercase text-tertiary"
                      >
                        Options Considered
                      </th>
                      <th
                        scope="col"
                        className="py-space-sm pr-space-md font-label-caps text-label-caps uppercase text-tertiary"
                      >
                        Chosen Approach
                      </th>
                      <th
                        scope="col"
                        className="py-space-sm font-label-caps text-label-caps uppercase text-tertiary"
                      >
                        Rationale &amp; Trade-offs
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {architectureDecisions.map((item) => (
                      <tr key={item.decision} className="align-top">
                        <td className="py-space-md pr-space-md font-body-md text-body-md font-medium text-on-surface">
                          {item.decision}
                        </td>
                        <td className="py-space-md pr-space-md font-body-sm text-body-sm text-on-surface-variant">
                          {item.optionsConsidered}
                        </td>
                        <td className="py-space-md pr-space-md font-body-sm text-body-sm text-on-surface">
                          {item.chosenApproach}
                        </td>
                        <td className="py-space-md font-body-sm text-body-sm text-on-surface-variant">
                          {item.rationale}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-space-md md:hidden">
                {architectureDecisions.map((item) => (
                  <article
                    key={item.decision}
                    className="card-editorial flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-md"
                  >
                    <h4 className="font-headline-sm text-headline-sm text-on-surface">
                      {item.decision}
                    </h4>
                    <dl className="space-y-space-xs border-t border-surface-container pt-space-sm">
                      <div>
                        <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                          Options Considered
                        </dt>
                        <dd className="font-body-sm text-body-sm text-on-surface-variant">
                          {item.optionsConsidered}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                          Chosen Approach
                        </dt>
                        <dd className="font-body-sm text-body-sm text-on-surface">
                          {item.chosenApproach}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label-caps text-label-caps uppercase text-tertiary">
                          Rationale &amp; Trade-offs
                        </dt>
                        <dd className="font-body-sm text-body-sm text-on-surface-variant">
                          {item.rationale}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {challenges && challenges.length > 0 && (
          <Reveal delayMs={80}>
            <div className="flex flex-col gap-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">
                Engineering Challenges
              </h3>

              <div className="flex flex-col gap-space-md">
                {challenges.map((challenge) => (
                  <article
                    key={challenge.problem}
                    className="card-editorial rounded-lg bg-surface-container-lowest p-space-lg"
                  >
                    <dl className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
                      <div className="flex flex-col gap-1">
                        <dt className="font-label-code text-label-code font-bold uppercase text-primary">
                          01 {"//"} PROBLEM
                        </dt>
                        <dd className="font-body-md text-body-md text-on-surface">
                          {challenge.problem}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-1">
                        <dt className="font-label-code text-label-code font-bold uppercase text-tertiary">
                          02 {"//"} INVESTIGATION
                        </dt>
                        <dd className="font-body-md text-body-md text-on-surface-variant">
                          {challenge.investigation}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-1">
                        <dt className="font-label-code text-label-code font-bold uppercase text-tertiary">
                          03 {"//"} RESOLUTION
                        </dt>
                        <dd className="font-body-md text-body-md text-on-surface-variant">
                          {challenge.resolution}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-1">
                        <dt className="font-label-code text-label-code font-bold uppercase text-primary">
                          04 {"//"} VERIFICATION
                        </dt>
                        <dd className="font-body-md text-body-md text-on-surface-variant">
                          {challenge.verification}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {(hasOutcome || hasLimitations) && (
          <Reveal delayMs={100}>
            <div
              className={`grid grid-cols-1 gap-space-lg ${
                hasOutcome && hasLimitations ? "md:grid-cols-2" : ""
              }`}
            >
              {hasOutcome && (
                <article className="card-editorial flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-lg">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Outcomes &amp; Evidence
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {outcomeNote}
                  </p>
                </article>
              )}

              {hasLimitations && limitationsAndFuture && (
                <article className="card-editorial flex flex-col gap-space-sm rounded-lg bg-surface-container-lowest p-space-lg">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Limitations &amp; Future Improvements
                  </h3>
                  <ul className="space-y-space-xs">
                    {limitationsAndFuture.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-body-md text-body-md text-on-surface-variant"
                      >
                        <ArrowRight
                          className="mt-1 h-4 w-4 shrink-0 text-tertiary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
