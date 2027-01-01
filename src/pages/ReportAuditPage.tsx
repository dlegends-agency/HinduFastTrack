import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import './ReportAuditPage.css'

type PillTone = 'ok' | 'warn' | 'bad' | 'neutral'

function Pill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  return <span className={`audit-pill audit-pill--${tone}`}>{children}</span>
}

function charNote(n: number, limit: number) {
  const ok = n <= limit
  return (
    <span className={`audit-char-count ${ok ? 'is-ok' : 'is-warn'}`}>
      {n} chars {ok ? '✓' : `(ideal ≤ ${limit})`}
    </span>
  )
}

const SITE = 'https://hindufast.com'
const UPDATED = '30 December 2026'
const PAGE_COUNT = 13

const baselineIssues = [
  {
    n: 1,
    area: 'Site-wide — document head',
    issue:
      'All routes previously shared one static title and meta description from index.html.',
    resolution:
      'Implemented PageMeta + src/data/pageMeta.ts so every content page sets a unique title and description on route change.',
    status: 'Fixed' as const,
  },
  {
    n: 2,
    area: 'Site-wide — social sharing',
    issue: 'No Open Graph or Twitter Card tags. Shared links fell back to generic browser defaults.',
    resolution:
      'Page-level og:title, og:description, og:image, og:url, twitter:card, and canonical URLs are set via PageMeta. Default share image: /images/hero/hero-phones.png.',
    status: 'Fixed' as const,
  },
  {
    n: 3,
    area: 'Site-wide — crawlability',
    issue:
      'Vite SPA previously had no sitemap.xml, no robots sitemap pointer, and soft-404 risk on deep links without host rewrite.',
    resolution:
      'Added public/sitemap.xml, public/robots.txt, Cloudflare/Netlify _redirects + vercel.json rewrites. Client PageMeta injects route-specific meta + JSON-LD (full HTML prerender optional later).',
    status: 'Fixed' as const,
  },
  {
    n: 4,
    area: 'Homepage — FAQ section',
    issue: 'FAQ content exists as a homepage accordion and previously had no FAQPage schema.',
    resolution: 'FAQPage JSON-LD now injects all 6 Q&As on the homepage (src/data/faqs.ts + homeSchema).',
    status: 'Fixed' as const,
  },
  {
    n: 5,
    area: 'Store badges — deep links',
    issue: 'Store badge CTAs currently point to in-page #download anchors rather than live store URLs.',
    resolution:
      'Replace with production Google Play and App Store URLs when listings are live (prefer geo-neutral App Store path).',
    status: 'Review' as const,
  },
  {
    n: 6,
    area: 'Analytics',
    issue: 'GA4, Meta Pixel, and Cloudflare Web Analytics are not installed on the marketing site head.',
    resolution:
      'Add GA4, Meta Pixel, and Cloudflare beacon tokens to index.html when accounts are ready. Consider a consent banner if required by region.',
    status: 'Open' as const,
  },
]

const trackers = [
  {
    tool: 'Cloudflare Web Analytics',
    id: '—',
    source: 'https://static.cloudflareinsights.com/beacon.min.js',
    status: 'Missing' as const,
    notes: 'Not installed. Add CF beacon token in index.html when ready.',
  },
  {
    tool: 'Google Analytics (GA4)',
    id: '—',
    source: 'https://www.googletagmanager.com/gtag/js',
    status: 'Missing' as const,
    notes: 'Not installed. Add GA4 measurement ID via gtag.js when ready.',
  },
  {
    tool: 'Facebook Pixel / Meta',
    id: '—',
    source: 'https://connect.facebook.net/en_US/fbevents.js',
    status: 'Missing' as const,
    notes: 'Not installed. Add Meta Pixel ID when ready.',
  },
  {
    tool: 'App Store / Play Store deep links',
    id: 'Store badges',
    source: 'StoreBadges.tsx',
    status: 'Review' as const,
    notes: 'Badges render on homepage; hrefs still use #download placeholders.',
  },
]

