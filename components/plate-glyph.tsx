/**
 * Stands in for a drawing's preview in an index: three nodes and the links
 * between them. Enough to tell the eye "this one is a diagram" at a glance.
 */
export function PlateGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 52"
      aria-hidden="true"
      className={`bg-plate text-brand dark:text-muted ${className ?? ""}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="8" y="9" width="22" height="13" rx="1.5" />
        <rect x="42" y="9" width="22" height="13" rx="1.5" />
        <rect x="25" y="31" width="22" height="13" rx="1.5" />
        <path d="M30 15.5 H41" />
        <path d="M53 22 V31 H47" />
        <path d="M19 22 V37.5 H24" />
      </g>
    </svg>
  );
}
