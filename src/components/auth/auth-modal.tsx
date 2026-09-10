"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";
type Status = "idle" | "error" | "success";

const fieldClass =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

interface AuthModalProps {
  open: boolean;
  initialMode?: Mode;
  onClose: () => void;
}

/**
 * Sign in / sign up modal. UI only — no backend is wired, so submit validates
 * locally and shows a confirmation, mirroring the contact and newsletter forms.
 */
export function AuthModal({ open, initialMode = "signin", onClose }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [status, setStatus] = useState<Status>("idle");
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Reset to the requested tab each time the modal is opened.
  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setStatus("idle");
    }
  }, [open, initialMode]);

  // Esc to close + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstFieldRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const name = String(data.get("name") ?? "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const ok = emailOk && password.length >= 8 && (mode === "signin" || name.length > 1);
    if (!ok) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  const isSignup = mode === "signup";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute inset-0 cursor-default bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
            tabIndex={-1}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative my-8 w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-soft sm:my-0 sm:p-8"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.21, 0.5, 0.28, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <h2 id={titleId} className="text-xl font-semibold tracking-tight">
              {isSignup ? "Create your account" : "Welcome back"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isSignup
                ? "Start automating your operations with DellType."
                : "Sign in to your DellType workspace."}
            </p>

            {/* Tabs */}
            <div className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-border bg-muted/50 p-1">
              {(["signin", "signup"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setMode(m);
                    setStatus("idle");
                  }}
                  aria-pressed={mode === m}
                  className={cn(
                    "rounded-lg py-1.5 text-sm font-medium transition-colors",
                    mode === m
                      ? "bg-card text-foreground shadow-soft"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m === "signin" ? "Sign in" : "Sign up"}
                </button>
              ))}
            </div>

            {status === "success" ? (
              <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
                {isSignup
                  ? "Thanks — account creation isn't live yet. We'll email you when early access opens."
                  : "Sign-in isn't connected yet. Book a demo and our team will get you set up."}
                <Button href="/contact" size="sm" className="mt-3" onClick={onClose}>
                  Book a demo
                </Button>
              </div>
            ) : (
              <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit} noValidate>
                {isSignup ? (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="auth-name" className="text-sm font-medium">
                      Full name
                    </label>
                    <input
                      id="auth-name"
                      name="name"
                      autoComplete="name"
                      className={fieldClass}
                      required
                      suppressHydrationWarning
                    />
                  </div>
                ) : null}

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="auth-email" className="text-sm font-medium">
                    Work email
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClass}
                    required
                    suppressHydrationWarning
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="auth-password" className="text-sm font-medium">
                      Password
                    </label>
                    {!isSignup ? (
                      <button
                        type="button"
                        className="text-xs font-medium text-primary hover:underline"
                        onClick={() => setStatus("error")}
                      >
                        Forgot password?
                      </button>
                    ) : null}
                  </div>
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    className={fieldClass}
                    required
                    minLength={8}
                    suppressHydrationWarning
                  />
                  {isSignup ? (
                    <p className="text-xs text-muted-foreground">At least 8 characters.</p>
                  ) : null}
                </div>

                <Button type="submit" size="lg" className="mt-1 w-full">
                  {isSignup ? "Create account" : "Sign in"}
                </Button>

                <p
                  role="status"
                  className={cn(
                    "text-xs",
                    status === "error" ? "text-red-500" : "sr-only",
                  )}
                >
                  {status === "error" &&
                    "Enter a valid email and a password of at least 8 characters."}
                </p>
              </form>
            )}

            <p className="mt-5 text-center text-xs text-muted-foreground">
              {isSignup ? "Already have an account? " : "New to DellType? "}
              <button
                type="button"
                className="font-medium text-primary hover:underline"
                onClick={() => {
                  setMode(isSignup ? "signin" : "signup");
                  setStatus("idle");
                }}
              >
                {isSignup ? "Sign in" : "Create one"}
              </button>
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
