import { getPostBySlug } from './blogPosts'
import { absoluteUrl, blogPageMeta, pageMeta } from './pageMeta'
import {
  blogIndexSchema,
  blogPostSchema,
  contactSchema,
  homeSchema,
  paranaCalculatorSchema,
  toolPageSchema,
  webPageSchema,
  type JsonLd,
} from './schema'
import { DEFAULT_OG_IMAGE } from './site'

export type RouteHead = {
  title: string
  description: string
  canonical: string
  ogType: 'website' | 'article'
  ogImage: string
  ogImageWidth: number
  ogImageHeight: number
  noindex: boolean
  jsonLd: JsonLd[]
}

export function getPrerenderPaths(): string[] {
  return [
    '/',
    '/vrat-calendar',
    '/fasting-guide',
    '/tools/parana-calculator',
    '/blog',
    ...Object.keys(blogPageMeta).map((slug) => `/blog/${slug}`),
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/report-audit',
    '/404',
  ]
}

export function getRouteHead(pathname: string): RouteHead {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '') || '/'

  const makeHead = (opts: {
    title: string
    description: string
    path: string
    ogType?: 'website' | 'article'
    image?: string
    noindex?: boolean
    jsonLd?: JsonLd | JsonLd[]
  }): RouteHead => {
    const ogImage = opts.image ? absoluteUrl(opts.image) : DEFAULT_OG_IMAGE
    const isDefault = ogImage === DEFAULT_OG_IMAGE
    const payloads = opts.jsonLd
      ? Array.isArray(opts.jsonLd)
        ? opts.jsonLd
        : [opts.jsonLd]
      : []
    return {
      title: opts.title,
      description: opts.description,
      canonical: absoluteUrl(opts.path),
      ogType: opts.ogType ?? 'website',
      ogImage,
      ogImageWidth: isDefault ? 1024 : 1536,
      ogImageHeight: isDefault ? 826 : 1024,
      noindex: Boolean(opts.noindex),
      jsonLd: payloads,
    }
  }

  if (clean === '/') {
    return makeHead({
      ...pageMeta.home,
      jsonLd: homeSchema(),
    })
  }
  if (clean === '/vrat-calendar') {
    return makeHead({
      ...pageMeta.vratCalendar,
      jsonLd: toolPageSchema({
        path: pageMeta.vratCalendar.path,
        name: '2027 Ekadashi & Vrat Calendar',
        title: pageMeta.vratCalendar.title,
        description: pageMeta.vratCalendar.description,
      }),
    })
  }
  if (clean === '/fasting-guide') {
    return makeHead({
      ...pageMeta.fastingGuide,
      jsonLd: toolPageSchema({
        path: pageMeta.fastingGuide.path,
        name: 'Hindu Fasting Guide',
        title: pageMeta.fastingGuide.title,
        description: pageMeta.fastingGuide.description,
      }),
    })
  }
  if (clean === '/tools/parana-calculator') {
    return makeHead({
      ...pageMeta.paranaCalculator,
      jsonLd: paranaCalculatorSchema(),
    })
  }
  if (clean === '/blog') {
    return makeHead({
      ...pageMeta.blog,
      jsonLd: blogIndexSchema(),
    })
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length)
    const post = getPostBySlug(slug)
    const meta = blogPageMeta[slug]
    if (post && meta) {
      return makeHead({
        ...meta,
        ogType: 'article',
        image: post.image,
        jsonLd: blogPostSchema(post, meta),
      })
    }
  }
  if (clean === '/contact') {
    return makeHead({
      ...pageMeta.contact,
      jsonLd: contactSchema(),
    })
  }
  if (clean === '/privacy-policy') {
    return makeHead({
      ...pageMeta.privacy,
      jsonLd: webPageSchema({
        path: pageMeta.privacy.path,
        name: pageMeta.privacy.title,
        description: pageMeta.privacy.description,
      }),
    })
  }
  if (clean === '/terms-and-conditions') {
    return makeHead({
      ...pageMeta.terms,
      jsonLd: webPageSchema({
        path: pageMeta.terms.path,
        name: pageMeta.terms.title,
        description: pageMeta.terms.description,
      }),
    })
  }
  if (clean === '/report-audit') {
    return makeHead({
      ...pageMeta.reportAudit,
    })
  }
  return makeHead({
    ...pageMeta.notFound,
  })
}
