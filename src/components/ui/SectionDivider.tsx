'use client'

import { useEffect, useRef } from 'react'
import { loadGsap } from '@/lib/gsap'
import { shouldSkipHeavyMotion } from '@/lib/devicePerformance'

export function SectionDivider() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lineRef.current || shouldSkipHeavyMotion()) return
    let cleanup: (() => void) | undefined
    let cancelled = false
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return
      const ctx = gsap.context(() => {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: lineRef.current,
              start: 'top 96%',
              once: true,
            },
          }
        )
      })
      ScrollTrigger.refresh()
      cleanup = () => ctx.revert()
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <div
      ref={lineRef}
      className="w-full h-px origin-left"
      style={{ backgroundColor: 'rgba(240,240,255,0.08)' }}
    />
  )
}
