"use client";

import { AnimatePresence, motion } from "framer-motion";
import { mainNav } from "@/data/navigation";
import { NavLink } from "@/components/navigation/nav-link";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  onSignIn: () => void;
}

export function MobileNav({ open, onClose, onSignIn }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-border bg-background px-4 py-6 xl:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
        >
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-xl px-4 py-3 text-base font-medium transition-colors"
                  activeClassName="bg-muted text-foreground"
                  inactiveClassName="text-foreground hover:bg-muted"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <Button variant="secondary" size="lg" onClick={onSignIn}>
              Sign In
            </Button>
            <Button href="/contact" size="lg" onClick={onClose}>
              Book Demo
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
