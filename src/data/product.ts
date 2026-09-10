import type { IconComponent } from "@/types";
import {
  BoltIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  DocumentIcon,
  GridIcon,
  LayersIcon,
  PlugIcon,
  ScaleIcon,
  ShieldIcon,
  SparkIcon,
} from "@/components/ui/icons";

export interface Step {
  title: string;
  description: string;
}

export const howItWorks: Step[] = [
  {
    title: "Connect your stack",
    description:
      "Point DellType at your LOS, document store, and data providers. No rip-and-replace — agents work inside the systems you already run.",
  },
  {
    title: "Configure your policy",
    description:
      "Encode your checklists, calculations, and routing rules once. Agents apply them the same way on every file.",
  },
  {
    title: "Deploy agents to a workflow",
    description:
      "Start with one workflow — usually document intake. Agents run in the background and hand exceptions to your team.",
  },
  {
    title: "Expand across operations",
    description:
      "Add agents to underwriting, verification, compliance, and servicing as trust builds. One control plane for all of it.",
  },
];

export interface Capability {
  slug: string;
  name: string;
  icon: IconComponent;
  description: string;
  points: string[];
}

export const capabilities: Capability[] = [
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    icon: LayersIcon,
    description:
      "Model your pipeline as stages, rules, and hand-offs. Agents move files, chase stalled work, and escalate exceptions automatically.",
    points: [
      "Visual pipeline with configurable stages and SLAs",
      "Rule-based routing and prioritization",
      "Automatic follow-ups on missing items",
      "Human-in-the-loop review steps where you want them",
    ],
  },
  {
    slug: "document-processing",
    name: "Document Processing",
    icon: DocumentIcon,
    description:
      "Every document is classified, split, and turned into verified structured data the moment it lands — with confidence scores and source citations.",
    points: [
      "Handles messy, multi-document PDFs",
      "Field-level confidence and source references",
      "Detects stale dates and inconsistencies",
      "Writes clean data straight into your LOS",
    ],
  },
  {
    slug: "underwriting",
    name: "Underwriting Support",
    icon: ScaleIcon,
    description:
      "Income, DTI, and reserve calculations from verified documents, your policy checks applied consistently, and an explainable recommendation.",
    points: [
      "Reconciles stated vs. verified income",
      "60+ configurable eligibility and policy rules",
      "Surfaces only the exceptions that need a human",
      "Full, traceable rationale for every decision",
    ],
  },
  {
    slug: "compliance",
    name: "Compliance Monitoring",
    icon: ShieldIcon,
    description:
      "Real-time checks against your regulatory checklist, fair-lending red flags, and an immutable audit trail for every action taken.",
    points: [
      "Disclosure and timeline validation",
      "Fair-lending and data-consistency checks",
      "Timestamped, immutable audit log",
      "Deadline alerts before anything is missed",
    ],
  },
];

export interface SecurityPoint {
  title: string;
  description: string;
  icon: IconComponent;
}

export const securityPoints: SecurityPoint[] = [
  {
    title: "SOC 2 Type II",
    description: "Independently audited controls for security, availability, and confidentiality.",
    icon: ShieldIcon,
  },
  {
    title: "Data isolation",
    description: "Your data is logically isolated per tenant and never used to train shared models.",
    icon: GridIcon,
  },
  {
    title: "Explainable by design",
    description: "Every agent action is logged with its inputs, outputs, and the rule that triggered it.",
    icon: CheckBadgeIcon,
  },
  {
    title: "Private deployment",
    description: "VPC and single-tenant deployment options for regulated lenders.",
    icon: BoltIcon,
  },
];

export const analyticsPoints: string[] = [
  "Cycle time and stage-level bottlenecks across the pipeline",
  "Agent throughput, accuracy, and escalation rates",
  "Cost per file and cost avoided vs. manual baseline",
  "Exportable reports for leadership and audit",
];

export const productIntegrations: { name: string; category: string }[] = [
  { name: "Encompass", category: "LOS" },
  { name: "Salesforce", category: "CRM" },
  { name: "Plaid", category: "Bank data" },
  { name: "DocuSign", category: "E-sign" },
  { name: "Snowflake", category: "Data warehouse" },
  { name: "Slack", category: "Notifications" },
  { name: "Twilio", category: "Comms" },
  { name: "S3", category: "Document store" },
];

export const architectureLayers: { name: string; description: string; icon: IconComponent }[] = [
  {
    name: "Agents",
    description: "Specialized workers for documents, underwriting, compliance, verification, support, and operations.",
    icon: SparkIcon,
  },
  {
    name: "Control plane",
    description: "One place to configure policy, assign agents to workflows, set review steps, and watch everything run.",
    icon: GridIcon,
  },
  {
    name: "Connectors",
    description: "Read and write to your LOS, CRM, data providers, and document stores — bidirectionally.",
    icon: PlugIcon,
  },
  {
    name: "Observability",
    description: "Every action logged, every metric tracked, every decision explainable and exportable.",
    icon: ChartBarIcon,
  },
];
