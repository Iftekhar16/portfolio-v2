"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Contact } from "../components/home/contact";
import { Hero } from "../components/home/hero";
import { SelectedProjects } from "../components/home/selected-projects";
import { ToolsSection } from "../components/home/tools-section";
import { Overview } from "../components/home/overview";
import { DesignShowcase } from "../components/home/design-showcase";
import { Header } from "../components/shared/header";
import { MobileHomeView } from "../components/mobile/mobile-home-view";
import { useDesktopLayout } from "../components/shared/use-desktop-layout";
import { notifyInkScroll } from "../components/shared/ink-background";
import { ExperienceSnapshot } from "../components/home/experience-snapshot";
import { PageLoader } from "../components/shared/page-loader";

const sections = [
  "intro",
  "overview",
  "stack",
  "experience",
  "projects",
  "showcase",
  "contact",
];

const HomeView = ({ loaderDone }: { loaderDone: boolean }) => {
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const lock = useRef(false);

  const goTo = useCallback(
    (next: number) => {
      if (!loaderDone) return;

      const target = Math.max(0, Math.min(sections.length - 1, next));
      if (target === active || lock.current) return;

      notifyInkScroll();
      lock.current = true;
      setActive(target);
      setScrolled(true);
      window.setTimeout(() => {
        lock.current = false;
      }, 560);
    },
    [active, loaderDone],
  );

  useEffect(() => {
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      if (Math.abs(event.deltaY) > 8)
        goTo(active + (event.deltaY > 0 ? 1 : -1));
    };
    const touch = { y: 0 };
    const touchBegin = (event: TouchEvent) => {
      touch.y = event.touches[0].clientY;
    };
    const touchEnd = (event: TouchEvent) => {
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
    window.addEventListener("touchstart", touchBegin, { passive: true });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchBegin);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("keydown", key);
    };
  }, [active, goTo]);

  return (
    <>
      <Header />
      <nav className="fixed right-[6vw] top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end 2xl:flex">
        {sections.map((name, index) => (
          <button
            key={name}
            onClick={() => goTo(index)}
            // className={`flex gap-2 uppercase tracking-[.16em] transition-[font-size,font-weight,color] duration-200 ease-out ${active === index ? "text-[12px] font-semibold text-[var(--deep)]" : "text-[9px] font-normal text-[var(--deep)]"}`}
            className={`group p-1.5 relative flex items-center gap-0 uppercase tracking-[.16em] transition-all duration-200 ease-out hover:-translate-x-2 hover:text-[var(--deep)] ${
              active === index
                ? "text-[9px] font-normal text-[var(--deep)]"
                : "text-[9px] font-normal text-[var(--deep)]"
            }`}
          >
            <span>{name}</span>
            <span
              aria-hidden="true"
              className={`inline-flex h-3 items-center overflow-hidden transition-[width,margin-left] duration-300 ${active === index ? "ml-1.5 w-1.5" : "ml-0 w-0"}`}
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[var(--deep)]" />
            </span>
          </button>
        ))}
      </nav>
      <main className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
        <AnimatePresence mode="wait">
          <motion.section
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl"
          >
            {active === 0 && <Hero ready={loaderDone} />}
            {active === 1 && <Overview />}
            {active === 2 && <ToolsSection />}
            {active === 3 && <ExperienceSnapshot />}
            {active === 4 && <SelectedProjects />}
            {active === 5 && <DesignShowcase />}
            {active === 6 && <Contact />}
          </motion.section>
        </AnimatePresence>
      </main>
      {!scrolled && (
        <div className="scroll-cue fixed bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center text-[9px] uppercase tracking-[.2em] text-[var(--deep)]">
          Scroll to explore
          <span className="scroll-cue-arrows ml-2" aria-hidden="true">
            <span className="scroll-cue-arrow">↓</span>
            <span className="scroll-cue-arrow">↓</span>
          </span>
        </div>
      )}
    </>
  );
};

const Page = ({ loaderDone }: { loaderDone: boolean }) => {
  const isDesktop = useDesktopLayout();
  if (isDesktop === null) return null;
  return isDesktop ? (
    <HomeView loaderDone={loaderDone} />
  ) : (
    <MobileHomeView loaderDone={loaderDone} />
  );
};

const HomePage = () => {
  const [loaderDone, setLoaderDone] = useState(false);

  return (
    <>
      <Page loaderDone={loaderDone} />
      {!loaderDone && <PageLoader onComplete={() => setLoaderDone(true)} />}
    </>
  );
};

export default HomePage;
