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
    title: 'HinduFastTrack: Ekadashi Vrat Calendar & Fasting Tracker',
    description:
      'Tired of realizing at noon you missed Ekadashi? As you check your local parana window here, you can keep every sacred vow free on iOS and Android.',
    path: '/',
  },
  vratCalendar: {
    title: '2027 Ekadashi & Vrat Calendar | HinduFastTrack',
    description:
      'Stop guessing tithi dates from scattered charts. When you open this 2027 Ekadashi & Vrat Calendar, you can mark every fast day and keep your sacred rhythm steady.',
    path: '/vrat-calendar',
  },
  fastingGuide: {
    title: 'Nirjala vs Phalahar Fasting Guide | HinduFastTrack',
    description:
      'Unsure what breaks a vrat? When you review every sankalp, phalahar, and nirjala rule here, you can honor your devotion with calm certainty from dawn to parana.',
    path: '/fasting-guide',
  },
  paranaCalculator: {
    title: '2027 Ekadashi Parana Time Calculator | HinduFastTrack',
    description:
      'Fear breaking Ekadashi a minute too early? As you pick your city below, find your local sunrise and parana window—and keep every 2027 vrat whole.',
    path: '/tools/parana-calculator',
  },
  blog: {
    title: 'Ekadashi & Vrat Guides | HinduFastTrack Blog',
    description:
      'Devotion fades when calendars feel scattered. As you read these clear tithi, sankalp, and parana guides, you can reclaim a steady sacred practice every month.',
    path: '/blog',
  },
  contact: {
    title: 'Contact HinduFastTrack | Vrat Support & Help',
    description:
      'Got a question about vrat dates, parana windows, or your account? When you message our team today, you can keep your family practice running smoothly.',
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
  notFound: {
    title: 'Page Not Found | HinduFastTrack',
    description:
      'The page you requested could not be found on HinduFastTrack. Explore our 2027 Ekadashi calendar, fasting guide, or blog.',
    path: '/404',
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
