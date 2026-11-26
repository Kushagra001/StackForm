export interface ProjectWalkthroughConfig {
  headline: string;
  subtext: string;
  durationLabel: string;
  highlights: string[];
  videoUrl?: string;
}

export interface ProjectEnhancement {
  metricBadges: string[];
  subdomainUrl: string;
  fallbackUrl: string;
  walkthrough?: ProjectWalkthroughConfig;
}

const USE_SUBDOMAINS =
  process.env.NEXT_PUBLIC_USE_PROJECT_SUBDOMAINS === "true";

export const PROJECT_ENHANCEMENTS: Record<string, ProjectEnhancement> = {
  arca: {
    metricBadges: [
      "Next.js 16",
      "Sanity CMS",
      "GSAP Smooth Scroll",
      "99/100 Lighthouse",
    ],
    subdomainUrl: "https://arca.stack-form.dev/",
    fallbackUrl: "https://arca-studio.vercel.app/",
    walkthrough: {
      headline: "Interactive System Walkthrough (60 Seconds)",
      subtext:
        "Demonstrating the horizontal-scroll showcase, Sanity CMS live publishing without redeploys, and sub-second route transitions.",
      durationLabel: "0:60 · Architecture Demo",
      highlights: [
        "Horizontal ScrollTrigger",
        "Sanity Schema Sync",
        "99/100 Lighthouse",
      ],
    },
  },
  medica: {
    metricBadges: [
      "Sub-Second Load (0.4s)",
      "Airtable Sync",
      "Twilio WhatsApp & SMS API",
    ],
    subdomainUrl: "https://medica.stack-form.dev/",
    fallbackUrl: "https://medica-sandy.vercel.app/",
    walkthrough: {
      headline: "Interactive System Walkthrough (60 Seconds)",
      subtext:
        "Demonstrating the live mobile appointment booking flow, automated Airtable database creation, and instant SMS/WhatsApp confirmation trigger.",
      durationLabel: "0:60 · Automation Flow",
      highlights: [
        "Mobile Booking Flow",
        "Airtable Record Creation",
        "Twilio SMS & WhatsApp",
      ],
    },
  },
  kern: {
    metricBadges: [
      "Scroll-Driven Storytelling",
      "Tailwind CSS",
      "Sticky Cart Drawer",
      "Mobile-First UX",
    ],
    subdomainUrl: "https://kern.stack-form.dev/",
    fallbackUrl: "https://kern-black.vercel.app/",
  },
  axiom: {
    metricBadges: [
      "B2B Funnel Architecture",
      "Dynamic Case Studies",
      "First Contentful Paint: 0.5s",
    ],
    subdomainUrl: "https://axiom.stack-form.dev/",
    fallbackUrl: "https://axiom-beta-seven.vercel.app/",
  },
  flow: {
    metricBadges: [
      "Product-Led SaaS",
      "Clean TypeScript",
      "Interactive Dashboard Demo",
    ],
    subdomainUrl: "https://flow.stack-form.dev/",
    fallbackUrl: "https://flow-theta-six.vercel.app/",
  },
};

export function getProjectEnhancement(slug?: string): ProjectEnhancement | undefined {
  if (!slug) return undefined;
  return PROJECT_ENHANCEMENTS[slug.toLowerCase()];
}

export function resolveLiveDemoUrl(
  slug?: string,
  existingUrl?: string | null
): string | null {
  const enhancement = getProjectEnhancement(slug);
  if (!enhancement) return existingUrl || null;
  // Use branded *.stack-form.dev subdomains once DNS is active; otherwise fall back to verified Vercel deployments.
  if (USE_SUBDOMAINS) return enhancement.subdomainUrl;
  return existingUrl || enhancement.fallbackUrl;
}
