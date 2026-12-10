import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:ring-primary",
  secondary:
    "border border-on-surface bg-transparent text-on-surface hover:bg-on-surface hover:text-surface focus-visible:ring-primary",
  ghost:
    "border border-surface-container-highest bg-transparent text-on-surface hover:border-on-surface focus-visible:ring-primary",
};

const baseStyles =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-space-lg py-space-sm font-label-caps text-label-caps tracking-wide transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export function getButtonClassName(variant: Variant = "primary", className = "") {
  return `${baseStyles} ${variantStyles[variant]} ${className}`.trim();
}

interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: Variant;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
