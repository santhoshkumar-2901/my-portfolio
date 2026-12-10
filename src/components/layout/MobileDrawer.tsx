"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function MobileDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isEmailVerified = !siteConfig.email.includes("[PLACEHOLDER");

  useEffect(() => {
    if (!isOpen) return;

    const desktopMediaQuery = window.matchMedia("(min-width: 768px)");
    if (desktopMediaQuery.matches) {
      setIsOpen(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    desktopMediaQuery.addEventListener("change", handleMediaChange);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      desktopMediaQuery.removeEventListener("change", handleMediaChange);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        id="mobile-nav-toggle"
        aria-controls="mobile-drawer"
        aria-expanded={isOpen}
        aria-label="Open navigation menu"
        onClick={() => setIsOpen(true)}
        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-space-xs text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface md:hidden"
      >
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {mounted &&
        createPortal(
          <>
            <div
              id="mobile-drawer-backdrop"
              aria-hidden="true"
              onClick={handleClose}
              className={`fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
                isOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            />

            <aside
              ref={drawerRef}
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
              inert={!isOpen}
              className={`fixed top-0 right-0 z-50 flex h-dvh w-full flex-col justify-between overflow-y-auto bg-surface p-space-lg shadow-[-4px_0_24px_rgba(0,0,0,0.06)] transition-transform duration-300 ease-in-out motion-reduce:transition-none sm:w-80 md:hidden ${
                isOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between pb-space-lg">
                <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface">
                  Navigation
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  id="mobile-nav-close"
                  aria-label="Close navigation menu"
                  onClick={handleClose}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-space-xs text-on-surface-variant hover:bg-surface-container hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile Primary Navigation"
                className="flex flex-col divide-y divide-surface-container py-space-md"
              >
                {siteConfig.navItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex min-h-[44px] items-center gap-space-md py-space-sm font-headline-sm text-headline-sm text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span className="font-label-code text-label-code text-tertiary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-space-md pt-space-lg">
                <div className="flex flex-col gap-space-xs">
                  {siteConfig.locationLabel && (
                    <span className="font-label-code text-label-code text-tertiary">
                      {siteConfig.locationLabel}
                    </span>
                  )}
                  {isEmailVerified ? (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex min-h-[44px] w-fit items-center rounded-sm font-label-code text-label-code text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {siteConfig.email}
                    </a>
                  ) : (
                    <span className="font-label-code text-label-code text-tertiary">
                      {siteConfig.email}
                    </span>
                  )}
                </div>
                <ButtonLink
                  href={
                    isEmailVerified ? `mailto:${siteConfig.email}` : "/#contact"
                  }
                  variant="primary"
                  onClick={handleNavClick}
                  className="w-full"
                >
                  Discuss a Project
                </ButtonLink>
              </div>
            </aside>
          </>,
          document.body,
        )}
    </>
  );
}
