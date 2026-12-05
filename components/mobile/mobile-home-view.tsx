"use client";

import { useEffect, useState } from "react";
import { Contact } from "../home/contact";
import { Hero } from "../home/hero";
import { SelectedProjects } from "../home/selected-projects";
import { MobileDesignShowcase } from "./mobile-design-showcase";
import { ToolsSection } from "../home/tools-section";
import { Overview } from "../home/overview";
import { Header } from "../shared/header";
import { ThemeCanvas } from "../shared/theme-canvas";
import { LenisScroll } from "../shared/lenis-scroll";
import { ExperienceSnapshot } from "../home/experience-snapshot";

const sectionClass =
  "relative flex min-h-[calc(100svh-4rem)] items-center px-6 py-24 sm:px-10 sm:py-28";

export const MobileHomeView = () => {
  const [ready, setReady] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 520);
    const handleScroll = () => setScrolled(true);
    window.addEventListener("scroll", handleScroll, {
      once: true,
      passive: true,
    });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <ThemeCanvas>
      <LenisScroll />
      <Header />
      <main className="relative z-10 divide-y divide-[var(--ink)]/20">
        <section className={`${sectionClass}`}>
          <Hero ready={ready} />
        </section>
        <section className={sectionClass}>
          <Overview />
        </section>
        <section className={sectionClass}>
          <ToolsSection />
        </section>
        <section className={sectionClass}>
          <ExperienceSnapshot />
        </section>
        <section className={sectionClass}>
          <SelectedProjects />
        </section>
        <section className={`${sectionClass} overflow-hidden`}>
          <MobileDesignShowcase />
        </section>
        <section className={sectionClass}>
          <Contact />
        </section>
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
    </ThemeCanvas>
  );
};
