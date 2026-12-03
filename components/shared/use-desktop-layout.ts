"use client";

import { useEffect, useLayoutEffect, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export const useDesktopLayout = () => {
  // The server cannot know the viewport. Keep the initial snapshot neutral so
  // mobile/tablet screens never render the desktop layout before hydration.
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  // Resolve the viewport before paint, avoiding a visible responsive-layout
  // swap while still keeping the server and client snapshots consistent.
  useIsomorphicLayoutEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isDesktop;
};
