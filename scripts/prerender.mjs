import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { metaAttribute, pageMetadata, pages, profileSchema } from '../src/seo.js'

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

    if (name === 'home') {
      const json = JSON.stringify(profileSchema).replace(/</g, '\\u003c')
      tags.push(`<script type="application/ld+json" id="profile-schema">${json}</script>`)
    }

    const appHtml = await render(page.path)
    const document = template
      .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => tags.join('\n  '))
      .replace('<!--app-html-->', () => appHtml)
    const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
    await writeFile(new URL(file, dist), document)
  }
} finally {
  await rm(serverOutput, { recursive: true, force: true })
}
