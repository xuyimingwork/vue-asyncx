/**
 * After VitePress build, copy llms assets into docs/.vitepress/dist
 * and emit cleaned English .md next to HTML routes.
 *
 * Usage: node scripts/emit-docs-llms.mjs
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripVitePressChrome } from './lib/llms-md.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'docs/.vitepress/dist')
const manifest = JSON.parse(
  readFileSync(join(root, 'docs/shared/docs-manifest.json'), 'utf8'),
)
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const docsUrl = String(pkg.homepage || '').replace(/\/+$/, '')

if (!existsSync(dist)) {
  throw new Error(`Missing ${relative(root, dist)}; run vitepress build first`)
}

for (const name of ['llms.txt', 'llms-full.txt']) {
  const src = join(root, name)
  if (!existsSync(src)) {
    throw new Error(`${name} missing; run \`pnpm docs:sync\` first`)
  }
  copyFileSync(src, join(dist, name))
  console.log(`Copied ${name} → docs/.vitepress/dist/`)
}

let pageCount = 0
for (const section of manifest.sidebar) {
  for (const page of section.pages) {
    let src
    if (page.generated === false) {
      src = join(root, page.source.en)
    } else {
      const name = String(page.generated).replace(/\.md$/, '.en.md')
      src = join(root, 'docs/.generated', name)
    }
    if (!existsSync(src)) {
      throw new Error(`Missing ${relative(root, src)}`)
    }
    const out = join(dist, 'en', `${page.route}.md`)
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, stripVitePressChrome(readFileSync(src, 'utf8'), { docsUrl }), 'utf8')
    pageCount++
  }
}

console.log(`Emitted ${pageCount} English .md files into docs/.vitepress/dist/en/`)
