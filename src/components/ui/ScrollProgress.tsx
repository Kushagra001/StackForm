'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { loadGsap } from '@/lib/gsap'

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    let cleanup: (() => void) | undefined
    let resizeObs: ResizeObserver | undefined
    let cancelled = false

    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled || !barRef.current) return
      const ctx = gsap.context(() => {
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      })

      resizeObs = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })
      resizeObs.observe(document.body)

      ScrollTrigger.refresh()
      cleanup = () => {
        resizeObs?.disconnect()
        ctx.revert()
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [pathname])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-sf-border origin-left scale-x-0 pointer-events-none"
      ref={barRef}
      style={{ background: '#4f6ef7' }}
    />
  )
}
