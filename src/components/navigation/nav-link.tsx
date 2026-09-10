"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  onClick?: () => void;
  exact?: boolean;
}

/**
 * Internal link that derives its active state from the current route — active
 * for its own path and any nested route beneath it (e.g. `/agents` is active on
 * `/agents/underwriting`). Pages never set active classes manually.
 */
export function NavLink({
  href,
  children,
  className,
  activeClassName,
  inactiveClassName,
  onClick,
  exact = false,
}: NavLinkProps) {
  const pathname = usePathname();
  const path = href.split(/[?#]/)[0];
  const isActive = exact
    ? pathname === path
    : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(className, isActive ? activeClassName : inactiveClassName)}
    >
      {children}
    </Link>
  );
}
