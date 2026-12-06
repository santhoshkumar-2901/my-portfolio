interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  titleId: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  titleId,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-space-md border-b border-surface-container-highest pb-space-md md:flex-row md:items-end">
      <div>
        <span className="font-label-code text-label-code uppercase tracking-wider text-tertiary">
          {eyebrow}
        </span>
        <h2
          id={titleId}
          className="mt-1 font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg"
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
}