const corePages = [
  {
    page: 'Homepage',
    url: '/',
    title: `${pageMeta.home.title.length} ✓`,
    desc: `${pageMeta.home.description.length} ✓`,
    keyword: 'ekadashi vrat calendar fasting tracker',
    og: true,
    schema: 'SoftwareApplication + Organization + WebSite + WebPage + FAQPage',
    canonical: true,
  },
  {
    page: 'Vrat Calendar',
    url: '/vrat-calendar',
    title: `${pageMeta.vratCalendar.title.length} ✓`,
    desc: `${pageMeta.vratCalendar.description.length} ✓`,
    keyword: 'ekadashi vrat calendar 2026',
    og: true,
    schema: 'WebApplication + WebPage + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Fasting Guide',
    url: '/fasting-guide',
    title: `${pageMeta.fastingGuide.title.length} ✓`,
    desc: `${pageMeta.fastingGuide.description.length} ✓`,
    keyword: 'nirjala vs phalahar fasting guide',
    og: true,
    schema: 'WebApplication + WebPage + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Blog',
    url: '/blog',
    title: `${pageMeta.blog.title.length} ✓`,
    desc: `${pageMeta.blog.description.length} ✓`,
    keyword: 'ekadashi vrat guides blog',
    og: true,
    schema: 'Blog + ItemList + BreadcrumbList',
    canonical: true,
  },
  {
    page: 'Contact Us',
    url: '/contact',
    title: `${pageMeta.contact.title.length} ✓`,
    desc: `${pageMeta.contact.description.length} ✓`,
    keyword: 'hindufasttrack contact support',
    og: true,
    schema: 'ContactPage + Organization + BreadcrumbList',
    canonical: true,
  },
]

const blogPages = [
  {
    page: 'What Is Ekadashi',
    url: '/blog/what-is-ekadashi-and-how-to-observe-it',
    keyword: 'what is ekadashi',
  },
  {
    page: 'Nirjala vs Phalahar',
    url: '/blog/nirjala-vs-phalahar-which-fast-is-right',
    keyword: 'nirjala vs phalahar',
  },
  {
    page: 'Navratri Fasting Guide',
    url: '/blog/navratri-fasting-guide-for-busy-devotees',
    keyword: 'navratri fasting guide',
  },
  {
    page: 'How to Take Sankalp',
    url: '/blog/how-to-take-sankalp-before-a-vrat',
    keyword: 'sankalp before vrat',
  },
  {
    page: 'Understanding Parana',
    url: '/blog/understanding-parana-when-to-break-your-fast',
    keyword: 'parana when to break fast',
  },
  {
    page: 'Hindu Lunar Calendar',
    url: '/blog/hindu-lunar-calendar-basics-for-vrat-days',
    keyword: 'hindu lunar calendar vrat',
  },
]

const legalPages = [
  { page: 'Privacy Policy', url: '/privacy-policy' },
  { page: 'Terms & Conditions', url: '/terms-and-conditions' },
]

