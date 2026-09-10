export interface PricingTier {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$1,500",
    cadence: "/mo",
    description: "For teams piloting agent automation on a single workflow.",
    features: [
      "2 active agents",
      "Up to 1,000 files / month",
      "Standard integrations",
      "Guided onboarding",
      "Email support",
    ],
    cta: "Start a pilot",
  },
  {
    name: "Growth",
    price: "$4,500",
    cadence: "/mo",
    description: "For lending teams scaling agents across operations.",
    features: [
      "Up to 6 active agents",
      "Up to 10,000 files / month",
      "Priority integrations & SSO",
      "Custom policy configuration",
      "Dedicated success manager",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For regulated lenders with advanced security and volume needs.",
    features: [
      "Unlimited agents",
      "Custom volume & SLAs",
      "Private / single-tenant deployment",
      "Security & compliance review",
      "24/7 priority support",
    ],
    cta: "Talk to sales",
  },
];

export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}

export const comparisonGroups: { group: string; rows: ComparisonRow[] }[] = [
  {
    group: "Agents & volume",
    rows: [
      { feature: "Active agents", starter: "2", growth: "6", enterprise: "Unlimited" },
      { feature: "Files per month", starter: "1,000", growth: "10,000", enterprise: "Custom" },
      { feature: "Human-in-the-loop review steps", starter: true, growth: true, enterprise: true },
      { feature: "Custom policy & rule configuration", starter: false, growth: true, enterprise: true },
    ],
  },
  {
    group: "Integrations",
    rows: [
      { feature: "Standard connectors (LOS, e-sign, bank data)", starter: true, growth: true, enterprise: true },
      { feature: "Priority & custom integrations", starter: false, growth: true, enterprise: true },
      { feature: "SSO / SAML", starter: false, growth: true, enterprise: true },
    ],
  },
  {
    group: "Security & compliance",
    rows: [
      { feature: "SOC 2 Type II", starter: true, growth: true, enterprise: true },
      { feature: "Immutable audit trail", starter: true, growth: true, enterprise: true },
      { feature: "Private / single-tenant deployment", starter: false, growth: false, enterprise: true },
      { feature: "Security & compliance review", starter: false, growth: false, enterprise: true },
    ],
  },
  {
    group: "Support",
    rows: [
      { feature: "Guided onboarding", starter: true, growth: true, enterprise: true },
      { feature: "Dedicated success manager", starter: false, growth: true, enterprise: true },
      { feature: "24/7 priority support", starter: false, growth: false, enterprise: true },
    ],
  },
];
