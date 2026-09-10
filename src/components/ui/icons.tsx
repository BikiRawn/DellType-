import type { SVGProps } from "react";

/**
 * Lightweight inline icon set (1.5px stroke, currentColor) so we ship zero
 * icon-library JavaScript. Each icon inherits size from `width`/`height` or
 * the surrounding font-size via `1em` defaults.
 */
function Base(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export const DocumentIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
    <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z" />
    <path d="M9 9h1M9 13h6M9 17h6" />
  </Base>
);

export const ScaleIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M12 3v18M7 21h10" />
    <path d="M5 7h14l-3 6a3 3 0 0 1-8 0L5 7Z" />
  </Base>
);

export const ShieldIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </Base>
);

export const ChatIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12Z" />
    <path d="M9 11h6M9 14h4" />
  </Base>
);

export const CheckBadgeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="m9 12 2 2 4-4" />
    <path d="M12 3.5c1 .9 2.3 1.4 3.6 1.4h1.4v1.4c0 1.3.5 2.6 1.4 3.6-.9 1-1.4 2.3-1.4 3.6V16h-1.4c-1.3 0-2.6.5-3.6 1.4-1-.9-2.3-1.4-3.6-1.4H6.6v-1.5c0-1.3-.5-2.6-1.4-3.6.9-1 1.4-2.3 1.4-3.6V5.3H8c1.3 0 2.6-.5 4-1.8Z" />
  </Base>
);

export const GridIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </Base>
);

export const BoltIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M13 3 4 14h7l-1 7 9-11h-7l1-7Z" />
  </Base>
);

export const CoinsIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <ellipse cx="9" cy="7" rx="5" ry="3" />
    <path d="M4 7v5c0 1.7 2.2 3 5 3s5-1.3 5-3V7" />
    <path d="M10 15.9c.6.1 1.3.1 2 .1 2.8 0 5-1.3 5-3v-5" />
  </Base>
);

export const SparkIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    <path d="m6 6 3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  </Base>
);

export const ArrowRightIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const ArrowUpRightIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Base>
);

export const SunIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
);

export const MoonIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </Base>
);

export const MenuIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);

export const CloseIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
);

export const StarIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" stroke="none" {...p}>
    <path d="m12 3 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9 6.7 19.6l1-5.8-4.2-4.1 5.9-.9L12 3Z" />
  </Base>
);

export const ClockIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Base>
);

export const TrendIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M3 17 9 11l4 4 8-8" />
    <path d="M15 7h6v6" />
  </Base>
);

export const LinkedInIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" stroke="none" {...p}>
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 22 10.5 22 14v7h-4v-6.2c0-1.5-.03-3.4-2.07-3.4-2.07 0-2.39 1.6-2.39 3.3V21H9V9Z" />
  </Base>
);

export const XIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" stroke="none" {...p}>
    <path d="M18.9 3H22l-6.7 7.6L23 21h-6.4l-4.9-6.4L5.9 21H3l7.2-8.2L2.5 3H9l4.4 5.9L18.9 3Zm-1.1 16h1.7L7.3 4.8H5.5L17.8 19Z" />
  </Base>
);

export const YouTubeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" stroke="none" {...p}>
    <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12Zm-13 3V9l5 3-5 3Z" />
  </Base>
);

export const GitHubIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base fill="currentColor" stroke="none" {...p}>
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </Base>
);

export const LayersIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
  </Base>
);

export const ChartBarIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </Base>
);

export const PlugIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <path d="M9 3v6M15 3v6M6 9h12v3a6 6 0 0 1-12 0V9ZM12 18v3" />
  </Base>
);

export const LockIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </Base>
);

export const SearchIcon = (p: SVGProps<SVGSVGElement>) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </Base>
);
