import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "primary" | "status";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variantClasses = {
    default:
      "border border-surface-container-highest bg-surface-container-lowest text-on-surface-variant",
    primary: "bg-primary-container text-on-primary-container",
    status:
      "border border-surface-container-highest bg-surface-container-lowest text-on-surface inline-flex items-center gap-1.5",
  }[variant];

  return (
    <span
      className={`inline-flex items-center rounded-sm px-2.5 py-0.5 font-label-code text-label-code ${variantClasses} ${className}`}
    >
      {variant === "status" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-primary-container ring-1 ring-on-surface/30"
        />
      )}
      {children}
    </span>
  );
}
