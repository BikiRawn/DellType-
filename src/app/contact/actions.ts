"use server";

import {
  INTEREST_OPTIONS,
  type ContactPayload,
  type ContactState,
} from "@/data/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readPayload(formData: FormData): ContactPayload {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  return {
    firstName: get("firstName"),
    lastName: get("lastName"),
    email: get("email"),
    company: get("company"),
    interest: get("interest"),
    message: get("message"),
  };
}

function validate(p: ContactPayload): string | null {
  if (!p.firstName || !p.lastName) return "Please enter your first and last name.";
  if (!EMAIL_RE.test(p.email)) return "Please enter a valid work email address.";
  if (!p.company) return "Please tell us which company you're with.";
  if (!(INTEREST_OPTIONS as readonly string[]).includes(p.interest))
    return "Please choose what you're interested in.";
  if (p.message.trim().length < 10)
    return "Please add a sentence or two about what you'd like to automate.";
  return null;
}

/**
 * Contact submission. Swap the `fetch` below for your CRM / email service, or
 * replace this whole action — the form only cares about the returned state.
 *
 * Delivery is gated on `CONTACT_WEBHOOK_URL`. When it is unset the action
 * returns `not_configured` instead of pretending the message was delivered.
 */
export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const payload = readPayload(formData);

  const problem = validate(payload);
  if (problem) return { status: "error", message: problem };

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return { status: "not_configured", payload };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, source: "delltype.com/contact" }),
    });
    if (!res.ok) throw new Error(`Upstream responded ${res.status}`);
    return { status: "success" };
  } catch {
    return {
      status: "error",
      message:
        "We couldn't send your message just now. Please email us directly and we'll pick it up.",
    };
  }
}
