import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { projects, projectsSectionMeta } from "@/content/projects";

export function ProjectsSection() {
  const axdoro = projects.find((p) => p.slug === "axdoro");
  const topgud = projects.find((p) => p.slug === "topgud");
  const bda = projects.find((p) => p.slug === "book-driver-anna");

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="w-full bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg">
        {/* Top Row: Editorial Heading Left + Featured Axdoro Card Right matching 02-work-project-gallery.png */}
        <div className="grid grid-cols-1 items-stretch gap-space-lg lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between gap-space-md py-space-xs lg:col-span-4">
            <div className="flex flex-col gap-space-sm">
              <h2
                id="projects-title"
                className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg"
              >
                Selected
                <br />
                Works.
              </h2>
              <p className="max-w-xs font-body-md text-body-md text-on-surface-variant">
                {projectsSectionMeta.description}
              </p>
              <div className="pt-space-xs">
                <Link
                  href="/projects/topgud"
                  className="group inline-flex min-h-[44px] items-center gap-2 font-body-sm text-body-sm font-medium text-on-surface transition-colors hover:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>View Featured Project</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  />
                </Link>
              </div>
            </div>
          </Reveal>

          {topgud && (
            <Reveal delayMs={80} className="lg:col-span-8">
              <Link
                href={topgud.ctaHref}
                className="group relative flex min-h-[280px] w-full flex-col justify-end overflow-hidden rounded-2xl bg-surface-container-low text-inverse-on-surface transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:hover:translate-y-0 md:min-h-[340px]"
              >
                <Image
                  src="/images/work-topgud-hq.jpg"
                  alt="Architectural multi-vendor marketplace atrium representing TopGud"
                  fill
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="origin-top-left scale-[1.08] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.10] motion-reduce:group-hover:scale-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#101D20]/85 via-[#101D20]/30 to-transparent"
                />

                <div className="relative z-10 flex max-w-sm flex-col gap-space-md p-space-lg md:p-space-xl">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-inverse-on-surface/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inverse-on-surface backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-container" aria-hidden="true" />
                    <span>Live</span>
                  </span>

                  <div>
                    <h3 className="font-sans text-headline-md font-medium text-inverse-on-surface md:text-headline-lg">
                      {topgud.name}
                    </h3>
                    <p className="mt-1 font-body-sm text-body-sm text-inverse-on-surface/85">
                      {topgud.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-inverse-on-surface/60 text-inverse-on-surface transition-colors group-hover:border-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container">
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                      />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-inverse-on-surface/80 transition-colors group-hover:text-inverse-on-surface">
                      View Case Study
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Bottom Row: Axdoro (Left) + Book Driver Anna (Right) */}
        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
          {axdoro && (
            <Reveal delayMs={120} className="lg:col-span-5">
              <Link
                href={axdoro.ctaHref}
                className="group relative flex min-h-[240px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-inverse-surface transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:hover:translate-y-0 md:min-h-[260px]"
              >
                <Image
                  src="/images/work-axdoro-hq.png"
                  alt="Monochrome architectural arches representing Axdoro editorial direction"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#101D20]/85 via-[#101D20]/25 to-transparent"
                />

                <div className="relative z-10 p-space-lg pb-0">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-inverse-on-surface/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inverse-on-surface backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-container" aria-hidden="true" />
                    <span>Live</span>
                  </span>
                </div>

                <div className="relative z-10 flex flex-col gap-space-xs p-space-lg">
                  <h3 className="font-sans text-headline-md font-medium text-inverse-on-surface">
                    {axdoro.name}
                  </h3>
                  <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-inverse-on-surface/90">
                    <span>{axdoro.category}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 text-primary-container transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {bda && (
            <Reveal delayMs={160} className="lg:col-span-7">
              <Link
                href={bda.ctaHref}
                className="group relative flex min-h-[240px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-inverse-surface p-space-lg text-inverse-on-surface transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:hover:translate-y-0 md:min-h-[260px]"
              >
                <Image
                  src="/images/work-bda-hq.jpg"
                  alt="Architectural fleet hub representing Book Driver Anna car and van booking service"
                  fill
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="origin-top-left scale-[1.08] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.10] motion-reduce:group-hover:scale-[1.08]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#101D20]/90 via-[#101D20]/35 to-transparent"
                />

                <div className="relative z-10">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-inverse-on-surface/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-inverse-on-surface/90 backdrop-blur-sm">
                    <span>In Progress</span>
                  </span>
                </div>

                <div className="relative z-10 flex max-w-md flex-col gap-space-xs">
                  <h3 className="font-sans text-headline-md font-medium text-inverse-on-surface md:text-headline-lg">
                    {bda.name}
                  </h3>
                  <div className="flex items-center gap-2 font-body-sm text-body-sm text-inverse-on-surface/85">
                    <span>{bda.category}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-primary-container transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
