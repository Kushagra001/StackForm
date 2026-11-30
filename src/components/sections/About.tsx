'use client'

import { AbstractAvatar } from '@/components/ui/AbstractAvatar'
import { useEffect, useRef } from 'react'
import { Gauge, LifeBuoy, ShieldCheck, Terminal } from 'lucide-react'
import { loadGsap } from '@/lib/gsap'
import { shouldSkipHeavyMotion } from '@/lib/devicePerformance'

const guarantees = [
  {
    badge: 'Sub-Second Load Guarantee',
    Icon: Gauge,
    headline: 'Guaranteed 95+ Mobile PageSpeed',
    description:
      "Every deployment is tuned for sub-second Core Web Vitals. If your mobile build doesn't score 95+ on Google PageSpeed, I optimize it for free until it does.",
  },
  {
    badge: 'Production-Grade TypeScript',
    Icon: Terminal,
    headline: 'Zero-Headache Codebase',
    description:
      'Strictly typed Next.js 16, clean Tailwind CSS, and scalable component architecture. Clean handover with complete documentation; no spaghetti code or vendor lock-in.',
  },
  {
    badge: '100% Direct Communication',
    Icon: ShieldCheck,
    headline: 'Direct Engineer Access',
    description:
      'You communicate directly with me on WhatsApp, Slack, or email. No account managers, no junior offshore handoffs, and real-time sprint updates.',
  },
  {
    badge: '14-Day Post-Launch Warranty',
    Icon: LifeBuoy,
    headline: 'Launch Peace of Mind',
    description:
      'Two full weeks of post-launch bug fixing, UI adjustments, and priority technical support included with every sprint at zero extra charge.',
  },
]

const metrics = [
  { value: '5+', label: 'Production Builds', sub: 'Shipped & interactive' },
  { value: '< 0.8s', label: 'Target Load Time', sub: 'Measured Core Web Vitals' },
  { value: '5–7 Days', label: 'Sprint Turnaround', sub: 'Rapid, defined delivery' },
  { value: '100%', label: 'Direct Communication', sub: 'Engineer-to-founder' },
]

const stack = [
  'React 19',
  'Next.js 16',
  'TypeScript',
  'Tailwind CSS',
  'GSAP',
  'Framer Motion',
  'Node.js',
  'Sanity CMS',
  'Make.com',
  'Airtable',
]

