import Link from "next/link";
import { siteConfig } from "@/content/site";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

export function Header() {
  return (
    <header className="relative z-40 w-full bg-surface px-margin lg:px-margin-desktop">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-space-sm">
        <Link
          href="/"
          aria-label={`${siteConfig.ownerName} — Home`}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm px-space-xs py-space-xs text-on-surface transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span
            aria-hidden="true"
            className="font-serif text-[26px] font-bold italic leading-none tracking-[-0.04em] text-on-surface"
          >
            SK
          </span>
          <span className="sr-only">{siteConfig.ownerName}</span>
        </Link>

        <div className="flex items-center gap-space-lg">
          <DesktopNav items={siteConfig.headerNavItems} />
          <MobileDrawer />
        </div>
      </div>
    </header>
  );
}
