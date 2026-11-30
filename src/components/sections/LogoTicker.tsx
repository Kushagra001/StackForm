'use client'

import { useEffect, useRef } from 'react'
import { loadGsap } from '@/lib/gsap'
import { shouldSkipHeavyMotion } from '@/lib/devicePerformance'

const clients = [
  'SaaS startups',
  'D2C brands',
  'Medical clinics',
  'Premium apparel',
  'Marketing consultants',
  'E-commerce founders',
  'Service businesses',
  'Agency clients',
]

export function LogoTicker() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track || shouldSkipHeavyMotion()) return

    let cleanup: (() => void) | undefined
    let obs: IntersectionObserver | undefined
    let cancelled = false

    loadGsap().then(({ gsap }) => {
      if (cancelled) return
      const ctx = gsap.context(() => {
        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 20,
          ease: 'none',
          repeat: -1,
          paused: true,
        })

        // Pause infinite marquee whenever off-screen to avoid idle main-thread/GPU work
        obs = new IntersectionObserver(
          ([entry]) => {
            if (entry?.isIntersecting) tween.play()
            else tween.pause()
          },
          { threshold: 0.05 }
        )
        obs.observe(section)
      })
      cleanup = () => {
        obs?.disconnect()
        ctx.revert()
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  const items = [...clients, ...clients]

  return (
    <div
      ref={sectionRef}
      className="py-8 overflow-hidden border-y border-sf-border"
      style={{ backgroundColor: '#0d0d18' }}
    >
      <div className="flex items-center gap-6 mb-4 px-8">
        <span
          className="text-sf-white-faint shrink-0"
          style={{ fontSize: '11px', fontFamily: 'var(--font-jetbrains, monospace)' }}
        >
          TRUSTED BY SYSTEMS I&apos;VE BUILT FOR:
        </span>
        <div className="h-px flex-1" style={{ background: 'rgba(240,240,255,0.06)' }} />
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24"
          style={{ background: 'linear-gradient(to right, #0d0d18, transparent)' }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24"
          style={{ background: 'linear-gradient(to left, #0d0d18, transparent)' }}
        />

        <div ref={trackRef} className="flex w-max">
          {items.map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-6 px-6">
              <span
                className="whitespace-nowrap text-sf-white-dim font-medium tracking-wide"
                style={{ fontSize: '13px', fontFamily: 'var(--font-inter)' }}
              >
                {item}
              </span>
              <span className="text-sf-blue" style={{ fontSize: '10px' }}>·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
