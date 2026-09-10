import type { Agent } from "@/types";
import {
  ChartBarIcon,
  ChatIcon,
  DocumentIcon,
  GridIcon,
  LayersIcon,
  SearchIcon,
} from "@/components/ui/icons";

export const agents: Agent[] = [
  {
    slug: "document",
    name: "Document Agent",
    description:
      "Handles document-heavy workflows and extracts information automatically.",
    icon: DocumentIcon,
    summary:
      "Turns every incoming document into structured, verified data the moment it arrives — no matter how messy the format.",
    capabilities: [
      "Classifies and splits multi-document files automatically",
      "Extracts fields with confidence scores and source citations",
      "Flags missing pages, stale dates, and inconsistencies",
      "Writes clean data straight into your systems of record",
    ],
    example:
      "Someone uploads a 40-page bundle → the agent splits it into individual documents, extracts the fields you care about, checks them for consistency, and posts the results with a review note in under a minute.",
    outcomes: ["80% faster processing", "99.4% field-level accuracy", "Zero manual data entry"],
  },
  {
    slug: "research",
    name: "Research Agent",
    description: "Finds, organizes, and summarizes information in seconds.",
    icon: SearchIcon,
    summary:
      "Pulls together everything relevant to a question — from your tools, your docs, and the web — and hands back a sourced summary.",
    capabilities: [
      "Searches internal knowledge and connected sources",
      "Cross-references and de-duplicates findings",
      "Summarizes with citations back to the source",
      "Keeps a shareable record of what it found",
    ],
    example:
      "A team member asks for background on an account → the agent gathers past tickets, contract terms, and recent activity, then returns a one-page brief with links.",
    outcomes: ["Hours of digging saved per request", "Consistent, sourced answers", "Nothing important missed"],
  },
  {
    slug: "operations",
    name: "Operations Agent",
    description: "Automates repetitive operational workflows.",
    icon: GridIcon,
    summary:
      "Runs the pipeline in the background — routing work, chasing stalled items, balancing queues, and surfacing the bottlenecks worth acting on.",
    capabilities: [
      "Routes work to the right person and stage automatically",
      "Detects and re-prioritizes stalled or aging items",
      "Balances workload across the team",
      "Reports cycle time and bottlenecks by stage",
    ],
    example:
      "When an item sits untouched for 24 hours → the agent reassigns it, notifies the owner, and adds the delay reason to the weekly report.",
    outcomes: ["42% faster cycle times", "Nothing falls through the cracks", "Managers see problems early"],
  },
  {
    slug: "support",
    name: "Support Agent",
    description: "Handles routine customer requests and support workflows.",
    icon: ChatIcon,
    summary:
      "Answers routine questions around the clock with full context — and knows exactly when to bring a person in.",
    capabilities: [
      "Answers status, how-to, and account questions instantly",
      "Collects missing information with a secure link",
      "Drafts replies for the team to review and send",
      "Escalates sensitive or complex cases with a summary",
    ],
    example:
      "A customer asks a status question at 11pm → the agent replies with the current state and next step, then notifies the owner in the morning.",
    outcomes: ["47 requests handled per agent-hour", "Sub-minute first response", "Higher satisfaction scores"],
  },
  {
    slug: "analysis",
    name: "Analysis Agent",
    description: "Turns business data into useful insights.",
    icon: ChartBarIcon,
    summary:
      "Watches your operational data and tells you what changed, why it matters, and what to look at next — in plain language.",
    capabilities: [
      "Tracks the metrics that matter to your operation",
      "Detects trends, spikes, and anomalies automatically",
      "Explains changes with the likely driver",
      "Delivers a digest to the people who need it",
    ],
    example:
      "Cycle time creeps up over a week → the agent flags it, points to the stage where it's slowing down, and drops a note in the ops channel.",
    outcomes: ["Issues caught in days, not months", "Insight without a data team", "Decisions backed by numbers"],
  },
  {
    slug: "workflow",
    name: "Workflow Agent",
    description: "Coordinates tasks across your tools and processes.",
    icon: LayersIcon,
    summary:
      "Connects the steps that used to need a human relay — moving data and triggering the next action across every tool you use.",
    capabilities: [
      "Orchestrates multi-step processes across systems",
      "Triggers the next action when a condition is met",
      "Handles retries, timeouts, and hand-offs",
      "Keeps an auditable trace of every step",
    ],
    example:
      "A deal closes in the CRM → the agent kicks off onboarding: creates the account, files the paperwork, schedules the kickoff, and notifies the team.",
    outcomes: ["Fewer manual hand-offs", "Consistent process every time", "A record of what ran"],
  },
];