function TerminalBlock() {
  return (
    <div
      className="rounded-xl border border-sf-border p-6"
      style={{
        backgroundColor: '#0d0d18',
        fontFamily: 'var(--font-jetbrains, monospace)',
      }}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-1.5 mb-5">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
        ))}
        <span className="text-sf-white-faint ml-2" style={{ fontSize: '11px' }}>
          kushagra.json
        </span>
      </div>
      {/* JSON */}
      <div className="leading-6" style={{ fontSize: '12px' }}>
        <span className="text-sf-white-faint">{'{'}</span>
        <br />
        <span className="pl-4 text-sf-blue">&quot;name&quot;</span>
        <span className="text-sf-white-faint">: </span>
        <span className="text-green-400">&quot;Kushagra Singh Negi&quot;</span>,
        <br />
        <span className="pl-4 text-sf-blue">&quot;location&quot;</span>
        <span className="text-sf-white-faint">: </span>
        <span className="text-green-400">&quot;Jaipur, India&quot;</span>,
        <br />
        <span className="pl-4 text-sf-blue">&quot;role&quot;</span>
        <span className="text-sf-white-faint">: </span>
        <span className="text-green-400">&quot;Full-stack + Automation&quot;</span>,
        <br />
        <span className="pl-4 text-sf-blue">&quot;stack&quot;</span>
        <span className="text-sf-white-faint">: [</span>
        <br />
        {stack.map((s, idx) => (
          <span key={s} className="pl-8 text-yellow-300 block">
            &quot;{s}&quot;{idx < stack.length - 1 ? ',' : ''}
          </span>
        ))}
        <span className="pl-4 text-sf-white-faint">],</span>
        <br />
        <span className="pl-4 text-sf-blue">&quot;available&quot;</span>
        <span className="text-sf-white-faint">: </span>
        <span className="text-green-400">true</span>
        <br />
        <span className="text-sf-white-faint">{'}'}</span>
      </div>
    </div>
  )
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (shouldSkipHeavyMotion()) return
    let cleanup: (() => void) | undefined
    let cancelled = false
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return
      const ctx = gsap.context(() => {
        gsap.from('.about-heading', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-heading',
            start: 'top 96%',
            once: true,
          },
        })
        gsap.from('.about-card', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-guarantees',
            start: 'top 96%',
            once: true,
          },
        })
        gsap.from('.about-metrics > div', {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-metrics',
            start: 'top 96%',
            once: true,
          },
        })
        gsap.from('.about-profile-left', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-profile',
            start: 'top 96%',
            once: true,
          },
        })
        gsap.from('.about-right', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-profile',
            start: 'top 96%',
            once: true,
          },
        })
      }, containerRef)
      ScrollTrigger.refresh()
      cleanup = () => ctx.revert()
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <section id="about" ref={containerRef} className="pt-20 pb-12" style={{ backgroundColor: '#080810' }}>
      <div className="max-w-5xl mx-auto px-8">
        {/* ROW 1 — Standard Heading */}
        <div className="mb-14 about-heading">
          <p
            className="text-sf-blue mb-4 uppercase tracking-widest"
            style={{ fontSize: '10px', fontFamily: 'var(--font-jetbrains, monospace)' }}
          >
            ENGINEERED FOR SCALE
          </p>
          <h2
            className="text-sf-white leading-[1.05] tracking-tight mb-4"
            style={{
              fontFamily: 'var(--font-cal), var(--font-inter), sans-serif',
              fontSize: 'clamp(36px, 5vw, 68px)',
            }}
          >
            The Stackform Standard.
          </h2>
          <p
            className="text-sf-white-dim max-w-2xl leading-relaxed"
            style={{ fontSize: '16px', lineHeight: '1.7' }}
          >
            How I build differently: zero technical debt, guaranteed sub-second speeds, and automated workflows from day one.
          </p>
        </div>

        {/* ROW 2 — 4-Card Production Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 about-guarantees mb-16">
          {guarantees.map(({ badge, Icon, headline, description }) => (
            <div
              key={headline}
              className="about-card rounded-xl border border-sf-border p-7 transition-colors duration-300 hover:border-sf-blue/40"
              style={{ backgroundColor: '#0d0d18' }}
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0"
                  style={{ backgroundColor: 'rgba(79,110,247,0.15)' }}
                >
                  <Icon size={18} className="text-sf-blue" />
                </div>
                <span
                  className="text-sf-white-faint uppercase tracking-wider text-right"
                  style={{ fontSize: '10px', fontFamily: 'var(--font-jetbrains, monospace)' }}
                >
                  {badge}
                </span>
              </div>

              <h3
                className="text-sf-white mb-2.5"
                style={{
                  fontFamily: 'var(--font-cal), var(--font-inter), sans-serif',
                  fontSize: '21px',
                }}
              >
                {headline}
              </h3>

              <p
                className="text-sf-white-dim leading-relaxed"
                style={{ fontSize: '14px', lineHeight: '1.7' }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* ROW 3 — Stats Counter Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 pb-16 border-b border-sf-border about-metrics">
          {metrics.map(({ value, label, sub }) => (
            <div
              key={label}
              className="rounded-xl border border-sf-border p-5"
              style={{ backgroundColor: '#0d0d18' }}
            >
              <div
                className="text-sf-white mb-1"
                style={{
                  fontFamily: 'var(--font-cal), var(--font-inter), sans-serif',
                  fontSize: '28px',
                }}
              >
                {value}
              </div>
              <div className="text-sm text-sf-white-dim">{label}</div>
              <div
                className="text-sf-white-faint mt-1"
                style={{ fontSize: '11px', fontFamily: 'var(--font-jetbrains, monospace)' }}
              >
                {sub}
              </div>
            </div>
          ))}
        </div>

        {/* ROW 4 — Engineer Profile + Terminal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start about-profile">
          {/* Col 1: Avatar */}
          <div className="flex flex-col items-center md:items-start gap-4 about-profile-left self-start">
            <AbstractAvatar />
            <div>
              <div
                className="text-sf-white"
                style={{
                  fontFamily: 'var(--font-cal), var(--font-inter), sans-serif',
                  fontSize: '20px',
                }}
              >
                Kushagra Singh Negi
              </div>
              <div className="text-sm text-sf-white-dim mt-1">
                Senior Next.js Engineer · Jaipur, India
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-sf-white-faint">Booking sprints for this month</span>
              </div>
            </div>
          </div>

          {/* Col 2: Short copy */}
          <div
            className="space-y-4 text-sf-white-dim leading-relaxed about-profile-left mt-0 pt-0 self-start"
            style={{ fontSize: '14px' }}
          >
            <p>
              I&apos;m Kushagra, a full-stack Next.js engineer based in Jaipur, India.
              I build conversion-focused websites with automation wired in from
              day one: lead capture, CRM sync, and instant client confirmations
              running automatically.
            </p>
            <p>
              I take on a focused number of productized sprints at a time so
              you work directly with me: no middlemen, no offshore handoffs,
              and rapid 5–7 day turnaround on landing page builds.
            </p>
            <p>
              Engagements start at $750 for landing page sprints and $1,600–$5,000+
              for full automation systems and custom platforms.
            </p>
          </div>

          {/* Col 3: Terminal */}
          <div className="about-right self-start">
            <TerminalBlock />
          </div>
        </div>
      </div>
    </section>
  )
}
