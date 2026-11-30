'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { Logo } from '@/components/ui/Logo'

const navLinks = [
  { label: 'Work', href: '#work', section: 'work' },
  { label: 'Services', href: '#services', section: 'services' },
  { label: 'Pricing', href: '#pricing', section: 'pricing' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Contact', href: '#contact', section: 'contact' },
]

const mobileLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      if (y < 320) {
        setActive('')
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const hero = document.getElementById('hero')
    const sections = navLinks
      .map(({ section }) => document.getElementById(section))
      .filter(Boolean) as HTMLElement[]

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          if (entry.target.id === 'hero') {
            setActive('')
          } else {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.25 }
    )

    if (hero) obs.observe(hero)
    sections.forEach((el) => obs.observe(el))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      obs.disconnect()
    }
  }, [pathname])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 h-16 transition-colors duration-300 ${
        scrolled ? 'md:backdrop-blur-md' : ''
      }`}
      style={{
        background: scrolled ? 'rgba(8,8,16,0.92)' : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(240,240,255,0.08)'
          : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <Link href="/" className="group shrink-0">
        <Logo size={28} />
      </Link>

      {/* Desktop Nav links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(({ label, href, section }) => {
          const absoluteHref = isHome ? href : `/${href}`
          return (
            <Link
              key={label}
              href={absoluteHref}
              className={`transition-colors duration-200 tracking-wide hover:text-sf-white font-medium ${
                active === section ? 'text-sf-white' : 'text-sf-white-dim'
              }`}
              style={{
                fontSize: '14px',
                fontFamily: 'var(--font-inter)',
                color: active === section ? '#ffffff' : '#c5c5e0',
              }}
            >
              {label}
            </Link>
          )
        })}
      </div>

      {/* Right */}
      <div className="flex items-center">
        <div className="hidden md:block">
          <CopyEmail
            className="text-sm font-medium text-sf-white-dim hover:text-sf-white"
            style={{ color: '#c5c5e0' }}
          />
        </div>
        <div className="flex md:hidden items-center gap-4">
          {mobileLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={isHome ? href : `/${href}`}
              className={`text-xs font-medium transition-colors ${
                label === 'Contact'
                  ? 'text-sf-blue hover:text-sf-white'
                  : 'text-sf-white-dim hover:text-sf-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
