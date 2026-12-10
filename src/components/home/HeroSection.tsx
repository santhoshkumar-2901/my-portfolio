import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { heroContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative w-full overflow-hidden bg-surface px-margin pt-space-md pb-0 lg:min-h-[640px] lg:px-margin-desktop lg:pt-0"
    >
      <div className="relative mx-auto flex max-w-7xl flex-col lg:min-h-[640px] lg:justify-start">
        {/* Left: Eyebrow + Editorial Serif Headline + Supporting Description */}
        <div className="animate-fade-in-up relative z-20 flex flex-col justify-center pt-space-md pb-space-lg lg:max-w-[50%] lg:pt-20 lg:pb-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75 md:text-[13px]">
            {heroContent.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(2.15rem,7.5vw,3.1rem)] font-medium leading-[1.04] tracking-[-0.025em] text-on-surface md:text-[clamp(2.5rem,4.1vw,3.85rem)]"
          >
            {heroContent.headlineLead}{" "}
            <span className="font-normal italic">
              {heroContent.headlineAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-[15px] leading-[1.55] text-on-surface/90 md:text-[17px]">
            {heroContent.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-space-lg gap-y-space-sm">
            <Link
              href="/#projects"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-body-sm text-body-sm font-medium text-on-primary transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>View My Work</span>
              <ArrowDown
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:group-hover:translate-y-0"
              />
            </Link>

            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex min-h-[44px] items-center gap-1.5 font-body-sm text-body-sm font-medium text-on-surface underline decoration-on-surface/40 underline-offset-4 transition-colors hover:decoration-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
              />
            </a>
          </div>
        </div>

        {/* Right-Side Seamless Editorial Collage Composition anchored to max-w-7xl */}
        <div
          style={{ animationDelay: "120ms" }}
          className="animate-fade-in-up relative mx-auto mt-space-sm flex w-full max-w-[520px] items-end justify-end lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:z-10 lg:mt-0 lg:h-full lg:w-[53%] lg:max-w-none"
        >
          {/* Extending CSS 1px Architectural Grid behind the collage */}
          <div
            aria-hidden="true"
            style={{ backgroundSize: "72px 72px" }}
            className="bg-arch-grid pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_right,transparent_0%,black_16%,black_100%)]"
          />

          {/* Approved 1024x1024 Editorial Mixed-Media Collage blended seamlessly onto #F5F4F0 */}
          <div className="relative z-10 w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[680px] xl:max-w-[730px]">
            <Image
              src="/images/hero-collage-candidate.png"
              alt="Classical Greek marble bust editorial collage with acid-lime circle, dark geometric blocks, and architectural drafting grid"
              width={1024}
              height={1024}
              priority
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 500px, 730px"
              className="block h-auto w-full object-contain mix-blend-multiply [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_100%)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
