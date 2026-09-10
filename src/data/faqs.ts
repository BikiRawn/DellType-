export interface Faq {
  q: string;
  a: string;
}

export const pricingFaqs: Faq[] = [
  {
    q: "How does pricing scale as we grow?",
    a: "Plans are priced by the number of active agents and monthly file volume. You start on a plan that fits your current workflow and move up as you add agents — there is no penalty for growing mid-cycle.",
  },
  {
    q: "Is there a setup or implementation fee?",
    a: "Starter and Growth include guided onboarding at no extra cost. Enterprise implementations with private deployment or custom integrations are scoped separately.",
  },
  {
    q: "Can we start with a single workflow?",
    a: "Yes — most teams start with document intake on the Starter plan, prove the value on real files, then expand agents into underwriting, verification, and compliance.",
  },
  {
    q: "What counts as a 'file'?",
    a: "A file is one loan or application that agents work on in a billing month, regardless of how many documents or agent actions it involves.",
  },
  {
    q: "Do you offer annual billing?",
    a: "Yes. Annual billing is available on all plans with a discount versus monthly. Contact sales for details.",
  },
  {
    q: "What happens if we exceed our volume?",
    a: "We notify you before you hit the limit and work with you to move to the right plan. Files are never dropped or paused.",
  },
];

export const contactFaqs: Faq[] = [
  {
    q: "What can I talk to DellType about?",
    a: "Anything operations-related — a workflow you want to automate, a process that's slowing your team down, evaluating AI agents, partnerships, or just understanding whether DellType is a fit.",
  },
  {
    q: "Can I request a product demo?",
    a: "Yes. Choose \"Product demo\" as your interest and we'll set up a working session — we run one of your real workflows through DellType rather than showing slides.",
  },
  {
    q: "Does DellType work with our existing tools?",
    a: "DellType agents run inside the systems you already use through bidirectional connectors. There's no rip-and-replace — tell us your stack and we'll confirm the fit.",
  },
  {
    q: "How quickly can we get started?",
    a: "Most teams have their first workflow live in two to three weeks. We'll scope a realistic timeline for your situation on the first call.",
  },
];

export const generalFaqs: Faq[] = [
  {
    q: "Do we have to replace our loan origination system?",
    a: "No. DellType agents work inside your existing LOS, CRM, and document store through bidirectional connectors. Nothing is ripped out.",
  },
  {
    q: "How do agents handle cases they're unsure about?",
    a: "Every agent has a confidence threshold and an escalation path. Anything below the threshold — or matching an exception rule you define — is routed to a human with a full summary.",
  },
  {
    q: "How long does it take to get live?",
    a: "Most teams have their first workflow running in two to three weeks: one week to connect systems and encode policy, one to two weeks to validate on real files.",
  },
  {
    q: "Is our data used to train shared models?",
    a: "No. Your data is logically isolated per tenant and is never used to train models shared with other customers.",
  },
];
