import type { ComponentType, ReactNode } from "react";

/**
 * Abstract placeholder brand marks for the "built for fast-moving teams" strip.
 * These are NOT real companies — they're generic geometric lockups so the strip
 * reads as a logo wall without implying customer relationships. Swap for real
 * customer logos once those exist.
 */

const wrap =
  "inline-flex items-center gap-2.5 text-current [&_svg]:h-6 [&_svg]:w-6";

const wordmark = "text-[19px] font-semibold tracking-tight";

function Lockup({ children, name }: { children: ReactNode; name: string }) {
  return (
    <span className={wrap}>
      {children}
      <span className={wordmark}>{name}</span>
    </span>
  );
}

function Northwind() {
  return (
    <Lockup name="Northwind">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20 12 4l8 16M8 20l4-8 4 8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </Lockup>
  );
}

function Cadence() {
  return (
    <Lockup name="Cadence">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 14c3 0 3-4 6-4s3 8 6 8 3-8 6-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </Lockup>
  );
}

function Beacon() {
  return (
    <Lockup name="Beacon">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </Lockup>
  );
}

function Meridian() {
  return (
    <Lockup name="Meridian">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M3 12h18" stroke="currentColor" strokeWidth="2" />
      </svg>
    </Lockup>
  );
}

function Vertex() {
  return (
    <Lockup name="Vertex">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 22 20H2Z" />
      </svg>
    </Lockup>
  );
}

function Latitude() {
  return (
    <Lockup name="Latitude">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" fill="currentColor" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" fill="currentColor" />
      </svg>
    </Lockup>
  );
}

export const brandLogos: { name: string; Logo: ComponentType }[] = [
  { name: "Northwind", Logo: Northwind },
  { name: "Cadence", Logo: Cadence },
  { name: "Beacon", Logo: Beacon },
  { name: "Meridian", Logo: Meridian },
  { name: "Vertex", Logo: Vertex },
  { name: "Latitude", Logo: Latitude },
];
