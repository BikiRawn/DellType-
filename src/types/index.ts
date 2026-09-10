import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavItem {
  label: string;
  href: string;
}

export interface Agent {
  slug: string;
  name: string;
  /** One-line summary used in cards and previews. */
  description: string;
  icon: IconComponent;
  /** Longer positioning line for the agent's detail block. */
  summary?: string;
  /** Concrete things the agent handles. */
  capabilities?: string[];
  /** A short "trigger → steps → result" example workflow. */
  example?: string;
  /** Measurable outcomes teams see. */
  outcomes?: string[];
}

export interface Metric {
  value: string;
  label: string;
  /** Numeric portion used to drive the count-up animation. Omit for
   *  non-numeric values (e.g. "24/7") — the value string renders as-is. */
  target?: number;
  prefix?: string;
  suffix?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
}

export interface Benefit {
  title: string;
  description: string;
  icon: IconComponent;
}
