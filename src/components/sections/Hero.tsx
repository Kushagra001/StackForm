'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { shouldLoadHeavy3D } from '@/lib/devicePerformance'
import { Button } from '@/components/ui/Button'

type SplineSceneComponent = React.ComponentType<{ paused?: boolean }>

export function Hero() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [SceneComponent, setSceneComponent] = useState<SplineSceneComponent | null>(null)
  const [isSceneVisible, setIsSceneVisible] = useState(true)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => setIsSceneVisible(Boolean(entry?.isIntersecting)),
      { rootMargin: '250px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const win = window as unknown as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    let cancelled = false
    const load = () => {
      if (cancelled) return
      if (shouldLoadHeavy3D()) {
        import('@/components/three/SplineHeroScene').then((mod) => {
          if (!cancelled) setSceneComponent(() => mod.SplineHeroScene as SplineSceneComponent)
        })
      }
    }

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(load, { timeout: 1200 })
      return () => {
        cancelled = true
        if (win.cancelIdleCallback) win.cancelIdleCallback(id)
      }
    }
    const t = setTimeout(load, 1200)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: '#080810' }}
    >
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(79,110,247,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79,110,247,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          top: '-10%',
          right: '-5%',
          width: '55%',
          height: '80%',
          background: 'radial-gradient(ellipse at center, rgba(79,110,247,0.14) 0%, transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          bottom: '0',
          left: '-10%',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(ellipse at center, rgba(79,110,247,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Main layout */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center min-h-screen max-w-350 mx-auto px-6 md:px-12">
        {/* LEFT — content (immediate CSS entrance, no JS load flicker) */}
        <div className="pt-24 pb-8 md:py-20">
          {/* Availability badge */}
          <div
            className="hero-enter-1 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 mb-8"
            style={{
              borderColor: 'rgba(79,110,247,0.3)',
              backgroundColor: 'rgba(79,110,247,0.08)',
              fontSize: '12px',
              letterSpacing: '0.02em',
            }}
          >
            <span style={{ color: '#c5c5e0' }}>Available for new projects</span>
            <a href="#services" style={{ color: '#4f6ef7', textDecoration: 'none' }}>View services →</a>
          </div>

          {/* Headline */}
          <h1
            className="hero-enter-2"
            style={{
              fontFamily: 'var(--font-cal), var(--font-inter), system-ui, sans-serif',
              fontSize: 'clamp(40px, 4.2vw, 78px)',
              lineHeight: '1.0',
              letterSpacing: '-0.025em',
              color: '#f0f0ff',
              marginBottom: '28px',
              fontWeight: 700,
            }}
          >
            Built as systems.<br />
            <span
              style={{
                color: '#4f6ef7',
                display: 'inline-block',
              }}
            >
              Not just
            </span>
            <br />
            websites.
          </h1>

          {/* Subtext */}
          <p
            className="hero-enter-3"
            style={{
              fontSize: '17px',
              lineHeight: '1.7',
              color: '#9898b8',
              maxWidth: '420px',
              marginBottom: '40px',
            }}
          >
            I build conversion-focused websites with automation wired in.
            Lead capture, CRM integration, email sequences; systems that
            work while you sleep.
          </p>

          {/* CTAs */}
          <div className="hero-enter-4" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '52px' }}>
            <Button variant="blue" size="lg" href="#work">
              See the work
            </Button>
            <Button variant="ghost" size="lg" href="#contact">
              Start a project →
            </Button>
          </div>

          {/* Stats row */}
          <div
            className="hero-enter-5"
            style={{
              paddingTop: '28px',
              borderTop: '1px solid rgba(240,240,255,0.07)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-jetbrains, monospace)',
                  fontSize: '11px',
                  color: '#686888',
                  letterSpacing: '0.05em',
                }}
              >
                <span style={{ color: '#4f6ef7' }}>●</span>
                <span>METRICS</span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#0d0d18',
                border: '1px solid rgba(240, 240, 255, 0.05)',
                borderRadius: '8px',
                padding: '16px 20px',
                fontFamily: 'var(--font-jetbrains, monospace)',
                fontSize: '12px',
                color: '#c5c5e0',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                <div>
                  <div style={{ color: '#8c8ca8', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Projects</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: '#f0f0ff', fontFamily: 'var(--font-display, sans-serif)' }}>05</div>
                </div>
                <div>
                  <div style={{ color: '#8c8ca8', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Automations</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: '#f0f0ff', fontFamily: 'var(--font-display, sans-serif)' }}>03</div>
                </div>
                <div>
                  <div style={{ color: '#8c8ca8', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Uptime</div>
                  <div style={{ fontSize: '20px', fontWeight: 600, color: '#f0f0ff', fontFamily: 'var(--font-display, sans-serif)' }}>100%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — 3D scene */}
        <div
          ref={sceneRef}
          className="relative h-[340px] sm:h-[440px] md:h-screen flex items-center justify-center pb-12 md:pb-0"
        >
          {/* Scene container */}
          <div className="relative w-full h-full md:h-[640px]">
            {SceneComponent ? (
              <div
                className="w-full h-full"
                style={{
                  visibility: isSceneVisible ? 'visible' : 'hidden',
                  pointerEvents: isSceneVisible ? 'auto' : 'none',
                }}
              >
                <SceneComponent paused={!isSceneVisible} />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at 30% 30%, rgba(79,110,247,0.04), transparent 40%)',
                  }}
                />
                <Image
                  src="/sphere-fallback.png"
                  alt="Interactive 3D Sphere Fallback"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                  className="object-contain pointer-events-none select-none hero-sphere-float"
                />
              </div>
            )}

            {/* Floating label — top left of scene */}
            <div
              className="hidden sm:block hero-badge-float-1"
              style={{
                position: 'absolute',
                top: '10%',
                left: '20%',
                background: 'rgba(13,13,24,0.92)',
                border: '1px solid rgba(79,110,247,0.25)',
                borderRadius: '12px',
                padding: '12px 16px',
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: '10px', color: '#686888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px', fontFamily: 'var(--font-jetbrains, monospace)' }}>
                Core Stack
              </div>
              <div style={{ fontSize: '13px', color: '#c5c5e0', fontWeight: 500 }}>Next.js · TypeScript</div>
            </div>

            {/* Floating label — bottom right of scene */}
            <div
              className="hidden sm:block hero-badge-float-2"
              style={{
                position: 'absolute',
                bottom: '8%',
                right: '14%',
                background: 'rgba(13,13,24,0.92)',
                border: '1px solid rgba(79,110,247,0.25)',
                borderRadius: '12px',
                padding: '12px 16px',
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: '10px', color: '#686888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px', fontFamily: 'var(--font-jetbrains, monospace)' }}>
                Performance
              </div>
              <div style={{ fontSize: '13px', color: '#c5c5e0', fontWeight: 500 }}>95+ PageSpeed Target</div>
            </div>

            {/* Floating label — top right */}
            <div
              className="hidden sm:block hero-badge-float-3"
              style={{
                position: 'absolute',
                top: '35%',
                right: '0%',
                background: 'rgba(13,13,24,0.92)',
                border: '1px solid rgba(79,110,247,0.25)',
                borderRadius: '12px',
                padding: '12px 16px',
                zIndex: 10,
              }}
            >
              <div style={{ fontSize: '10px', color: '#686888', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px', fontFamily: 'var(--font-jetbrains, monospace)' }}>
                Integrations
              </div>
              <div style={{ fontSize: '13px', color: '#c5c5e0', fontWeight: 500 }}>CRM · Email · Sanity</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2"
        style={{ opacity: 0.45 }}
      >
        <span style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#686888', textTransform: 'uppercase', fontFamily: 'var(--font-jetbrains, monospace)' }}>
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(79,110,247,0.8), transparent)',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-enter-1 { animation: heroEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.04s both; }
        .hero-enter-2 { animation: heroEnter 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both; }
        .hero-enter-3 { animation: heroEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.18s both; }
        .hero-enter-4 { animation: heroEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both; }
        .hero-enter-5 { animation: heroEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both; }
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes fallbackSphereFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
          50% { transform: translateY(-10px) rotate(3deg) scale(1.025); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
        .hero-sphere-float { animation: fallbackSphereFloat 5.5s ease-in-out infinite; }
        @media (min-width: 768px) {
          .hero-badge-float-1 { animation: heroFloat 4s ease-in-out infinite; }
          .hero-badge-float-2 { animation: heroFloat 5s ease-in-out infinite 1.5s; }
          .hero-badge-float-3 { animation: heroFloat 4.5s ease-in-out infinite 0.8s; }
        }
      `}</style>
    </section>
  )
}