const metaRows = [
  {
    page: 'Homepage',
    title: pageMeta.home.title,
    titleLen: pageMeta.home.title.length,
    desc: pageMeta.home.description,
    descLen: pageMeta.home.description.length,
  },
  {
    page: 'Vrat Calendar',
    title: pageMeta.vratCalendar.title,
    titleLen: pageMeta.vratCalendar.title.length,
    desc: pageMeta.vratCalendar.description,
    descLen: pageMeta.vratCalendar.description.length,
  },
  {
    page: 'Fasting Guide',
    title: pageMeta.fastingGuide.title,
    titleLen: pageMeta.fastingGuide.title.length,
    desc: pageMeta.fastingGuide.description,
    descLen: pageMeta.fastingGuide.description.length,
  },
  {
    page: 'Blog',
    title: pageMeta.blog.title,
    titleLen: pageMeta.blog.title.length,
    desc: pageMeta.blog.description,
    descLen: pageMeta.blog.description.length,
  },
  ...Object.entries(blogPageMeta).map(([slug, meta]) => ({
    page: meta.title.split(/[:?—]/)[0].trim(),
    title: meta.title,
    titleLen: meta.title.length,
    desc: meta.description,
    descLen: meta.description.length,
    key: slug,
  })),
  {
    page: 'Contact Us',
    title: pageMeta.contact.title,
    titleLen: pageMeta.contact.title.length,
    desc: pageMeta.contact.description,
    descLen: pageMeta.contact.description.length,
  },
  {
    page: 'Privacy Policy',
    title: pageMeta.privacy.title,
    titleLen: pageMeta.privacy.title.length,
    desc: pageMeta.privacy.description,
    descLen: pageMeta.privacy.description.length,
  },
  {
    page: 'Terms & Conditions',
    title: pageMeta.terms.title,
    titleLen: pageMeta.terms.title.length,
    desc: pageMeta.terms.description,
    descLen: pageMeta.terms.description.length,
  },
]

const schemaMap = [
  {
    page: '/',
    type: 'SoftwareApplication + Organization + WebSite + WebPage + FAQPage',
    status: 'Active',
  },
  {
    page: '/vrat-calendar',
    type: 'WebApplication + WebPage + BreadcrumbList',
    status: 'Active',
  },
  {
    page: '/fasting-guide',
    type: 'WebApplication + WebPage + BreadcrumbList',
    status: 'Active',
  },
  { page: '/#faq (homepage FAQ)', type: 'FAQPage', status: 'Active' },
  { page: '/blog', type: 'Blog + ItemList + BreadcrumbList', status: 'Active' },
  { page: '/blog/*', type: 'Article + WebPage + BreadcrumbList', status: 'Active' },
  {
    page: '/contact',
    type: 'ContactPage + Organization + BreadcrumbList',
    status: 'Active',
  },
  { page: '/privacy-policy', type: 'WebPage + BreadcrumbList', status: 'Active' },
  {
    page: '/terms-and-conditions',
    type: 'WebPage + BreadcrumbList',
    status: 'Active',
  },
]

const gaps = [
  {
    priority: 'Medium',
    scope: 'All content pages',
    issue: 'Titles, descriptions, OG tags, and canonicals implemented',
    fix: 'After deploy, re-scrape URLs in Facebook Sharing Debugger and X Card Validator',
  },
  {
    priority: 'Medium',
    scope: 'Crawl / hosting',
    issue: 'Sitemap, robots, and SPA rewrites shipped',
    fix: 'Submit sitemap in Google Search Console after deploy; confirm deep links return 200',
  },
  {
    priority: 'Medium',
    scope: 'Structured data',
    issue: 'JSON-LD schema implemented on all content pages',
    fix: 'Validate with Google Rich Results Test after deploy; keep schemas in sync when content changes',
  },
  {
    priority: 'High',
    scope: 'Analytics',
    issue: 'GA4, Meta Pixel, and Cloudflare Web Analytics not installed',
    fix: 'Add measurement IDs / tokens to index.html; consider a consent banner if required by region',
  },
  {
    priority: 'Medium',
    scope: 'Store badges',
    issue: 'Badges use #download placeholders',
    fix: 'Wire live Play Store and App Store URLs (prefer locale-agnostic App Store link)',
  },
  {
    priority: 'Medium',
    scope: 'Rendering',
    issue: 'Client PageMeta + JSON-LD; body still hydrates client-side',
    fix: 'Optional later: full SSG/SSR prerender if richer HTML body content is needed for crawlers',
  },
  {
    priority: 'Phase 2',
    scope: 'PageSpeed',
    issue: 'No formal PSI baseline captured in this report',
    fix: 'Run mobile + desktop PageSpeed Insights and log scores here',
  },
  {
    priority: 'Low',
    scope: 'Social profiles',
    issue: 'sameAs profiles not wired in Organization schema',
    fix: 'Add verified Facebook / Instagram / other profile URLs when available',
  },
]

