"use client";

import { useEffect } from "react";
import { ButtonLink, getButtonClassName } from "@/components/ui/ButtonLink";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <section
      aria-labelledby="error-boundary-title"
      className="w-full px-margin py-space-xl lg:px-margin-desktop lg:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-lg shadow-sm">
        <span className="font-label-code text-label-code uppercase text-error">
          500 // UNEXPECTED ERROR
        </span>
        <h1
          id="error-boundary-title"
          className="font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg"
        >
          Something went wrong
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          An unexpected error occurred while rendering this page. You can try
          reloading this view or returning to the homepage.
        </p>
        <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
          <button
            type="button"
            onClick={() => reset()}
            className={getButtonClassName("primary")}
          >
            Try Again
          </button>
          <ButtonLink href="/" variant="secondary">
            Return to Homepage
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
