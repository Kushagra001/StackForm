"use client";

import { useEffect, useRef, RefObject } from "react";
import { loadGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/devicePerformance";

interface UseRevealOptions {
  y?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  threshold?: number;
}

export function useReveal<T extends HTMLElement>(
  options: UseRevealOptions = {}
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const {
    y = 28,
    opacity = 0,
    duration = 0.7,
    stagger = 0.1,
    delay = 0,
    threshold = 0.12,
  } = options;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    const children = el.children.length > 0 ? Array.from(el.children) : [el];

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          children,
          { opacity, y },
          {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: `top ${(1 - threshold) * 100}%`,
              once: true,
            },
          }
        );
      });
      cleanup = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [y, opacity, duration, stagger, delay, threshold]);

  return ref;
}
