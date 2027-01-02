import { faqs } from './faqs'
import { blogPosts } from './blogPosts'
import { paranaFaqs } from '../utils/paranaCalculator'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from './site'
import { absoluteUrl, pageMeta } from './pageMeta'

export type JsonLd = Record<string, unknown>

function orgNode(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Hindu Fast',
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
    },
  }
}

function appNode(): JsonLd {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE_NAME,
    alternateName: 'Hindu Fasting Tracker',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS, Android',
    url: SITE_URL,
    description: pageMeta.home.description,
    image: `${SITE_URL}/logo.png`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: pageMeta.home.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function webPageNode(opts: {
  path: string
  name: string
  description: string
  type?: string
}): JsonLd {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#app` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function breadcrumbNode(items: { name: string; url: string }[]): JsonLd {
  const last = items[items.length - 1]
  return {
    '@type': 'BreadcrumbList',
    '@id': `${last.url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

function graph(nodes: JsonLd[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

function toIsoDate(displayDate: string): string | undefined {
  const parsed = Date.parse(displayDate)
  if (Number.isNaN(parsed)) return undefined
  return new Date(parsed).toISOString().slice(0, 10)
}

export function homeSchema(): JsonLd {
  return graph([
    orgNode(),
    appNode(),
    websiteNode(),
    webPageNode({
      path: '/',
      name: pageMeta.home.title,
      description: pageMeta.home.description,
    }),
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      url: `${SITE_URL}/#faq`,
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
      isPartOf: { '@id': `${absoluteUrl('/')}#webpage` },
    },
  ])
}

export function toolPageSchema(opts: {
  path: string
  name: string
  description: string
  title: string
}): JsonLd {
  const url = absoluteUrl(opts.path)
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path: opts.path,
      name: opts.title,
      description: opts.description,
    }),
    {
      '@type': 'WebApplication',
      '@id': `${url}#webapp`,
      name: opts.name,
      url,
      description: opts.description,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: opts.name, url },
    ]),
  ])
}

export function paranaCalculatorSchema(): JsonLd {
  const path = pageMeta.paranaCalculator.path
  const url = absoluteUrl(path)
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.paranaCalculator.title,
      description: pageMeta.paranaCalculator.description,
    }),
    {
      '@type': 'WebApplication',
      '@id': `${url}#webapp`,
      name: '2027 Ekadashi Parana Time Calculator',
      url,
      description: pageMeta.paranaCalculator.description,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url: `${url}#faq`,
      mainEntity: paranaFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
      isPartOf: { '@id': `${url}#webpage` },
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Parana Time Calculator', url },
    ]),
  ])
}

export function blogIndexSchema(): JsonLd {
  const path = '/blog'
  return graph([
    orgNode(),
    websiteNode(),
    {
      '@type': 'Blog',
      '@id': `${absoluteUrl(path)}#blog`,
      url: absoluteUrl(path),
      name: pageMeta.blog.title,
      description: pageMeta.blog.description,
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      blogPost: blogPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        datePublished: toIsoDate(post.date),
        image: absoluteUrl(post.image),
        description: post.excerpt,
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${absoluteUrl(path)}#itemlist`,
      name: 'HinduFastTrack blog posts',
      numberOfItems: blogPosts.length,
      itemListElement: blogPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Blog', url: absoluteUrl(path) },
    ]),
  ])
}

export function blogPostSchema(
  post: {
    slug: string
    title: string
    excerpt: string
    date: string
    image: string
    tag?: string
  },
  meta?: { title: string; description: string },
): JsonLd {
  const path = `/blog/${post.slug}`
  const url = absoluteUrl(path)
  const title = meta?.title ?? post.title
  const description = meta?.description ?? post.excerpt
  const published = toIsoDate(post.date)

  return graph([
    orgNode(),
    websiteNode(),
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description,
      image: [absoluteUrl(post.image)],
      datePublished: published,
      dateModified: published,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
      },
      ...(post.tag ? { articleSection: post.tag } : {}),
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    webPageNode({
      path,
      name: title,
      description,
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Blog', url: absoluteUrl('/blog') },
      { name: title, url },
    ]),
  ])
}

export function contactSchema(): JsonLd {
  const path = '/contact'
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path,
      name: pageMeta.contact.title,
      description: pageMeta.contact.description,
      type: 'ContactPage',
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: 'Contact', url: absoluteUrl(path) },
    ]),
  ])
}

export function webPageSchema(opts: {
  path: string
  name: string
  description: string
}): JsonLd {
  return graph([
    orgNode(),
    websiteNode(),
    webPageNode({
      path: opts.path,
      name: opts.name,
      description: opts.description,
    }),
    breadcrumbNode([
      { name: 'Home', url: absoluteUrl('/') },
      { name: opts.name, url: absoluteUrl(opts.path) },
    ]),
  ])
}
