"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "../shared/header";
import { ThemeCanvas } from "../shared/theme-canvas";
import { Contact } from "./contact";
import { Education } from "./education";
import { Experience } from "./experience";
import { AboutIntro } from "./about-intro";
import { notifyInkScroll } from "../shared/ink-background";

const labels = ["intro", "experience", "education", "contact"];

export const AboutView = () => {
  const [active, setActive] = useState(0);
  const lock = useRef(false);
  const goTo = useCallback(
    (next: number) => {
      const target = Math.max(0, Math.min(3, next));
      if (target === active || lock.current) return;
      notifyInkScroll();
      lock.current = true;
      setActive(target);
      window.setTimeout(() => {
        lock.current = false;
      }, 560);
    },
    [active],
  );

  useEffect(() => {
    let sectionTimer: number | undefined;
    if (window.location.search.includes("section=experience")) {
      sectionTimer = window.setTimeout(() => setActive(1), 0);
    }

    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      if (Math.abs(event.deltaY) > 8)
        goTo(active + (event.deltaY > 0 ? 1 : -1));
    };
    const touch = { y: 0 };
    const begin = (event: TouchEvent) => {
      touch.y = event.touches[0].clientY;
    };
    const end = (event: TouchEvent) => {
      const distance = touch.y - event.changedTouches[0].clientY;
      if (Math.abs(distance) > 30) goTo(active + (distance > 0 ? 1 : -1));
    };
    const key = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goTo(active + 1);
      }
      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goTo(active - 1);
      }
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", begin, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      if (sectionTimer) window.clearTimeout(sectionTimer);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchend", end);
      window.removeEventListener("keydown", key);
    };
  }, [active, goTo]);

  return (
    <ThemeCanvas>
      <Header />
      <nav className="fixed right-[6vw] top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end 2xl:flex">
        {labels.map((label, index) => (
          <button
            key={label}
            onClick={() => goTo(index)}
            className={`group p-1.5 relative flex items-center gap-0 uppercase tracking-[.16em] transition-all duration-200 ease-out hover:-translate-x-2 hover:text-[var(--deep)] ${
              active === index
                ? "text-[9px] font-normal text-[var(--deep)]"
                : "text-[9px] font-normal text-[var(--deep)]"
            }`}
          >
            <span>{label}</span>
            <span
              aria-hidden="true"
              className={`inline-flex h-3 items-center overflow-hidden transition-[width,margin-left] duration-300 ${active === index ? "ml-1.5 w-1.5" : "ml-0 w-0"}`}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[var(--deep)]" />
            </span>
          </button>
        ))}
      </nav>
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20 sm:px-[6vw]">
        <AnimatePresence mode="wait">
          <motion.section
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl"
          >
            {active === 0 && <AboutIntro />}
            {active === 1 && <Experience />}
            {active === 2 && <Education />}
            {active === 3 && <Contact />}
          </motion.section>
        </AnimatePresence>
      </main>
    </ThemeCanvas>
  );
};
