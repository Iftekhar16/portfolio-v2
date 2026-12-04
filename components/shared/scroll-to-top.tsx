"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export const resetScrollPosition = () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });

  // Keep all possible document scroll containers in sync. This matters across
  // browsers and when a route is rendered before the browser finishes restoring
  // its previous scroll position.
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
};

export const ScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    // Next handles the route transition first, so keep the reset scheduled for
    // the next couple of frames as well. This prevents the browser or router
    // from putting the previous page's scroll position back after this effect.
    resetScrollPosition();
    let secondFrame = 0;
    const frame = window.requestAnimationFrame(() => {
      resetScrollPosition();
      secondFrame = window.requestAnimationFrame(resetScrollPosition);
    });
    const timeout = window.setTimeout(resetScrollPosition, 100);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(timeout);
    };
  }, [pathname]);

  return null;
};
