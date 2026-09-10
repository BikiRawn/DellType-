"use client";

import { useActionState, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, CheckBadgeIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, CONTACT_RESPONSE_TIME } from "@/lib/constants";
import { INTEREST_OPTIONS, type ContactState } from "@/data/contact";
import { submitContact } from "@/app/contact/actions";

const fieldBase =
  "h-[52px] w-full rounded-xl border bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/25";

type Errors = Partial<
  Record<"firstName" | "lastName" | "email" | "company" | "interest" | "message", string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clientValidate(fd: FormData): Errors {
  const g = (k: string) => String(fd.get(k) ?? "").trim();
  const e: Errors = {};
  if (!g("firstName")) e.firstName = "Required";
  if (!g("lastName")) e.lastName = "Required";
  if (!EMAIL_RE.test(g("email"))) e.email = "Enter a valid work email";
  if (!g("company")) e.company = "Required";
  if (!g("interest")) e.interest = "Pick one";
  if (g("message").length < 10) e.message = "Add a sentence or two";
  return e;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-red-500">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    submitContact,
    { status: "idle" },
  );
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const reduce = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const fd = new FormData(event.currentTarget);
    const found = clientValidate(fd);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      event.preventDefault();
    }
  }

  const done = state.status === "success" || state.status === "not_configured";

  const panelMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 8, scale: 0.99 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -8, scale: 0.99 },
      };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            {...panelMotion}
            transition={{ duration: 0.3, ease: [0.21, 0.5, 0.28, 1] }}
            className="flex flex-col items-start gap-3 py-4"
          >
            {state.status === "success" ? (
              <>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/12 px-3 py-1 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckBadgeIcon className="h-4 w-4" /> Message sent
                </span>
                <h3 className="text-lg font-semibold">Thanks for reaching out.</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  We&apos;ve received your message and will get back to you within{" "}
                  {CONTACT_RESPONSE_TIME}.
                </p>
                <Button href="/" className="mt-2">
                  Back to Home <ArrowRightIcon className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-sm font-medium text-accent-foreground">
                  Not delivered
                </span>
                <h3 className="text-lg font-semibold">
                  Message delivery isn&apos;t configured yet.
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Your message was <strong>not</strong> sent — this deployment has no{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-[0.8em]">
                    CONTACT_WEBHOOK_URL
                  </code>{" "}
                  set. In the meantime you can email us directly:
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `DellType — ${state.payload.interest}`,
                  )}&body=${encodeURIComponent(
                    `${state.payload.message}\n\n— ${state.payload.firstName} ${state.payload.lastName}, ${state.payload.company}`,
                  )}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="form"
            {...panelMotion}
            transition={{ duration: 0.3, ease: [0.21, 0.5, 0.28, 1] }}
          >
            <h3 className="text-lg font-semibold tracking-tight">
              Tell us a little about yourself
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              We&apos;ll get back to you as soon as possible.
            </p>

            {state.status === "error" ? (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-500/30 bg-red-500/[0.06] px-3 py-2 text-sm text-red-600 dark:text-red-400"
              >
                {state.message}
              </p>
            ) : null}

            <form
              ref={formRef}
              action={formAction}
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="firstName" label="First name" error={errors.firstName}>
                  <input
                    id="firstName"
                    name="firstName"
                    autoComplete="given-name"
                    aria-invalid={!!errors.firstName}
                    className={cn(fieldBase, errors.firstName ? "border-red-500/60" : "border-input")}
                    suppressHydrationWarning
                  />
                </Field>
                <Field id="lastName" label="Last name" error={errors.lastName}>
                  <input
                    id="lastName"
                    name="lastName"
                    autoComplete="family-name"
                    aria-invalid={!!errors.lastName}
                    className={cn(fieldBase, errors.lastName ? "border-red-500/60" : "border-input")}
                    suppressHydrationWarning
                  />
                </Field>
              </div>

              <Field id="email" label="Work email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  className={cn(fieldBase, errors.email ? "border-red-500/60" : "border-input")}
                  suppressHydrationWarning
                />
              </Field>

              <Field id="company" label="Company" error={errors.company}>
                <input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  aria-invalid={!!errors.company}
                  className={cn(fieldBase, errors.company ? "border-red-500/60" : "border-input")}
                  suppressHydrationWarning
                />
              </Field>

              <Field id="interest" label="What are you interested in?" error={errors.interest}>
                <div className="relative">
                  <select
                    id="interest"
                    name="interest"
                    defaultValue=""
                    aria-invalid={!!errors.interest}
                    className={cn(
                      fieldBase,
                      "appearance-none pr-10",
                      errors.interest ? "border-red-500/60" : "border-input",
                    )}
                    suppressHydrationWarning
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Field>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your workflow or what you'd like to automate."
                  aria-invalid={!!errors.message}
                  className={cn(
                    "min-h-[160px] w-full resize-y rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/25",
                    errors.message ? "border-red-500/60" : "border-input",
                  )}
                  suppressHydrationWarning
                />
              </Field>

              <div className="mt-1 flex flex-col gap-3">
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>
                  {pending ? "Sending…" : "Send Message"}
                  {!pending && <ArrowRightIcon className="h-4 w-4" />}
                </Button>
                <p className="text-xs text-muted-foreground">
                  We typically respond within {CONTACT_RESPONSE_TIME}.
                </p>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
