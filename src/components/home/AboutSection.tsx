import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/content/home";

export function AboutSection() {
  const approachParagraphs = aboutContent.approachBody.split("\n\n");

  return (
    <section
      id={aboutContent.sectionId}
      aria-labelledby={aboutContent.titleId}
      className="w-full border-t border-surface-container-highest bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-space-lg">
        {/* Top Row: Editorial Heading Left + Collage Flush on Canvas Right (matching 04-about.png) */}
        <div className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
          <Reveal className="flex flex-col gap-space-sm lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75 md:text-[13px]">
              {aboutContent.eyebrow}
            </p>
            <h2
              id={aboutContent.titleId}
              className="font-serif text-display-hero-mobile font-medium tracking-tight text-on-surface md:text-display-hero"
            >
              {aboutContent.headlineLead}
              <br />
              {aboutContent.headlineAccent}
              <span className="mt-2 block font-serif text-headline-md font-normal italic text-on-surface/90 md:text-headline-lg">
                {aboutContent.subheadline}
              </span>
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl lg:mr-0">
              {/* High-resolution monochrome collage (1264x848 native, flush without card border) */}
              <Image
                src="/images/about-collage-hq.jpg"
                alt="Monochrome architectural collage composition"
                width={1264}
                height={848}
                sizes="(max-width: 1024px) 100vw, 440px"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: Preserved Bio Left + 3 Hairline-Ruled Statements Right */}
        <div className="grid grid-cols-1 items-start gap-space-xl border-t border-surface-container-highest pt-space-lg lg:grid-cols-12">
          <Reveal className="flex flex-col gap-space-md lg:col-span-6">
            <div className="flex flex-col gap-space-sm">
              {approachParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body-md text-body-md text-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <Link
                href="/#process"
                className="group inline-flex min-h-[44px] items-center gap-2 border-t border-on-surface pt-space-xs font-body-sm text-body-sm font-medium text-on-surface transition-colors hover:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>My Approach</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                />
              </Link>

              {aboutContent.links.map((link) => {
                const isVerifiedLink =
                  !link.href.startsWith("#placeholder-") &&
                  !link.href.includes("[PLACEHOLDER");

                return isVerifiedLink ? (
                  <a
                    key={link.label}
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex min-h-[44px] items-center gap-1 font-label-code text-label-code text-on-surface underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null;
              })}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="flex flex-col divide-y divide-surface-container-highest border-y border-surface-container-highest">
              {aboutContent.editorialStatements.map((item) => (
                <div
                  key={item.statement}
                  className="grid grid-cols-1 gap-1.5 py-3.5 md:grid-cols-12 md:items-baseline md:gap-space-md"
                >
                  <h3 className="font-sans text-headline-sm font-medium text-on-surface md:col-span-5">
                    {item.statement}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant md:col-span-7 md:text-right">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
