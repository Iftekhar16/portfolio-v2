"use client";

import { useEffect, useRef, useState } from "react";

export const PullToRefresh = () => {
  const [distance, setDistance] = useState(0);
  const distanceRef = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return;

    let startY = 0;
    let tracking = false;
    const onTouchStart = (event: TouchEvent) => {
      if (window.scrollY <= 0) {
        startY = event.touches[0]?.clientY ?? 0;
        tracking = true;
      }
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!tracking) return;
      const next = Math.min(96, Math.max(0, (event.touches[0]?.clientY ?? 0) - startY));
      distanceRef.current = next;
      setDistance(next);
    };
    const onTouchEnd = () => {
      const shouldRefresh = tracking && distanceRef.current >= 72;
      tracking = false;
      distanceRef.current = 0;
      setDistance(0);
      if (shouldRefresh) window.location.reload();
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  if (distance < 8) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-3 z-[100] -translate-x-1/2 rounded-full bg-[var(--primary)] px-3 py-1 text-[9px] uppercase tracking-[.16em] text-[var(--ink)]"
      style={{ opacity: Math.min(1, distance / 72) }}
    >
      {distance >= 72 ? "Release to refresh" : "Pull to refresh"}
    </div>
  );
};
