import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { metaAttribute, pageMetadata, pageStructuredData, pages, sitemapXml } from '../src/seo.js'

const dist = new URL('../dist/', import.meta.url)
const escapeHtml = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character])

const template = await readFile(new URL('index.html', dist), 'utf8')
if (!template.includes('<!--seo:start-->') || !template.includes('<!--app-html-->')) {
  throw new Error('The portfolio HTML template is missing its prerender markers.')
}

const serverOutput = await mkdtemp(fileURLToPath(new URL('../node_modules/.portfolio-prerender-', import.meta.url)))
try {
  await build({
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.js',
      outDir: serverOutput,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } }
    }
  })

  const { render } = await import(pathToFileURL(join(serverOutput, 'entry-server.mjs')).href)
  for (const [name, page] of Object.entries(pages)) {
    const { title, url, meta } = pageMetadata(name)
    const tags = [
      `<title>${escapeHtml(title)}</title>`,
      `<link rel="canonical" href="${escapeHtml(url)}" />`,
      ...Object.entries(meta).map(([key, value]) =>
        `<meta ${metaAttribute(key)}="${key}" content="${escapeHtml(value)}" />`
      )
    ]

    const json = JSON.stringify(pageStructuredData(name)).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json" id="page-schema">${json}</script>`)

    const appHtml = await render(page.path)
    const document = template
      .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => tags.join('\n  '))
      .replace('<!--app-html-->', () => appHtml)
    const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
    const outputFile = new URL(file, dist)
    await mkdir(new URL('.', outputFile), { recursive: true })
    await writeFile(outputFile, document)
  }
  await writeFile(new URL('sitemap.xml', dist), sitemapXml())
} finally {
  await rm(serverOutput, { recursive: true, force: true })
}
