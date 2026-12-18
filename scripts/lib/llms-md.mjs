/**
 * Shared markdown scrubbing for LLM-facing docs.
 */

/**
 * @param {string} md
 * @param {{ docsUrl?: string }} [opts]
 */
export function stripVitePressChrome(md, opts = {}) {
  const docsUrl = String(opts.docsUrl || '').replace(/\/+$/, '')
  let s = md.replace(/^\uFEFF/, '')
  s = s.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '')
  s = s.replace(/^<script\b[^>]*>[\s\S]*?<\/script>\r?\n*/i, '')
  s = s.replace(/^<!--[\s\S]*?-->\r?\n*/, '')
  s = s.replace(/!?\[[^\]]*\]\([^)]+\)/g, (m) => (m.startsWith('!') ? '' : m))
  s = s.replace(/\n{3,}/g, '\n\n')
  if (docsUrl) {
    s = s.replace(/\]\((\/(?:en\/)?[^)]+)\)/g, `](${docsUrl}$1)`)
  }
  return s.trim() + '\n'
}

export function demoteHeadings(md) {
  return md.replace(/^(#{1,5})(\s)/gm, (_, hashes, space) => `#${hashes}${space}`)
}
