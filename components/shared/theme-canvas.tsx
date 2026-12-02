"use client";

import { useEffect, useState } from "react";
import { Cursor } from "./cursor";
import { InkBackground } from "./ink-background";

const INK_COLORS: [string, string] = ["#c45850", "#a9443f"];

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
      style={
        {
          "--bg": "#ffffff",
          "--primary": "#a9443f",
          "--ink": "#ffffff",
          "--deep": "#f2e9e6",
          "--glow": "#c45850",
          "--ink-color-1": "#c45850",
          "--ink-color-2": "#a9443f",
          "--ink-overlay-blur": "15px",
          "--grain-opacity": "0.16",
          "--grain-size": "512px",
        } as React.CSSProperties
      }
      className={`theme-canvas relative isolate min-h-screen font-sans text-[var(--ink)] ${contentReady ? "is-content-ready" : ""}`}
    >
      <InkBackground
        colors={INK_COLORS}
        revealed={cloudsVisible}
        // intensity="strong"
        // speed={5}
      />
      <div className="theme-content relative z-10">
        {children}
        <Cursor />
      </div>
    </div>
  );
};
