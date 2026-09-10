"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { DesktopNav } from "@/components/navigation/desktop-nav";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { AuthModal } from "@/components/auth/auth-modal";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open || authOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, authOpen]);

  const openAuth = () => {
    setOpen(false);
    setAuthOpen(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
        >
          Skip to content
        </a>
        <div
          className={cn(
            "border-b transition-colors duration-300",
            scrolled
              ? "border-border bg-background/80 backdrop-blur-md"
              : "border-transparent bg-background/0",
          )}
        >
          <nav
            className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4"
            aria-label="Primary"
          >
            <Logo className="justify-self-start" />

            <DesktopNav />

            <div className="flex items-center justify-end gap-2">
              <ThemeToggle />

              {/* Combined auth control (segmented pill) */}
              <div className="hidden items-center rounded-full border border-border bg-card p-1 shadow-soft xl:flex">
                <button
                  type="button"
                  onClick={openAuth}
                  className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sign In
                </button>
                <Link
                  href="/contact"
                  className="whitespace-nowrap rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                >
                  Book Demo
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground xl:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </div>

        <MobileNav open={open} onClose={() => setOpen(false)} onSignIn={openAuth} />
      </header>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
