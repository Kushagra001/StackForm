"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { loadGsap } from "@/lib/gsap";
import { shouldUseSmoothScroll } from "@/lib/devicePerformance";

interface LenisLike {
  raf: (time: number) => void;
  destroy: () => void;
  on: (event: string, cb: () => void) => void;
  resize: () => void;
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<LenisLike | null>(null);

  useEffect(() => {
    if (!shouldUseSmoothScroll()) return;

    let rafId: number | undefined;
    let cancelled = false;

    Promise.all([import("lenis"), loadGsap()]).then(
      ([{ default: Lenis }, { ScrollTrigger }]) => {
        if (cancelled) return;

        const lenis = new Lenis({
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
        }) as unknown as LenisLike;

        lenisRef.current = lenis;
        // Keep GSAP ScrollTrigger synchronized with Lenis smooth scroll
        lenis.on("scroll", () => ScrollTrigger.update());

        function raf(time: number) {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);
      }
    );

    return () => {
      cancelled = true;
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    // Recalculate Lenis bounds and ScrollTrigger positions on route transitions
    const timer = setTimeout(() => {
      lenisRef.current?.resize();
      loadGsap().then(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }, 120);
    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
