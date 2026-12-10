import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/home/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/content/site";

export function ContactSection() {
  const isEmailVerified = !siteConfig.email.includes("[PLACEHOLDER");

  return (
    <section
      id={contactContent.sectionId}
      aria-labelledby={contactContent.titleId}
      className="relative w-full overflow-hidden border-t border-surface-container-highest bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
        {/* Left: Eyebrow + Oversized Serif Heading + Email CTA matching 06-contact.png */}
        <Reveal className="relative z-10 flex flex-col gap-space-md lg:col-span-7">
          <div className="flex flex-col gap-space-xs">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface/75 md:text-[13px]">
              {contactContent.eyebrow}
            </p>
            <h2
              id={contactContent.titleId}
              className="font-serif text-display-hero-mobile font-medium tracking-tight text-on-surface md:text-display-hero"
            >
              Let&apos;s make
              <br />
              it happen.
            </h2>
          </div>
          <p className="max-w-lg font-body-lg text-body-lg text-on-surface-variant">
            {contactContent.description}
          </p>

          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            {isEmailVerified && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex min-h-[44px] items-center gap-space-sm font-body-md text-body-md font-medium text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span className="border-b border-on-surface pb-0.5">
                  {contactContent.ctaLabel}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container transition-transform duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100">
                  <ArrowRight
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                  />
                </span>
              </a>
            )}
          </div>

          {/* Preserved direct email & GitHub links with section labels */}
          <div className="mt-space-md grid grid-cols-1 gap-space-md border-t border-surface-container-highest pt-space-md sm:grid-cols-2">
            {isEmailVerified && (
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-on-surface/65">
                  {contactContent.directChannelHeading}
                </p>
                <div className="flex flex-wrap items-center gap-x-space-sm gap-y-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-[44px] items-center break-all font-label-code text-label-code text-on-surface underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {siteConfig.email}
                  </a>
                  <CopyEmailButton email={siteConfig.email} />
                </div>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-on-surface/65">
                {contactContent.socialHeading}
              </p>
              <div className="flex flex-wrap items-center gap-x-space-md">
                {siteConfig.socialLinks.map((link) => {
                  const isVerifiedLink =
                    !link.href.startsWith("#placeholder-") &&
                    !link.href.includes("[PLACEHOLDER");

                  return isVerifiedLink ? (
                    <a
                      key={link.label}
                      href={link.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="inline-flex min-h-[44px] items-center gap-1 font-label-code text-label-code text-on-surface-variant transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Refined Architectural Drafting Grid & Concentric Geometry */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[380px] items-center justify-center">
            <div
              aria-hidden="true"
              style={{ backgroundSize: "48px 48px" }}
              className="bg-arch-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_45%,transparent_85%)]"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 360 320"
              fill="none"
              className="relative z-10 h-auto w-full"
            >
              {/* Orthogonal architectural axis lines */}
              <line
                x1="32"
                y1="160"
                x2="328"
                y2="160"
                stroke="#101D20"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <line
                x1="180"
                y1="20"
                x2="180"
                y2="300"
                stroke="#101D20"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              {/* Concentric architectural rings */}
              <circle
                cx="180"
                cy="160"
                r="118"
                stroke="#101D20"
                strokeOpacity="0.14"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <circle
                cx="180"
                cy="160"
                r="82"
                stroke="#101D20"
                strokeOpacity="0.85"
                strokeWidth="1.2"
              />
              {/* Acid Lime focal sphere + charcoal anchor */}
              <circle cx="180" cy="160" r="46" fill="#D0FF47" />
              <circle cx="180" cy="160" r="6" fill="#101D20" />
              {/* Subtle orbital node on outer ring */}
              <circle cx="262" cy="160" r="4" fill="#101D20" />
              <circle cx="180" cy="42" r="3" fill="#101D20" fillOpacity="0.55" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
