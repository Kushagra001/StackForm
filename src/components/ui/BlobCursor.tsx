'use client'

import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"]'
const INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]'

export function BlobCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const hoverCapable = window.matchMedia('(hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(
        finePointer.matches &&
          hoverCapable.matches &&
          !reducedMotion.matches &&
          window.innerWidth >= 768
      )
    }

    updateEnabled()
    window.addEventListener('resize', updateEnabled)
    finePointer.addEventListener('change', updateEnabled)
    hoverCapable.addEventListener('change', updateEnabled)
    reducedMotion.addEventListener('change', updateEnabled)

    return () => {
      window.removeEventListener('resize', updateEnabled)
      finePointer.removeEventListener('change', updateEnabled)
      hoverCapable.removeEventListener('change', updateEnabled)
      reducedMotion.removeEventListener('change', updateEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const wrapper = wrapperRef.current
    const ring = ringRef.current
    if (!wrapper || !ring) return

    let visible = false
    let hovered = false
    let suppressed = false
    let pressed = false
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let rafId = 0

    const syncAppearance = () => {
      if (!visible || suppressed) {
        ring.style.opacity = '0'
        return
      }
      ring.style.opacity = '1'
      if (pressed) {
        ring.style.transform = 'scale(0.85)'
        ring.style.borderColor = '#4f6ef7'
      } else if (hovered) {
        ring.style.transform = 'scale(1.75)'
        ring.style.borderColor = '#4f6ef7'
      } else {
        ring.style.transform = 'scale(1)'
        ring.style.borderColor = 'rgba(240, 240, 255, 0.24)'
      }
    }

    const tick = () => {
      const dx = targetX - currentX
      const dy = targetY - currentY
      currentX += dx * 0.24
      currentY += dy * 0.24
      wrapper.style.transform = `translate3d(${currentX - 9}px, ${currentY - 9}px, 0)`

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(tick)
      } else {
        currentX = targetX
        currentY = targetY
        wrapper.style.transform = `translate3d(${currentX - 9}px, ${currentY - 9}px, 0)`
        rafId = 0
      }
    }

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        currentX = targetX
        currentY = targetY
        visible = true
        syncAppearance()
      }
      scheduleTick()
    }

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as Element | null
      if (!el) return
      suppressed = Boolean(el.closest(INPUT_SELECTOR))
      hovered = !suppressed && Boolean(el.closest(INTERACTIVE_SELECTOR))
      syncAppearance()
    }

    const onMouseDown = () => {
      pressed = true
      syncAppearance()
    }

    const onMouseUp = () => {
      pressed = false
      syncAppearance()
    }

    const onMouseLeaveWindow = () => {
      visible = false
      hovered = false
      suppressed = false
      pressed = false
      syncAppearance()
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeaveWindow)
    window.addEventListener('blur', onMouseLeaveWindow)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.documentElement.removeEventListener('mouseleave', onMouseLeaveWindow)
      window.removeEventListener('blur', onMouseLeaveWindow)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={wrapperRef}
      data-sf-cursor="ring"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 18,
        height: 18,
        pointerEvents: 'none',
        zIndex: 99999,
        willChange: 'transform',
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      <div
        ref={ringRef}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '9999px',
          border: '1px solid rgba(240, 240, 255, 0.24)',
          opacity: 0,
          transform: 'scale(1)',
          transition:
            'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease-out, opacity 180ms ease-out',
        }}
      />
    </div>
  )
}