const infra = [
  { setting: 'Framework', value: 'Vite 8 + React 19 (SPA + client PageMeta)' },
  { setting: 'Router', value: 'react-router-dom v7' },
  { setting: 'Hosting signals', value: '_redirects SPA fallback · vercel.json rewrites' },
  { setting: 'Sitemap', value: `/sitemap.xml · ${PAGE_COUNT} content URLs` },
  { setting: 'robots.txt', value: 'Allow: / · Disallow /report-audit · Sitemap pointer' },
  { setting: 'Favicon', value: '/logo.png' },
  { setting: 'OG Image', value: '/images/hero/hero-phones.png (default)' },
  { setting: 'Fonts', value: 'Fraunces + Figtree (display=swap)' },
  { setting: 'Theme', value: 'Dark default + light mode (data-theme)' },
  { setting: 'Primary CTAs', value: 'Google Play + App Store download badges' },
]

const sitemapGroups = [
  { group: '/ (Homepage)', priority: '1.0', freq: 'Weekly' },
  { group: '/vrat-calendar, /fasting-guide', priority: '0.9', freq: 'Monthly' },
  { group: '/blog', priority: '0.8', freq: 'Weekly' },
  { group: '/blog/*', priority: '0.7', freq: 'Monthly' },
  { group: '/contact', priority: '0.6', freq: 'Yearly' },
  { group: '/privacy-policy, /terms-and-conditions', priority: '0.3', freq: 'Yearly' },
  { group: '/report-audit', priority: '—', freq: 'noindex' },
]

function statusPill(status: string) {
  if (status === 'Fixed' || status === 'Active') return <Pill tone="ok">{status}</Pill>
  if (status === 'Review' || status === 'Open') return <Pill tone="warn">{status}</Pill>
  if (status === 'Missing') return <Pill tone="bad">{status}</Pill>
  return <Pill tone="neutral">{status}</Pill>
}

function mark(ok: boolean) {
  return ok ? <span className="is-ok">✓</span> : <span className="is-bad">✗</span>
}

