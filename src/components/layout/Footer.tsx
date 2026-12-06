import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Footer() {
  const isEmailVerified = !siteConfig.email.includes("[PLACEHOLDER");

  return (
    <footer className="w-full border-t border-surface-container-highest bg-inverse-surface px-margin text-inverse-on-surface lg:px-margin-desktop">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-space-lg py-space-xl">
        {/* Top Row: Brand Identity Left + Horizontal Navigation Right */}
        <div className="flex flex-col justify-between gap-space-md lg:flex-row lg:items-center">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-primary-container"
              />
              <span className="font-serif text-headline-md tracking-tight text-inverse-on-surface">
                {siteConfig.ownerName}
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-inverse-on-surface/75">
              {siteConfig.summary}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-space-lg gap-y-1"
          >
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-sm font-label-code text-label-code text-inverse-on-surface/85 transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-inverse-surface"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Bar: Copyright Left + Direct Email, Social & Back to Top Right */}
        <div className="flex flex-col items-start justify-between gap-space-sm border-t border-inverse-on-surface/15 pt-space-md font-label-code text-label-code text-inverse-on-surface/65 md:flex-row md:items-center">
          <p className="uppercase">{siteConfig.copyright}</p>

          <div className="flex flex-wrap items-center gap-x-space-lg gap-y-1">
            {isEmailVerified && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center break-all rounded-sm text-primary-container underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-inverse-surface"
              >
                {siteConfig.email}
              </a>
            )}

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
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-sm text-inverse-on-surface/85 transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-inverse-surface"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null;
            })}

            <a
              href="#"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-sm text-inverse-on-surface/75 transition-colors hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-inverse-surface"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
