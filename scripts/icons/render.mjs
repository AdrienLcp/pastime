const HELP = `pnpm icons — render the home-screen icons from their SVG sources

Writes public/icons/*.png from scripts/icons/icon.svg (the full mark) and
scripts/icons/maskable.svg (kept inside the 80 % safe zone). favicon.svg is
served as is and is not rendered here. Run it after editing either SVG, then
commit the PNGs.

Usage:
  pnpm icons [--dry-run]

Options:
  --dry-run  List the icons it would render, write nothing
  --help     Show this help

Requires: pnpm install (sharp).
Exit codes: 0 done, 1 a render failed, 2 a bad option.
`

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import sharp from 'sharp'

const root = fileURLToPath(new URL('../../', import.meta.url))

const ICONS = [
  {
    output: 'apple-touch-icon.png',
    size: 180,
    source: 'scripts/icons/icon.svg'
  },
  { output: 'icon-192.png', size: 192, source: 'scripts/icons/icon.svg' },
  { output: 'icon-512.png', size: 512, source: 'scripts/icons/icon.svg' },
  {
    output: 'icon-maskable-512.png',
    size: 512,
    source: 'scripts/icons/maskable.svg'
  }
]

const args = process.argv.slice(2)
if (args.includes('--help')) {
  process.stdout.write(HELP)
  process.exit(0)
}
const unknown = args.filter((arg) => arg !== '--dry-run')
if (unknown.length > 0) {
  process.stderr.write(`icons: unknown option ${unknown.join(' ')}\n\n${HELP}`)
  process.exit(2)
}
const dryRun = args.includes('--dry-run')

for (const { output, size, source } of ICONS) {
  if (!dryRun) {
    const svg = readFileSync(`${root}${source}`, 'utf8').replace(
      '<svg ',
      `<svg width="${size}" height="${size}" `
    )
    await sharp(Buffer.from(svg))
      .removeAlpha()
      .png()
      .toFile(`${root}public/icons/${output}`)
  }
  process.stdout.write(
    `icons: ${output} (${size}px) from ${source}${dryRun ? ' (dry run)' : ''}\n`
  )
}
process.stdout.write(
  `icons: ${ICONS.length} ${dryRun ? 'to render, nothing written' : 'rendered into public/icons/'}\n`
)
