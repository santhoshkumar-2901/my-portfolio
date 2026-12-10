import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="bg-arch-grid relative w-full overflow-hidden bg-surface px-margin py-section-y lg:px-margin-desktop lg:py-section-y-desktop"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
        {/* Left: Oversized 404 with diagonal Acid Lime slash */}
        <div className="relative flex items-center justify-start lg:col-span-5">
          <div className="relative inline-flex select-none items-center">
            <span
              aria-hidden="true"
              className="font-sans text-[clamp(5.5rem,16vw,11rem)] font-light leading-none tracking-tight text-on-surface"
            >
              404
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 220 180"
              fill="none"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
            >
              <path
                d="M28 168L192 14"
                stroke="#D0FF47"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Center: Editorial message + Home / Work links */}
        <div className="flex flex-col gap-space-md lg:col-span-4">
          <h1
            id="not-found-title"
            className="font-serif text-headline-lg-mobile font-medium tracking-tight text-on-surface md:text-headline-lg"
          >
            This page
            <br />
            is out of orbit.
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Let&apos;s get you back on track.
          </p>
          <div className="flex flex-wrap items-center gap-space-lg border-t border-on-surface/20 pt-space-md">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-2 font-body-sm text-body-sm font-medium text-on-surface transition-colors hover:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Home</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
              />
            </Link>
            <Link
              href="/#projects"
              className="group inline-flex min-h-[44px] items-center gap-2 font-body-sm text-body-sm font-medium text-on-surface transition-colors hover:text-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Work</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          </div>
        </div>

        {/* Right: Orbital ring + high-resolution lunar surface artwork (848x1264 native) */}
        <div className="relative flex items-center justify-center lg:col-span-3 lg:justify-end">
          <div className="relative flex w-full max-w-[210px] items-center justify-end overflow-hidden rounded-2xl border border-surface-container-highest bg-surface-container-low p-space-sm">
            <Image
              src="/images/not-found-moon-hq.jpg"
              alt="Monochrome lunar surface with orbital ring"
              width={848}
              height={1264}
              sizes="210px"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
