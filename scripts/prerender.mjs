import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function buildHeadTags(head) {
  const tags = [
    `<meta name="robots" content="${head.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${escapeAttr(head.canonical)}" />`,
    `<meta property="og:type" content="${escapeAttr(head.ogType)}" />`,
    `<meta property="og:site_name" content="HinduFastTrack" />`,
    `<meta property="og:title" content="${escapeAttr(head.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(head.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(head.ogImage)}" />`,
    `<meta property="og:image:width" content="${head.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${head.ogImageHeight}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(head.ogImage)}" />`,
  ]
  for (const entry of head.jsonLd) {
    const safeJson = JSON.stringify(entry).replaceAll('</script', '<\\/script')
    tags.push(
      `<script type="application/ld+json" data-page-meta-jsonld="true">${safeJson}</script>`,
    )
  }
  return tags.join('\n    ')
}

async function main() {
  try {
    const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8')
    const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
    const { renderRoute, getPrerenderPaths } = await import(ssrEntryUrl)
    const routes = getPrerenderPaths()

    for (const route of routes) {
      const { html: appHtml, head } = renderRoute(route)

      let doc = template.replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${escapeHtml(head.title)}</title>`,
      )
      doc = doc.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${escapeAttr(head.description)}" />`,
      )
      doc = doc.replace('</head>', `    ${buildHeadTags(head)}\n  </head>`)
      doc = doc.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

      let outFile
      if (route === '/') {
        outFile = path.join(distDir, 'index.html')
      } else if (route === '/404') {
        outFile = path.join(distDir, '404.html')
      } else {
        outFile = path.join(distDir, route.slice(1), 'index.html')
      }

      await fs.mkdir(path.dirname(outFile), { recursive: true })
      await fs.writeFile(outFile, doc, 'utf8')
    }

    console.log(`Prerendered ${routes.length} routes into dist/`)
  } finally {
    await fs.rm(ssrDir, { recursive: true, force: true })
  }
}

await main()
