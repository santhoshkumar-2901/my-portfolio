import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/content/projects";

interface ProjectClientStoryProps {
  project: ProjectItem;
}

export function ProjectClientStory({ project }: ProjectClientStoryProps) {
  const story = project.caseStudy.clientStory;
  const facts = project.caseStudy.facts ?? [];

  if (!story) {
    return null;
  }

  return (
    <>
      {/* 01 // The Project + Project Details */}
      <section
        aria-labelledby="overview-title"
        className="w-full bg-surface-container-low px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-space-xl lg:grid-cols-12">
          <Reveal className="flex flex-col gap-space-md lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75">
              01 {"//"} OVERVIEW
            </p>
            <h2
              id="overview-title"
              className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg"
            >
              {story.aboutHeading}
            </h2>
            <div className="flex flex-col gap-space-sm">
              {story.aboutBody.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {facts.length > 0 && (
            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="border-t border-on-surface/15 pt-space-md">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-on-surface/75">
                  {story.detailsHeading}
                </h3>
                <dl className="mt-space-md divide-y divide-surface-container-highest border-y border-surface-container-highest">
                  {facts.map((fact) => {
                    const isUrl = fact.value.startsWith("http");
                    const displayValue = isUrl
                      ? fact.value.replace(/^https?:\/\//, "")
                      : fact.value;

                    return (
                      <div
                        key={fact.label}
                        className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-space-md"
                      >
                        <dt className="shrink-0 font-label-code text-label-code uppercase text-tertiary">
                          {fact.label}
                        </dt>
                        <dd className="break-words font-body-sm text-body-sm font-medium text-on-surface sm:text-right">
                          {isUrl ? (
                            <a
                              href={fact.value}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center rounded-sm underline underline-offset-4 hover:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
                            >
                              {displayValue}
                            </a>
                          ) : (
                            displayValue
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 02 // The Challenge + What I Built + Built With */}
      <section className="w-full border-t border-surface-container-highest bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop">
        <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
          <Reveal>
            <div className="flex max-w-3xl flex-col gap-space-sm">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75">
                {story.challengeEyebrow ?? "02 // CHALLENGE"}
              </p>
              <h2 className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg">
                {story.challengeHeading}
              </h2>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                {story.challengeBody}
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-space-lg border-t border-surface-container-highest pt-space-xl">
            <Reveal>
              <div className="flex flex-col gap-space-xs">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75">
                  {story.builtEyebrow ?? "03 // SOLUTION"}
                </p>
                <h2 className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg">
                  {story.builtHeading}
                </h2>
              </div>
            </Reveal>

            <div
              className={`grid grid-cols-1 gap-x-space-xl gap-y-space-lg ${
                story.builtItems.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {story.builtItems.map((item, index) => (
                <Reveal key={item.title} delayMs={index * 60}>
                  <article className="flex h-full flex-col gap-2 border-t border-on-surface/15 pt-space-md">
                    <span className="font-mono text-xs tracking-[0.18em] text-on-surface/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-headline-md font-medium text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delayMs={100}>
            <div className="flex flex-col gap-1.5 border-t border-surface-container-highest pt-space-md sm:flex-row sm:items-baseline sm:justify-between sm:gap-space-lg">
              <p className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-on-surface/75">
                {story.builtWithHeading}
              </p>
              <p className="font-label-code text-label-code text-on-surface-variant sm:text-right">
                {story.builtWith}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="flex max-w-3xl flex-col gap-space-sm border-t border-surface-container-highest pt-space-xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75">
                {story.resultEyebrow ?? "04 // OUTCOME"}
              </p>
              <h2 className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg">
                {story.resultHeading}
              </h2>
              <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                {story.resultBody}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
