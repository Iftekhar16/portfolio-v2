"use client";

import { useEffect, useState } from "react";
import { Cursor } from "./cursor";
import { InkBackground } from "./ink-background";
import { portfolioTheme } from "./theme";
import { PullToRefresh } from "./pull-to-refresh";

const INK_COLORS: [string, string] = [
  portfolioTheme.inkColor1,
  portfolioTheme.inkColor2,
];

export const ThemeCanvas = ({ children }: { children: React.ReactNode }) => {
  const [cloudsVisible, setCloudsVisible] = useState(false);
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    let contentTimer: number | undefined;
    const reveal = () => {
      setCloudsVisible(true);
      contentTimer = window.setTimeout(() => setContentReady(true), 500);
    };

    if (document.readyState === "complete") {
      window.requestAnimationFrame(reveal);
    } else {
      window.addEventListener("load", reveal, { once: true });
    }

    return () => {
      window.removeEventListener("load", reveal);
      if (contentTimer !== undefined) window.clearTimeout(contentTimer);
    };
  }, []);

  return (
    <div
      className={`theme-canvas relative isolate min-h-screen font-sans text-[var(--ink)] ${contentReady ? "is-content-ready" : ""}`}
    >
      <InkBackground
        colors={INK_COLORS}
        background={portfolioTheme.surface}
        revealed={cloudsVisible}
        scrollBoost={5}
        // count={20}
        scrollBoostDuration={1000}
        // intensity="subtle"
        intensity="strong"
        speed={2}
      />
      <div className="theme-content relative z-10">
        {children}
        <Cursor />
        <PullToRefresh />
      </div>
    </div>
  );
};
