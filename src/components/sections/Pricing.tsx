'use client'

import { useEffect, useRef } from 'react'
import { loadGsap } from '@/lib/gsap'
import { shouldSkipHeavyMotion } from '@/lib/devicePerformance'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'

function selectScope(scope: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sf:select-scope', { detail: scope }))
  }
}

const packages = [
  {
    name: 'Landing Page Sprint',
    price: '$750 – $950',
    duration: '5 – 7 Business Days',
    for: 'Single-service businesses, marketing campaigns, ad landing pages.',
    includes: [
      'Custom Next.js 16 single-page build (up to 5 sections)',
      '95+ Mobile PageSpeed score guaranteed',
      'High-converting lead capture form wired to Email / Airtable',
      'Responsive GSAP & Framer Motion micro-interactions',
      'Automated deployment on Vercel with custom domain setup',
      '14-day post-launch bug warranty',
    ],
  },
  {
    name: 'Business System & Automation',
    price: '$1,600 – $2,400',
    duration: '2 – 3 Weeks',
    for: 'Established businesses needing booking flows and CRM automation.',
    includes: [
      'Everything in Landing Page Sprint',
      'Multi-page architecture + Sanity Headless CMS (edit copy without code)',
      'Automated booking pipeline (Airtable CRM + Twilio SMS / WhatsApp instant confirmation)',
      'Interactive lead qualification wizard / quiz',
      'Google Analytics 4 + conversion event tracking setup',
      '30-day post-launch priority support',
    ],
  },
  {
    name: 'Custom Funnel & Platform',
    price: '$3,200 – $5,000+',
    duration: '3 – 5 Weeks',
    for: 'E-commerce, multi-step SaaS funnels, complex web applications.',
    includes: [
      'Everything in Business System',
      'Custom Shopify Headless or Stripe checkout integration',
      'Multi-step customer qualification funnel & abandoned cart triggers',
      'Custom database architecture (Supabase / PostgreSQL) & user auth',
      'End-to-end webhook architecture (Slack, CRM, payment sync)',
      '30-day dedicated post-launch maintenance & monitoring',
    ],
  },
]

export function Pricing() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (shouldSkipHeavyMotion()) return
    let cleanup: (() => void) | undefined
    let cancelled = false
    loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return
      const ctx = gsap.context(() => {
        gsap.from('.pricing-heading', {
          scrollTrigger: {
            trigger: '.pricing-heading',
            start: 'top 96%',
            once: true,
          },
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
        })
        gsap.from('.pricing-tier-card', {
          scrollTrigger: {
            trigger: '.pricing-grid',
            start: 'top 96%',
            once: true,
          },
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        })
        gsap.from('.agency-whitelabel-card', {
          scrollTrigger: {
            trigger: '.agency-whitelabel-card',
            start: 'top 96%',
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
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
    <section ref={containerRef} id="pricing" className="py-32" style={{ backgroundColor: '#080810' }}>
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-20 pricing-heading">
          <p
            className="text-sf-blue mb-4 uppercase tracking-widest"
            style={{ fontSize: '10px', fontFamily: 'var(--font-jetbrains, monospace)' }}
          >
            PRODUCTIZED SPRINTS
          </p>
          <h2
            className="text-sf-white leading-tight"
            style={{
              fontFamily: 'var(--font-cal), var(--font-inter), sans-serif',
              fontSize: 'clamp(32px, 4vw, 56px)',
            }}
          >
            Clear scope. Rapid delivery.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pricing-grid">
          {packages.map((pkg) => {
            const isHighlighted = pkg.name === 'Business System & Automation'
            return (
              <div
                key={pkg.name}
                className={`pricing-tier-card relative rounded-2xl p-8 border flex flex-col ${
                  isHighlighted
                    ? 'border-sf-blue/50 bg-sf-blue/5'
                    : 'border-sf-border bg-[#0d0d18]'
                }`}
                style={
                  isHighlighted
                    ? { boxShadow: '0 0 40px -10px rgba(79, 110, 247, 0.18)' }
                    : {}
                }
              >
                {isHighlighted && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-sf-blue text-[#080810] text-[10px] uppercase tracking-widest font-bold px-4 py-1 rounded-full whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl text-sf-white font-medium mb-2">{pkg.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl text-sf-white" style={{ fontFamily: 'var(--font-cal), sans-serif' }}>
                    {pkg.price}
                  </span>
                </div>

                <div className="text-sf-white-faint text-sm mb-8 pb-8 border-b border-sf-border/50 space-y-2">
                  <p>
                    <strong className="text-sf-white-dim">Timeline:</strong>{' '}
                    <span className="text-sf-blue font-mono text-xs">{pkg.duration}</span>
                  </p>
                  <p>
                    <strong className="text-sf-white-dim">Best for:</strong> {pkg.for}
                  </p>
                </div>

                <ul className="space-y-4 flex-1">
                  {pkg.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sf-white-dim text-sm leading-relaxed">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isHighlighted ? 'text-sf-blue' : 'text-sf-white-faint'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-sf-border/50">
                  <Button
                    variant={isHighlighted ? 'blue' : 'ghost'}
                    size="md"
                    href="#contact"
                    onClick={() => selectScope(pkg.name)}
                    className="w-full"
                  >
                    Book this sprint →
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Agency White-Label Partner Callout */}
        <div
          className="agency-whitelabel-card pricing-card border border-sf-border rounded-2xl p-8 mt-10 transition-colors duration-300 hover:border-sf-blue/40"
          style={{ backgroundColor: '#0d0d18' }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3">
              <Tag variant="blue" className="uppercase tracking-wider px-3 py-1">
                Agency White-Label Partner
              </Tag>
              <h3
                className="text-2xl text-sf-white font-semibold leading-snug"
                style={{ fontFamily: 'var(--font-cal), var(--font-inter), sans-serif' }}
              >
                Are you a Creative Studio, Branding Agency, or SEO Consultant?
              </h3>
              <p className="text-sf-white-dim text-sm max-w-2xl leading-relaxed">
                I partner with boutique agencies as an on-demand Next.js frontend engineer.
                Fixed-price Figma-to-code sprints ($800–$1,500/site with 4–5 day delivery) or dedicated monthly overflow capacity.
                You keep 100% of the client relationship, branding, and markup; I deliver clean, pixel-perfect code behind the scenes.
              </p>
            </div>
            <Button
              variant="blue"
              size="lg"
              href="#contact"
              onClick={() => selectScope('Agency White-Label')}
              className="whitespace-nowrap shrink-0"
            >
              Inquire About White-Label Bench →
            </Button>
          </div>
        </div>

        <div className="text-center mt-16 pricing-card">
          <p className="text-sf-white-dim">
            Not sure which fits?{' '}
            <a href="#contact" className="text-sf-white hover:text-sf-blue underline underline-offset-4 decoration-sf-border hover:decoration-sf-blue transition-colors">
              A 20-minute call will tell us both.
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
