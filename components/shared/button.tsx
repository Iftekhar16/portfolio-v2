"use client";

import { useState } from "react";
import { ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";

export const Button = ({
  href,
  children,
  onClick,
  helperText = "open mail",
}: {
  href: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  helperText?: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative inline-block">
      <Link
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onClick={onClick}
        className="group relative z-10 inline-flex h-12 w-44 cursor-pointer touch-manipulation outline-none"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 block rounded-full bg-[var(--deep)] transition-[clip-path] duration-[450ms] ease-[cubic-bezier(0.65,0,0.076,1)] [clip-path:inset(0_0_0_calc(100%_-_3rem)_round_1.5rem)] group-hover:[clip-path:inset(0_0_0_0_round_1.5rem)] group-focus-visible:[clip-path:inset(0_0_0_0_round_1.5rem)]"
        >
          <ChevronRight
            size={30}
            strokeWidth={2}
            className="absolute inset-y-0 right-2 my-auto text-[var(--primary)]"
          />
        </span>

        {/* <span className="absolute inset-0 flex items-center justify-start pl-5 text-sm font-medium uppercase tracking-[.12em] text-[var(--ink)] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.076,1)]"> */}
        <span className="absolute inset-0 flex items-center justify-start pl-5 text-sm font-medium uppercase tracking-[.12em] text-[var(--ink)] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.076,1)] group-hover:text-[var(--primary)] group-focus-visible:text-[var(--primary)]">
          {children}
        </span>
      </Link>

      <div
        className={`pointer-events-none absolute left-1/2 top-full flex -translate-x-1/2 items-center gap-1 text-[9px] uppercase tracking-[.16em] text-[var(--deep)] transition-all duration-300 ease-out ${isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
      >
        <p className="whitespace-nowrap">{helperText}</p>
        <ExternalLink size={15} strokeWidth={1.3} className="mb-1" />
      </div>
    </div>
  );
};
