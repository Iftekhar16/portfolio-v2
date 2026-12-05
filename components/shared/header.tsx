"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedLink } from "./animated-link";
import { resetScrollPosition } from "./scroll-to-top";

export const Header = () => {
  const pathname = usePathname();
  const handleNavigation = () => {
    resetScrollPosition();
    window.requestAnimationFrame(resetScrollPosition);
  };

  return (
    <header className="site-header fixed left-[6vw] right-[6vw] top-7 z-30 flex items-center justify-between text-[10px] uppercase tracking-[.2em] text-[var(--ink)] max-lg:left-0 max-lg:right-0 max-lg:top-0 max-lg:bg-[var(--bg)] max-lg:px-6 max-lg:py-5 max-lg:text-[var(--ink)] sm:max-lg:px-10">
      <Link
        href="/"
        onClick={handleNavigation}
        className="relative z-50 text-2xl font-black tracking-[-.09em] lg:text-[var(--deep)]"
      >
        IH
        <span className="lg:text-[var(--ink)]">.</span>
      </Link>

      <nav className="relative z-50 flex items-center gap-4 sm:gap-7">
        <AnimatedLink
          href="/"
          onClick={handleNavigation}
          active={pathname === "/"}
        >
          Home
        </AnimatedLink>
        <AnimatedLink
          href="/selected-projects"
          onClick={handleNavigation}
          active={pathname === "/selected-projects"}
        >
          Selected Projects
        </AnimatedLink>
        <AnimatedLink
          href="/about"
          onClick={handleNavigation}
          active={pathname === "/about"}
        >
          About
        </AnimatedLink>
      </nav>
    </header>
  );
};
