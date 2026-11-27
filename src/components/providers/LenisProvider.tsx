"use client";

import { useEffect } from "react";
import { shouldUseSmoothScroll } from "@/lib/devicePerformance";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Use native compositor scrolling on mobile, touch, and low-end hardware.
    if (!shouldUseSmoothScroll()) return;

    let rafId: number | undefined;
    let cancelled = false;
    let lenisInstance: { raf: (time: number) => void; destroy: () => void } | null = null;

    // Lazy-load Lenis after page is interactive to keep it off the critical path
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenisInstance = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
      });

      function raf(time: number) {
        lenisInstance!.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  return <>{children}</>;
}
