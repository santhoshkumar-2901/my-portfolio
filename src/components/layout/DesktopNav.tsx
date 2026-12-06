"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/site";

interface DesktopNavProps {
  items: readonly NavItem[];
}

export function DesktopNav({ items }: DesktopNavProps) {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }

    const sectionIds = items
      .map((item) => item.href)
      .filter((href) => href.startsWith("/#"))
      .map((href) => href.slice(2));

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveHash(`/#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items, pathname]);

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden items-center gap-space-md md:flex lg:gap-space-lg"
    >
      {items.map((item) => {
        const isProjectRoute =
          pathname.startsWith("/projects") && item.href === "/#projects";
        const isActive =
          isProjectRoute || (pathname === "/" && activeHash === item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm px-space-xs py-space-xs font-body-sm text-body-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              isActive
                ? "text-on-surface"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span>{item.label}</span>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute right-space-xs bottom-2 left-space-xs h-0.5 bg-primary-container"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
