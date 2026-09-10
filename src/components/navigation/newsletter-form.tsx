"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Status = "idle" | "success" | "error";

/**
 * Client-side newsletter capture. Validates locally and, in a real deployment,
 * would post to a dedicated route/queue that scales independently of this page.
 */
export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <form className={cn("flex flex-col gap-3", className)} onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Your email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          className="h-11 w-full rounded-full border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-invalid={status === "error"}
          aria-describedby="newsletter-status"
          suppressHydrationWarning
        />
        <Button type="submit" size="md" className="shrink-0">
          Subscribe
        </Button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        className={cn(
          "text-xs",
          status === "error" && "text-red-500",
          status === "success" && "text-primary",
          status === "idle" && "sr-only",
        )}
      >
        {status === "error" && "Please enter a valid email address."}
        {status === "success" && "Thanks — you're on the list."}
      </p>
    </form>
  );
}
