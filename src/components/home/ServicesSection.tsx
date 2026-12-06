import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { servicesContent } from "@/content/services";

export function ServicesSection() {
  return (
    <section
      id={servicesContent.sectionId}
      aria-labelledby={servicesContent.titleId}
      className="w-full border-t border-surface-container-highest bg-surface-container-low px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-xl">
        <Reveal>
          <SectionHeader
            titleId={servicesContent.titleId}
            eyebrow={servicesContent.eyebrow}
            title={servicesContent.title}
            description={servicesContent.description}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-x-space-xl gap-y-space-lg md:grid-cols-2">
          {servicesContent.categories.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 60}>
              <article className="flex h-full flex-col justify-between gap-space-sm border-t border-on-surface/15 pt-space-md">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-headline-md font-medium text-on-surface">
                    <span className="mr-2 font-mono text-sm font-normal tracking-[0.12em] text-on-surface/60">
                      {service.code} —
                    </span>
                    {service.title}
                  </h3>
                  <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant">
                    {service.description}
                  </p>
                </div>

                <p className="pt-1 font-label-code text-label-code text-tertiary">
                  {service.technicalFocus.join(" · ")}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="flex flex-col gap-space-md border-t border-surface-container-highest pt-space-lg sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-headline-md font-medium text-on-surface">
                {servicesContent.cta.heading}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {servicesContent.cta.description}
              </p>
            </div>

            <Link
              href={servicesContent.cta.href}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-primary px-5 py-2.5 font-body-sm text-body-sm font-medium text-on-primary transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container-low"
            >
              <span>{servicesContent.cta.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
