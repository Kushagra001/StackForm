'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Application } from '@splinetool/runtime'
import type { SPEObject } from '@splinetool/runtime'
import { prefersReducedMotion } from '@/lib/devicePerformance'

interface SplineHeroSceneProps {
  scenePath?: string
  paused?: boolean
}

function findRotatableTarget(app: Application): SPEObject | undefined {
  for (const name of ['Clones', 'Scene 1', 'Instance']) {
    const found = app.findObjectByName(name)
    if (found) return found
  }
  return app.getAllObjects().find((obj) => !/camera|light|group|sphere/i.test(obj.name))
}

export function SplineHeroScene({
  scenePath = '/scene.splinecode',
  paused = false,
}: SplineHeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const appRef = useRef<Application | null>(null)
  const targetRef = useRef<SPEObject | null>(null)
  const baseRotationRef = useRef<{ x: number; y: number; z: number } | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const pausedRef = useRef(paused)
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    pausedRef.current = paused
    const app = appRef.current
    if (!app) return
    try {
      if (paused) app.stop()
      else app.play()
    } catch {
      // ignore if runtime disposed
    }
  }, [paused])

  useEffect(() => {
    const onPointerMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointerRef.current = { x: nx, y: ny }
    }
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    return () => window.removeEventListener('mousemove', onPointerMove)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || timedOut) return

    let disposed = false
    let isLoaded = false
    let rafId = 0

    const timeoutId = setTimeout(() => {
      if (!isLoaded && !disposed) {
        console.warn('Spline load timed out. Falling back to static image.')
        setTimedOut(true)
      }
    }, 9000)

    const app = new Application(canvas, { renderMode: 'continuous' })
    appRef.current = app

    app
      .load(scenePath)
      .then(() => {
        if (disposed) return
        isLoaded = true
        clearTimeout(timeoutId)

        const target = findRotatableTarget(app)
        const internals = app as unknown as {
          _camera?: {
            position?: { x: number; y: number; z: number }
            translateX?: (d: number) => void
            updateProjectionMatrix?: () => void
          }
          _controls?: { target?: { x: number; y: number; z: number }; update?: () => void }
        }
        const cam = internals._camera

        if (target) {
          targetRef.current = target
          baseRotationRef.current = {
            x: target.rotation.x,
            y: target.rotation.y,
            z: target.rotation.z,
          }
        }

        // Pan camera right so the sphere (at world x≈-26) sits centered inside the canvas without moving scene lights/shaders
        if (cam?.translateX) {
          cam.translateX(130)
          cam.updateProjectionMatrix?.()
        } else if (cam?.position) {
          cam.position.x += 130
        }
        if (internals._controls?.target) {
          internals._controls.target.x += 130
          internals._controls.update?.()
        }

        try {
          app.setZoom(0.84)
        } catch {
          // ignore if zoom unsupported
        }

        if (pausedRef.current) {
          app.stop()
        }

        setLoaded(true)

        const disableParallax = prefersReducedMotion()
        let lastTime = performance.now()
        let angle = 0
        let smoothPtrX = 0
        let smoothPtrY = 0

        const tick = (now: number) => {
          if (disposed) return
          const dt = Math.min((now - lastTime) / 1000, 0.05)
          lastTime = now

          const obj = targetRef.current
          const base = baseRotationRef.current
          if (obj && base && !pausedRef.current) {
            angle += dt * 0.45
            if (!disableParallax) {
              smoothPtrX += (pointerRef.current.x - smoothPtrX) * 0.06
              smoothPtrY += (pointerRef.current.y - smoothPtrY) * 0.06
            }

            obj.rotation.y = base.y + angle + smoothPtrX * 0.3
            obj.rotation.x = base.x + Math.sin(angle * 1.4) * 0.14 + smoothPtrY * 0.2
            obj.rotation.z = base.z + Math.cos(angle * 0.9) * 0.08
          }

          rafId = requestAnimationFrame(tick)
        }

        rafId = requestAnimationFrame(tick)
      })
      .catch(() => {
        if (!disposed) {
          clearTimeout(timeoutId)
          setTimedOut(true)
        }
      })

    return () => {
      disposed = true
      clearTimeout(timeoutId)
      if (rafId) cancelAnimationFrame(rafId)
      appRef.current = null
      targetRef.current = null
      try {
        app.dispose()
      } catch {
        // ignore dispose error
      }
    }
  }, [scenePath, timedOut])

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Premium micro-animated high-tech loader */}
      {!loaded && !timedOut && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '80px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                border: '1px solid rgba(79, 110, 247, 0.25)',
                borderRadius: '50%',
                animation: 'splineLoaderPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              }}
            />
            <div
              style={{
                position: 'absolute',
                width: '48px',
                height: '48px',
                border: '2px solid rgba(79, 110, 247, 0.1)',
                borderTopColor: '#4f6ef7',
                borderRadius: '50%',
                animation: 'splineLoaderSpin 1s linear infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-jetbrains, monospace)',
                fontSize: '9px',
                letterSpacing: '0.1em',
                color: '#4f6ef7',
                animation: 'splineLoaderPulse 1s infinite alternate',
              }}
            >
              LOAD
            </span>
          </div>
        </div>
      )}

      {/* High-quality matching fallback image */}
      <Image
        src="/sphere-fallback.png"
        alt="Interactive 3D Sphere Fallback"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-contain pointer-events-none select-none hero-sphere-float"
        style={{
          opacity: loaded ? 0 : 1,
          transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 1,
        }}
      />

      {/* Interactive Local Spline Canvas */}
      {!timedOut && (
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            left: 0,
            top: 0,
            display: 'block',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            zIndex: 1,
          }}
        />
      )}

      <style>{`
        @keyframes splineLoaderSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes splineLoaderPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
