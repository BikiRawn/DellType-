export const INTEREST_OPTIONS = [
  "Product demo",
  "AI agents",
  "Workflow automation",
  "Partnership",
  "General inquiry",
] as const;

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  interest: string;
  message: string;
}

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  /** No delivery target is configured — the message was NOT sent. */
  | { status: "not_configured"; payload: ContactPayload }
  | { status: "error"; message: string };
