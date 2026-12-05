"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";

type AnimatedLinkProps = ComponentProps<typeof Link> & {
  active?: boolean;
  showArrow?: boolean;
};

export const AnimatedLink = ({
  children,
  active = false,
  className = "",
  showArrow = false,
  ...props
}: AnimatedLinkProps) => (
  <Link
    {...props}
    className={`group relative inline-flex items-center gap-3 transition hover:text-[var(--ink)] ${className}`}
  >
    {children}

    {showArrow && (
      <ArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        aria-hidden="true"
      />
    )}

    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-2 h-[3px]"
    >
      <span
        className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-400 ease-out ${
          active
            ? "translate-y-0 opacity-100 group-hover:translate-y-2 group-hover:opacity-0"
            : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      />
    </span>
  </Link>
);