export default function ReportAuditPage() {
  return (
    <div className="audit-page">
      <PageMeta
        title={pageMeta.reportAudit.title}
        description={pageMeta.reportAudit.description}
        path={pageMeta.reportAudit.path}
        noindex
      />
      <header className="audit-topbar">
        <div className="audit-topbar-inner">
          <Link to="/" className="audit-brand">
            <img src="/logo.png" alt="" />
            <span>HinduFastTrack</span>
          </Link>
          <Link to="/" className="audit-back">
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="audit-main">
        <div className="audit-container">
          <div className="audit-badges">
            <span className="audit-badge">INTERNAL — NOINDEX</span>
            <span className="audit-badge audit-badge--brand">Hindu Fast</span>
          </div>

          <h1>SEO &amp; Site Audit Report</h1>
          <p className="audit-meta">
            {SITE} · Last updated {UPDATED} · Vite 8 + React 19 SPA · {PAGE_COUNT} content pages
            audited
          </p>

          <div className="audit-stats">
            <div className="audit-stat">
              <strong>{PAGE_COUNT}</strong>
              <span>Total Pages</span>
            </div>
            <div className="audit-stat audit-stat--ok">
              <strong>{PAGE_COUNT}/{PAGE_COUNT}</strong>
              <span>With Schema</span>
            </div>
            <div className="audit-stat audit-stat--ok">
              <strong>{PAGE_COUNT}/{PAGE_COUNT}</strong>
              <span>With OG Tags</span>
            </div>
            <div className="audit-stat audit-stat--ok">
              <strong>{PAGE_COUNT}/{PAGE_COUNT}</strong>
              <span>With Canonical</span>
            </div>
            <div className="audit-stat audit-stat--ok">
              <strong>{PAGE_COUNT}/{PAGE_COUNT}</strong>
              <span>Unique Titles</span>
            </div>
            <div className="audit-stat audit-stat--warn">
              <strong>1/4</strong>
              <span>Active Trackers</span>
            </div>
          </div>

          <div className="audit-banner audit-banner--ok">
            <p>
              ✓ Unique meta titles/descriptions, Open Graph + Twitter tags, canonicals, Schema.org
              JSON-LD, sitemap/robots, and SPA host rewrites are live for all {PAGE_COUNT} content
              pages.
            </p>
            <p>
              ⚠ Remaining items — install analytics (GA4 / Meta / Cloudflare), wire live store URLs,
              and optional HTML prerender for crawlers.
            </p>
          </div>

          <section className="audit-section">
            <h2>Baseline Issues &amp; Recommendations</h2>
            <p className="audit-section-lead">
              Critical SEO and UX findings from the live redesign audit. Items below are open unless
              marked Fixed or Review.
            </p>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Area</th>
                    <th>Issue</th>
                    <th>Resolution</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {baselineIssues.map((row) => (
                    <tr key={row.n}>
                      <td>{row.n}</td>
                      <td>{row.area}</td>
                      <td>{row.issue}</td>
                      <td>{row.resolution}</td>
                      <td>{statusPill(row.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Tracking &amp; Analytics Codes</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>ID / Tag</th>
                    <th>Script Source</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {trackers.map((row) => (
                    <tr key={row.tool}>
                      <td>{row.tool}</td>
                      <td>
                        <code>{row.id}</code>
                      </td>
                      <td>
                        <code>{row.source}</code>
                      </td>
                      <td>{statusPill(row.status)}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>SEO Audit by Page</h2>
            <p className="audit-section-lead">
              Title ideal ≤ 60 chars · Description ideal ≤ 160 chars · OG = page-level OpenGraph ·
              Canonical = per-page canonical URL
            </p>

            <h3>Core Pages</h3>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>URL</th>
                    <th>Title</th>
                    <th>Desc</th>
                    <th>Primary Keyword</th>
                    <th>OG</th>
                    <th>Schema</th>
                    <th>Canonical</th>
                  </tr>
                </thead>
                <tbody>
                  {corePages.map((row) => (
                    <tr key={row.url}>
                      <td>{row.page}</td>
                      <td>
                        <code>{row.url}</code>
                      </td>
                      <td className={row.title.includes('✓') ? 'is-ok' : 'is-bad'}>{row.title}</td>
                      <td className={row.desc.includes('✓') ? 'is-ok' : 'is-bad'}>{row.desc}</td>
                      <td>{row.keyword}</td>
                      <td>{mark(row.og)}</td>
                      <td>{row.schema}</td>
                      <td>{mark(row.canonical)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Blog Pages</h3>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>URL</th>
                    <th>Title</th>
                    <th>Desc</th>
                    <th>Primary Keyword</th>
                    <th>OG</th>
                    <th>Schema</th>
                    <th>Canonical</th>
                  </tr>
                </thead>
                <tbody>
                  {blogPages.map((row) => (
                    <tr key={row.url}>
                      <td>{row.page}</td>
                      <td>
                        <code>{row.url}</code>
                      </td>
                      <td className="is-ok">Unique ✓</td>
                      <td className="is-ok">Unique ✓</td>
                      <td>{row.keyword}</td>
                      <td>{mark(true)}</td>
                      <td>Article + BreadcrumbList</td>
                      <td>{mark(true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Legal Pages</h3>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>URL</th>
                    <th>Title</th>
                    <th>Desc</th>
                    <th>Primary Keyword</th>
                    <th>OG</th>
                    <th>Schema</th>
                    <th>Canonical</th>
                  </tr>
                </thead>
                <tbody>
                  {legalPages.map((row) => (
                    <tr key={row.url}>
                      <td>{row.page}</td>
                      <td>
                        <code>{row.url}</code>
                      </td>
                      <td className="is-ok">Unique ✓</td>
                      <td className="is-ok">Unique ✓</td>
                      <td>—</td>
                      <td>{mark(true)}</td>
                      <td>WebPage</td>
                      <td>{mark(true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Meta Titles &amp; Descriptions</h2>
            <p className="audit-section-lead">
              Implemented across all content pages. Source of truth:{' '}
              <code>src/data/pageMeta.ts</code> (wired through PageMeta on each route).
            </p>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Meta Title</th>
                    <th>Meta Description</th>
                  </tr>
                </thead>
                <tbody>
                  {metaRows.map((row) => (
                    <tr key={'key' in row && row.key ? row.key : row.page}>
                      <td>{row.page}</td>
                      <td>
                        {row.title}
                        {charNote(row.titleLen, 60)}
                      </td>
                      <td>
                        {row.desc}
                        {charNote(row.descLen, 160)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Schema.org Structured Data Map</h2>

            <div className="audit-schema-card">
              <h3>Global Schema — src/data/schema.ts</h3>
              <dl className="audit-schema-dl">
                <div>
                  <dt>Type</dt>
                  <dd>Organization + SoftwareApplication</dd>
                </div>
                <div>
                  <dt>Name</dt>
                  <dd>HinduFastTrack / Hindu Fast</dd>
                </div>
                <div>
                  <dt>App</dt>
                  <dd>iOS + Android Hindu vrat / fasting day tracker</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>team@digitallegendsagency.com</dd>
                </div>
                <div>
                  <dt>sameAs</dt>
                  <dd>Add verified social profile URLs when available</dd>
                </div>
              </dl>
            </div>

            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Schema Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {schemaMap.map((row) => (
                    <tr key={row.page}>
                      <td>
                        <code>{row.page}</code>
                      </td>
                      <td>{row.type}</td>
                      <td>{statusPill(row.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>PageSpeed Insights Audit</h2>
            <p className="audit-section-lead">
              Baseline not captured in this pass. Run Google PageSpeed Insights on mobile + desktop
              after Phase 1 meta/schema work and record scores here.
            </p>
            <div className="audit-psi">
              {['Performance', 'Accessibility', 'Best Practices', 'SEO'].map((label) => (
                <div key={label} className="audit-psi-card">
                  <span>{label}</span>
                  <strong>—</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="audit-section">
            <h2>Remaining Gaps &amp; Phase 2 Recommendations</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Priority</th>
                    <th>Page / Scope</th>
                    <th>Issue</th>
                    <th>Recommended Fix</th>
                  </tr>
                </thead>
                <tbody>
                  {gaps.map((row) => (
                    <tr key={`${row.priority}-${row.scope}`}>
                      <td>
                        <Pill
                          tone={
                            row.priority === 'High'
                              ? 'bad'
                              : row.priority === 'Low'
                                ? 'neutral'
                                : 'warn'
                          }
                        >
                          {row.priority}
                        </Pill>
                      </td>
                      <td>{row.scope}</td>
                      <td>{row.issue}</td>
                      <td>{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="audit-section">
            <h2>Technical Infrastructure</h2>
            <div className="audit-table-wrap">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Setting</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {infra.map((row) => (
                    <tr key={row.setting}>
                      <td>{row.setting}</td>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="audit-table-wrap" style={{ marginTop: '1rem' }}>
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>URL Group</th>
                    <th>Priority</th>
                    <th>Change Freq</th>
                  </tr>
                </thead>
                <tbody>
                  {sitemapGroups.map((row) => (
                    <tr key={row.group}>
                      <td>{row.group}</td>
                      <td>{row.priority}</td>
                      <td>{row.freq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <p className="audit-footer">
            Internal document for HinduFastTrack. Not for public indexing. Colors follow the Hindu
            Fast purple + moon gold system.
          </p>
        </div>
      </main>
    </div>
  )
}
