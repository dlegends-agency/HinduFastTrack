import { SITE_URL } from './site'

export type PageMetaEntry = {
  title: string
  description: string
  path: string
  ogImage?: string
  noindex?: boolean
}

export const pageMeta = {
  home: {
    title: 'HinduFastTrack – Ekadashi Vrat Calendar & Fasting Tracker',
    description:
      'Never miss Ekadashi, Navratri, or Pradosh. Track every Hindu vrat, fast type, reminders, and parana times with HinduFastTrack.',
    path: '/',
  },
  vratCalendar: {
    title: 'Ekadashi & Vrat Calendar 2026 | HinduFastTrack',
    description:
      'Browse the 2026 Hindu vrat calendar by month — Ekadashi, Pradosh, Navratri, and festival fasts. Plan sankalp and parana with clear dates.',
    path: '/vrat-calendar',
  },
  fastingGuide: {
    title: 'Nirjala vs Phalahar Fasting Guide | HinduFastTrack',
    description:
      'Learn nirjala, phalahar, and other Hindu fast rules. Know what to eat, what to avoid, and which vrats follow each fasting style.',
    path: '/fasting-guide',
  },
  blog: {
    title: 'Ekadashi & Vrat Guides | HinduFastTrack Blog',
    description:
      'Practical guides on Ekadashi fasting, sankalp, parana timing, nirjala vs phalahar, and the Hindu lunar calendar for devotees.',
    path: '/blog',
  },
  contact: {
    title: 'Contact HinduFastTrack Support',
    description:
      'Need help with HinduFastTrack, vrat tracking, or your account? Email support — we typically reply within 1–2 business days.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy Policy | HinduFastTrack',
    description:
      'How HinduFastTrack collects, uses, and protects your data across the Hindu vrat tracker website and mobile apps.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | HinduFastTrack',
    description:
      'Terms of use for the HinduFastTrack website and app — Hindu vrat calendar, fasting guides, and related services.',
    path: '/terms-and-conditions',
  },
  reportAudit: {
    title: 'SEO & Site Audit Report | HinduFastTrack',
    description: 'Internal SEO and site audit report for HinduFastTrack / Hindu Fast.',
    path: '/report-audit',
    noindex: true,
  },
} as const satisfies Record<string, PageMetaEntry>

export const blogPageMeta: Record<
  string,
  { title: string; description: string; path: string }
> = {
  'what-is-ekadashi-and-how-to-observe-it': {
    title: 'What Is Ekadashi? How to Observe the Vrat',
    description:
      'Learn what Ekadashi means, why devotees fast for Vishnu, and how to observe the vrat — sankalp, fasting rules, and parana basics.',
    path: '/blog/what-is-ekadashi-and-how-to-observe-it',
  },
  'nirjala-vs-phalahar-which-fast-is-right': {
    title: 'Nirjala vs Phalahar: Which Fast Fits You?',
    description:
      'Compare nirjala (no food or water) and phalahar (fruits & dairy) Hindu fasts. Choose the right style for your health and tradition.',
    path: '/blog/nirjala-vs-phalahar-which-fast-is-right',
  },
  'navratri-fasting-guide-for-busy-devotees': {
    title: 'Navratri Fasting Guide for Busy Devotees',
    description:
      'Keep Navratri with a simple plan — choose your fast type, prepare vrat meals, and stay consistent across all nine nights.',
    path: '/blog/navratri-fasting-guide-for-busy-devotees',
  },
  'how-to-take-sankalp-before-a-vrat': {
    title: 'How to Take Sankalp Before a Hindu Vrat',
    description:
      'Sankalp turns fasting into a conscious vow. Learn a simple sunrise ritual to set intention before Ekadashi and other vrats.',
    path: '/blog/how-to-take-sankalp-before-a-vrat',
  },
  'understanding-parana-when-to-break-your-fast': {
    title: 'Parana Timing: When to Break Your Vrat Fast',
    description:
      'Understand parana windows after Ekadashi and other vrats. Learn when to break your fast gently — and why local sunrise matters.',
    path: '/blog/understanding-parana-when-to-break-your-fast',
  },
  'hindu-lunar-calendar-basics-for-vrat-days': {
    title: 'Hindu Lunar Calendar Basics for Vrat Days',
    description:
      'Understand tithis, Shukla and Krishna paksha, and why Ekadashi dates shift each year — so you track sacred days with confidence.',
    path: '/blog/hindu-lunar-calendar-basics-for-vrat-days',
  },
}

/** Absolute canonical URL — always https, no trailing slash (except homepage). */
export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) {
    try {
      const url = new URL(path)
      url.hash = ''
      url.search = ''
      const cleaned = url.pathname.replace(/\/+$/, '') || '/'
      return `${url.origin}${cleaned === '/' ? '/' : cleaned}`
    } catch {
      return path
    }
  }

  const normalized = path.startsWith('/') ? path : `/${path}`
  const withoutTrailing =
    normalized === '/' ? '/' : normalized.replace(/\/+$/, '') || '/'
  return `${SITE_URL}${withoutTrailing === '/' ? '/' : withoutTrailing}`
}
