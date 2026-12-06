interface BookDriverAnnaArtworkProps {
  className?: string;
  gradientId?: string;
}

/**
 * Decorative dark street-grid and acid-lime route artwork for Book Driver Anna.
 */
export function BookDriverAnnaArtwork({
  className = "pointer-events-none absolute inset-0 h-full w-full",
  gradientId = "bda-lime-glow",
}: BookDriverAnnaArtworkProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 280"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D0FF47" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#D0FF47" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Subtle urban street network lines */}
      <g stroke="#F5F4F0" strokeOpacity="0.09" strokeWidth="1">
        <path d="M180 0L240 280M290 0L265 280M410 0L465 280M520 0L490 280" />
        <path d="M140 60L600 110M160 155L600 130M210 230L600 195" />
        <path d="M230 95L355 45L475 90L565 55" />
        <path d="M310 175L420 225L550 185" />
      </g>
      {/* Curved dotted route path */}
      <path
        d="M210 42C265 42 295 108 355 112C415 116 420 198 482 198C524 198 544 166 560 156"
        stroke="#F5F4F0"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
      {/* Glowing Acid-Lime route nodes */}
      <circle cx="355" cy="112" r="14" fill={`url(#${gradientId})`} />
      <circle cx="355" cy="112" r="4.5" fill="#D0FF47" />
      <circle cx="482" cy="198" r="12" fill={`url(#${gradientId})`} />
      <circle cx="482" cy="198" r="4" fill="#D0FF47" />
      <circle cx="560" cy="156" r="24" fill={`url(#${gradientId})`} />
      <circle cx="560" cy="156" r="9.5" fill="#D0FF47" />
    </svg>
  );
}
