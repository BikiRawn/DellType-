import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 font-semibold", className)}
      aria-label={`${SITE_NAME} home`}
    >
      <span
        aria-hidden="true"
        className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-background"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="9.5" cy="12" r="1.4" fill="currentColor" />
          <circle cx="14.5" cy="12" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg tracking-tight">{SITE_NAME}</span>
    </Link>
  );
}
