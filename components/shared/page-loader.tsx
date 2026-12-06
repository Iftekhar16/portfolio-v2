"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Tuning knobs for the entrance sequence.
export const LOADER_PANEL_COUNT = 10;
export const LOADER_PANEL_HEIGHT = "10svh";
export const LOADER_EXIT_DURATION = 1;
export const LOADER_EXIT_STAGGER = 0.1;

// const LOADER_EXIT_EASE = [0.76, 0, 0.24, 1] as const;
const LOADER_EXIT_EASE = [0.382, 0.007, 0.01, 0.997] as const;

type PageLoaderProps = {
  onComplete: () => void;
};

export const PageLoader = ({ onComplete }: PageLoaderProps) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const documentElement = document.documentElement;
    const body = document.body;
    const previousDocumentOverflow = documentElement.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousDocumentOverscrollBehavior =
      documentElement.style.overscrollBehavior;
    const previousBodyOverscrollBehavior = body.style.overscrollBehavior;

    // Keep every input surface locked until the loader has completely left.
    documentElement.style.overflow = "hidden";
    body.style.overflow = "hidden";
    documentElement.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    const preventScroll = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const preventScrollKeys = (event: KeyboardEvent) => {
      if (
        [
          " ",
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
        ].includes(event.key)
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    // Capture input before Lenis or page-level handlers can convert it into
    // scrolling. These listeners exist only while the loader is mounted.
    document.addEventListener("wheel", preventScroll, {
      capture: true,
      passive: false,
    });
    document.addEventListener("touchstart", preventScroll, {
      capture: true,
      passive: false,
    });
    document.addEventListener("touchmove", preventScroll, {
      capture: true,
      passive: false,
    });
    document.addEventListener("touchend", preventScroll, {
      capture: true,
      passive: false,
    });
    document.addEventListener("keydown", preventScrollKeys, true);

    const beginExit = () => {
      if (!cancelled) setIsExiting(true);
    };

    const waitForPage = async () => {
      if (document.readyState !== "complete") {
        await new Promise<void>((resolve) => {
          window.addEventListener("load", () => resolve(), {
            once: true,
          });
        });
      }

      if (document.fonts) await document.fonts.ready;
      beginExit();
    };

    void waitForPage();

    return () => {
      cancelled = true;
      documentElement.style.overflow = previousDocumentOverflow;
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overscrollBehavior =
        previousDocumentOverscrollBehavior;
      body.style.overscrollBehavior = previousBodyOverscrollBehavior;
      document.removeEventListener("wheel", preventScroll, true);
      document.removeEventListener("touchstart", preventScroll, true);
      document.removeEventListener("touchmove", preventScroll, true);
      document.removeEventListener("touchend", preventScroll, true);
      document.removeEventListener("keydown", preventScrollKeys, true);
    };
  }, []);

  useEffect(() => {
    if (!isExiting) return;

    const totalDuration =
      LOADER_EXIT_DURATION + (LOADER_PANEL_COUNT - 1) * LOADER_EXIT_STAGGER;

    const timer = window.setTimeout(
      () => {
        onComplete();
      },
      totalDuration * 0.9 * 1000,
    );

    return () => window.clearTimeout(timer);
  }, [isExiting, onComplete]);

  return (
    <div
      className="page-loader-active fixed inset-0 z-50 touch-none overflow-hidden"
      role="status"
      aria-label="Loading"
    >
      {/* Loading text stays fixed in the center of the viewport. */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{
          duration: LOADER_EXIT_DURATION,
          delay: isExiting
            ? (LOADER_PANEL_COUNT - 1 - 4) * LOADER_EXIT_STAGGER
            : 0,
          ease: LOADER_EXIT_EASE,
        }}
      >
        <span className="text-lg font-light uppercase tracking-[.28em] text-[var(--ink)]">
          Loading
        </span>
      </motion.div>

      {/* Independently shrinking panels. */}
      {Array.from({ length: LOADER_PANEL_COUNT }, (_, panelIndex) => (
        <motion.div
          key={panelIndex}
          aria-hidden="true"
          className="page-loader-panel left-0 w-full overflow-hidden bg-[var(--bg)]"
          style={{
            top: `${panelIndex * 10}svh`,
            height: LOADER_PANEL_HEIGHT,
          }}
          initial={{ height: LOADER_PANEL_HEIGHT }}
          animate={{
            height: isExiting ? "0svh" : LOADER_PANEL_HEIGHT,
          }}
          transition={{
            duration: LOADER_EXIT_DURATION,
            delay: isExiting
              ? (LOADER_PANEL_COUNT - 1 - panelIndex) * LOADER_EXIT_STAGGER
              : 0,
            ease: LOADER_EXIT_EASE,
          }}
        />
      ))}
    </div>
  );
};
