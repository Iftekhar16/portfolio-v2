import Link from "next/link";
import { AnimatedLink } from "./animated-link";
import { resetScrollPosition } from "./scroll-to-top";

export const Header = () => {
  const handleNavigation = () => {
    resetScrollPosition();
    window.requestAnimationFrame(resetScrollPosition);
  };

  return (
    <header className="fixed left-[6vw] right-[6vw] top-7 z-30 flex items-center justify-between text-[10px] uppercase tracking-[.2em] text-[var(--ink)] max-lg:left-0 max-lg:right-0 max-lg:top-0 max-lg:bg-[var(--ink-color-2)] max-lg:px-6 max-lg:py-5 max-lg:text-[var(--ink)] sm:max-lg:px-10">
      <div className="lg:hidden ink-grain" />
      <Link
        href="/"
        onClick={handleNavigation}
        className="text-2xl font-black tracking-[-.09em] lg:text-[var(--ink-color-1)]"
      >
        IH
        <span className="lg:text-[var(--primary)]">.</span>
      </Link>

      <nav className="flex items-center gap-4 sm:gap-7">
        <AnimatedLink href="/" onClick={handleNavigation}>
          Home
        </AnimatedLink>
        <AnimatedLink href="/selected-work" onClick={handleNavigation}>
          Selected Projects
        </AnimatedLink>
        <AnimatedLink href="/about" onClick={handleNavigation}>
          About
        </AnimatedLink>
      </nav>
    </header>
  );
};
