"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../../lib/data";
import { Header } from "../shared/header";
import { ThemeCanvas } from "../shared/theme-canvas";
import { ProjectDetail } from "./project-detail";
import { notifyInkScroll } from "../shared/ink-background";

export const SelectedProjectsView = () => {
  const [active, setActive] = useState(0);
  const activeRef = useRef(active);
  const lock = useRef(false);
  const unlockTimer = useRef<number | null>(null);

  useEffect(() => {
    const queryIndex = Number(
      new URLSearchParams(window.location.search).get("project"),
    );
    if (
      Number.isInteger(queryIndex) &&
      queryIndex >= 0 &&
      queryIndex < projects.length
    ) {
      activeRef.current = queryIndex;
      // The URL is the source of truth when this page is opened from a project card.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActive(queryIndex);
    }
  }, []);

  const goTo = useCallback((next: number) => {
    const target = Math.max(0, Math.min(projects.length - 1, next));
    if (target === activeRef.current || lock.current) return;

    notifyInkScroll();
    lock.current = true;
    activeRef.current = target;
    setActive(target);
    if (unlockTimer.current !== null) window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      lock.current = false;
      unlockTimer.current = null;
    }, 420);
  }, []);

  useEffect(() => {
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= 8) return;
      const next = activeRef.current + (event.deltaY > 0 ? 1 : -1);
      if (next < 0 || next >= projects.length) return;
      event.preventDefault();
      goTo(next);
    };
    const touch = { y: 0 };
    const begin = (event: TouchEvent) => {
      touch.y = event.touches[0].clientY;
    };
    const end = (event: TouchEvent) => {
      const distance = touch.y - event.changedTouches[0].clientY;
      if (Math.abs(distance) > 30)
        goTo(activeRef.current + (distance > 0 ? 1 : -1));
    };
    const key = (event: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goTo(activeRef.current + 1);
      }
      if (["ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goTo(activeRef.current - 1);
      }
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", begin, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchend", end);
      window.removeEventListener("keydown", key);
      if (unlockTimer.current !== null)
        window.clearTimeout(unlockTimer.current);
    };
  }, [goTo]);

  const project = projects[active];
  return (
    <ThemeCanvas>
      <Header />
      <nav className="fixed right-[6vw] top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end 2xl:flex">
        {projects.map((item, index) => (
          <button
            key={item.slug}
            onClick={() => goTo(index)}
            className={`group p-1.5 relative flex items-center gap-0 uppercase tracking-[.16em] transition-all duration-200 ease-out hover:-translate-x-2 hover:text-[var(--deep)] ${
              active === index
                ? "text-[11px] font-semibold text-[var(--deep)]"
                : "text-[9px] font-normal text-[var(--deep)]"
            }`}
          >
            <span>{item.name}</span>
            <span
              aria-hidden="true"
              className={`inline-flex h-3 items-center overflow-hidden transition-[width,margin-left] duration-300 ${active === index ? "ml-1.5 w-1.5" : "ml-0 w-0"}`}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[var(--deep)]" />
            </span>
          </button>
        ))}
      </nav>
      <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-24 sm:px-[6vw]">
        <AnimatePresence mode="wait">
          <ProjectDetail key={project.slug} project={project} />
        </AnimatePresence>
      </main>
    </ThemeCanvas>
  );
};
