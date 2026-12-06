import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processContent } from "@/content/home";

export function ProcessSection() {
  return (
    <section
      id={processContent.sectionId}
      aria-labelledby={processContent.titleId}
      className="w-full border-t border-surface-container-highest bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <SectionHeader
            titleId={processContent.titleId}
            eyebrow={processContent.eyebrow}
            title={processContent.title}
            description={processContent.description}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-x-space-lg gap-y-space-lg sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {processContent.stages.map((stage, index) => (
            <Reveal
              key={stage.id}
              delayMs={index * 55}
              className={
                index === processContent.stages.length - 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }
            >
              <article className="flex h-full flex-col justify-between gap-space-md border-t border-on-surface/15 pt-space-md">
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs tracking-[0.18em] text-on-surface/60">
                    {stage.phase}
                  </span>
                  <h3 className="font-serif text-headline-sm font-medium text-on-surface">
                    {stage.title}
                  </h3>
                  <p className="font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                    {stage.description}
                  </p>
                </div>
                <p className="border-t border-on-surface/10 pt-space-sm font-label-code text-label-code text-tertiary">
                  {stage.deliverable}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
