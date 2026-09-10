import type { IconComponent } from "@/types";
import {
  CheckBadgeIcon,
  DocumentIcon,
  GridIcon,
  ScaleIcon,
  ShieldIcon,
  ChatIcon,
} from "@/components/ui/icons";

export interface UseCase {
  slug: string;
  name: string;
  icon: IconComponent;
  summary: string;
  problem: string;
  how: string;
  workflow: string[];
  impact: { value: string; label: string }[];
  outcomes: string[];
}

export const useCases: UseCase[] = [
  {
    slug: "lending-operations",
    name: "Lending Operations",
    icon: GridIcon,
    summary:
      "Run origination, processing, and servicing with a lean team and consistent turn times.",
    problem:
      "Volume is unpredictable, headcount is fixed, and every spike means overtime, backlogs, and slipping SLAs.",
    how: "DellType agents pick up the repetitive work — intake, data entry, status updates, follow-ups — and route only genuine exceptions to your team.",
    workflow: [
      "Application and documents arrive through any channel",
      "Document and Verification agents structure and confirm the data",
      "Operations agent routes the file and keeps it moving",
      "Your team handles the decisions that need judgment",
    ],
    impact: [
      { value: "42%", label: "faster cycle time" },
      { value: "3x", label: "throughput per FTE" },
    ],
    outcomes: [
      "Consistent turn times regardless of volume",
      "No overtime during peak weeks",
      "Managers see bottlenecks before they hurt",
    ],
  },
  {
    slug: "loan-processing",
    name: "Loan Processing",
    icon: DocumentIcon,
    summary:
      "Get files to underwriting-ready faster, with clean data and fewer conditions.",
    problem:
      "Processors spend most of their day re-keying documents, chasing missing items, and building the same summaries by hand.",
    how: "The Document agent structures every file on arrival and the Support agent chases outstanding items automatically, so processors work the exceptions instead of the inbox.",
    workflow: [
      "Borrower uploads a document bundle",
      "Document agent classifies, splits, and extracts every field",
      "Support agent requests anything missing with a secure link",
      "Processor reviews a complete, structured file",
    ],
    impact: [
      { value: "80%", label: "faster document turnaround" },
      { value: "0", label: "manual data entry" },
    ],
    outcomes: [
      "Files reach underwriting complete",
      "Fewer conditions surface at closing",
      "Processors focus on borrower relationships",
    ],
  },
  {
    slug: "underwriting",
    name: "Underwriting",
    icon: ScaleIcon,
    summary:
      "Give underwriters decision-ready files with every number traced to its source.",
    problem:
      "Underwriters rebuild income calculations, hunt for the supporting document, and apply policy checks from memory — inconsistently, under time pressure.",
    how: "The Underwriting agent assembles the credit picture, runs your policy rules, and hands over an explainable summary with the open items called out.",
    workflow: [
      "File arrives verified and complete",
      "Underwriting agent calculates income, DTI, and reserves",
      "60+ configurable policy checks run automatically",
      "Underwriter reviews the recommendation and rationale",
    ],
    impact: [
      { value: "Minutes", label: "to a first pass" },
      { value: "100%", label: "of files checked the same way" },
    ],
    outcomes: [
      "Consistent decisions across the team",
      "Exceptions surfaced, not buried",
      "Full rationale for every recommendation",
    ],
  },
  {
    slug: "document-verification",
    name: "Document Verification",
    icon: CheckBadgeIcon,
    summary:
      "Confirm identity, income, and assets against authoritative sources before a decision is made.",
    problem:
      "Fraud and misrepresentation slip through when verification is manual, and legitimate borrowers wait days for a callback.",
    how: "The Verification agent runs identity, employment, income, and asset checks in parallel and returns one clear status with the evidence attached.",
    workflow: [
      "Documents and application data are received",
      "Identity and authenticity checks run instantly",
      "Employment, income, and assets verified via third-party data",
      "File is marked pass / review / fail with evidence",
    ],
    impact: [
      { value: "Pre-underwriting", label: "fraud detection" },
      { value: "1", label: "clear verification status" },
    ],
    outcomes: [
      "Bad files stopped early",
      "Less back-and-forth with borrowers",
      "Auditable evidence on every check",
    ],
  },
  {
    slug: "compliance",
    name: "Compliance",
    icon: ShieldIcon,
    summary:
      "Keep every file aligned to regulation in real time, with an audit trail you can hand to an examiner.",
    problem:
      "Compliance review happens at the end, deadlines get missed, and audit prep means weeks of reconstructing what happened.",
    how: "The Compliance agent checks each file against your regulatory checklist as it moves and logs every check with a timestamp.",
    workflow: [
      "File advances through a pipeline stage",
      "Disclosures, timelines, and documents are validated",
      "Fair-lending and consistency red flags are surfaced",
      "Every check is written to an immutable audit log",
    ],
    impact: [
      { value: "Hours", label: "to assemble an audit package" },
      { value: "0", label: "missed disclosure deadlines" },
    ],
    outcomes: [
      "Issues caught while they're still fixable",
      "Examiner-ready records on demand",
      "Confidence at scale",
    ],
  },
  {
    slug: "customer-operations",
    name: "Customer Operations",
    icon: ChatIcon,
    summary:
      "Give borrowers and brokers instant, accurate answers without adding support headcount.",
    problem:
      "Status questions flood the queue, responses lag, and loan officers spend their day answering 'where's my loan?' instead of originating.",
    how: "The Support agent answers with full context of the file 24/7, requests missing items, and escalates only what needs a person.",
    workflow: [
      "Borrower or broker asks a question through any channel",
      "Support agent answers using live file data",
      "Missing items are requested with a secure upload link",
      "Sensitive cases are escalated with a summary",
    ],
    impact: [
      { value: "24/7", label: "coverage" },
      { value: "<1 min", label: "first response" },
    ],
    outcomes: [
      "Loan officers back to originating",
      "Higher borrower satisfaction scores",
      "Support costs flat as volume grows",
    ],
  },
];
