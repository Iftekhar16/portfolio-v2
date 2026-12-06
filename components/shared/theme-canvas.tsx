"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Cursor } from "./cursor";
import { InkBackground, notifyInkScroll } from "./ink-background";
import { portfolioTheme } from "./theme";

const INK_COLORS: [string, string] = [
  portfolioTheme.inkColor1,
  portfolioTheme.inkColor2,
];

export const ThemeCanvas = ({ children }: { children: React.ReactNode }) => {
  const [cloudsVisible, setCloudsVisible] = useState(false);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    notifyInkScroll();
  }, [pathname]);

  useEffect(() => {
    let firstFrame: number | undefined;
    let secondFrame: number | undefined;

    const reveal = () => {
      setCloudsVisible(true);
    };

    const revealAfterLayoutSettles = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        reveal();
        return;
      }

      // Mobile/tablet pages first resolve the responsive composition. Wait two
      // frames so the temporary desktop snapshot cannot reveal its background
      // before it is replaced by the final layout.
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(reveal);
      });
    };

    if (document.readyState === "complete") {
      revealAfterLayoutSettles();
    } else {
      window.addEventListener("load", revealAfterLayoutSettles, { once: true });
    }

    return () => {
      window.removeEventListener("load", revealAfterLayoutSettles);
      if (firstFrame !== undefined) window.cancelAnimationFrame(firstFrame);
      if (secondFrame !== undefined) window.cancelAnimationFrame(secondFrame);
    };
  }, []);

  return (
    <div className="theme-canvas is-content-ready relative isolate min-h-screen font-sans text-[var(--ink)]">
      <InkBackground
        colors={INK_COLORS}
        background={portfolioTheme.surface}
        revealed={cloudsVisible}
        scrollBoost={5}
        scrollBoostDuration={1000}
        intensity="strong"
        speed={2}
      />
      <div className="theme-content relative z-10">
        {children}
        <Cursor />
      </div>
    </div>
  );
};
