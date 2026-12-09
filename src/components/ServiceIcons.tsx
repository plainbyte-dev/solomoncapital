/** Minimal line icons drawn for this site, on a 48px grid with 1.25px strokes. */

type P = { className?: string };
const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Two points joined by an arc — a transfer between places. */
export function IconTransfer({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="9" cy="34" r="3" />
      <circle cx="39" cy="14" r="3" />
      <path d="M11.5 32 C 16 18, 28 12, 36 13.5" />
      <path d="M31 9.5 36 13.5 31.5 17.5" />
      <path d="M6 42h36" opacity=".35" />
    </svg>
  );
}

/** Two opposing arrows around a centre line — an exchange. */
export function IconExchange({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M8 17h30" />
      <path d="M33 11.5 38.5 17 33 22.5" />
      <path d="M40 31H10" />
      <path d="M15 25.5 9.5 31 15 36.5" />
      <circle cx="24" cy="24" r="21" opacity=".25" />
    </svg>
  );
}

/** Two overlapping coins. */
export function IconCurrency({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="19" cy="21" r="11" />
      <circle cx="29" cy="27" r="11" />
      <path d="M25 27h8M29 23v8" />
      <path d="M15 18l4 4 4-4M19 22v6M16 25h6" opacity=".7" />
    </svg>
  );
}

/** Nodes radiating from a core — related, connected services. */
export function IconRelated({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="19" y="19" width="10" height="10" />
      <circle cx="9" cy="9" r="3" />
      <circle cx="39" cy="9" r="3" />
      <circle cx="9" cy="39" r="3" />
      <circle cx="39" cy="39" r="3" />
      <path d="M11 11l8 8M37 11l-8 8M11 37l8-8M37 37l-8-8" opacity=".6" />
    </svg>
  );
}
