import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'node:net'
import { join } from 'node:path'

import lighthouse, { type Config, type Flags } from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'

import { type ColorScheme, launchMutedBrowser } from './checks/muted-browser.ts'
import {
  type RunningPreview,
  startPreviewServer
} from './checks/preview-server.ts'
import { exitOnHelp } from './operations/shell.ts'

exitOnHelp(`pnpm lighthouse — audits every page on a phone and a desktop, light and
dark, and fails unless each scores 100 in accessibility, best practices and
SEO. Run it after pnpm build, before shipping a change a visitor sees.

Usage: pnpm lighthouse [-h, --help]

  LIGHTHOUSE_BASE_URL        audit that deployment instead of the built dist
  LIGHTHOUSE_DEBUGGING_PORT  pin the browser's debugging port

Needs pnpm build first (it serves dist with vite preview) and Chromium for
Playwright. Writes its reports to lighthouse-reports/.
Exits 0 when every page scores 100, 1 otherwise.`)

/**
 * Every audited page, on a phone and on a desktop, in daylight and at night,
 * scores 100 in accessibility, best practices and SEO, or the run fails. No
 * performance score and no budget: simulated throttling swings them between
 * two runs of one build, and a feature had to raise a budget by hand. A part
 * that loads shows a loader instead. The three categories left score the same
 * on every run, so each page is measured once.
 *
 * `LIGHTHOUSE_BASE_URL` audits a deployment; otherwise the built `dist` is
 * served by `vite preview`. `LIGHTHOUSE_DEBUGGING_PORT` pins the browser's
 * debugging port; otherwise the system hands out a free one, so two projects'
 * runs never meet on it.
 */

const ROOT = join(import.meta.dirname, '..')
const REPORT_DIR = join(ROOT, 'lighthouse-reports')

/** Every page the sitemap lists, the hub and each game in both languages. */
const readSitemapPaths = async (): Promise<string[]> => {
  const sitemap = await readFile(join(ROOT, 'public', 'sitemap.xml'), 'utf8')
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]

  return locations.map(([, location]) => new URL(location ?? '').pathname)
}

const AUDITED_PATHS = await readSitemapPaths()

const GATED_CATEGORIES = ['accessibility', 'best-practices', 'seo']
const MIN_SCORE = 100

type FormFactor = 'desktop' | 'mobile'

type Measure = {
  report: string
  scores: Record<string, number>
}

const configFor: Record<FormFactor, Config | undefined> = {
  desktop: desktopConfig,
  mobile: undefined
}

/** A port nothing listens on, as the system hands it out. */
const freePort = (): Promise<number> =>
  new Promise((resolvePort, reject) => {
    const server = createServer()
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      server.close(() =>
        typeof address === 'object' && address !== null
          ? resolvePort(address.port)
          : reject(new Error('The system handed out no port'))
      )
    })
  })

const DEBUGGING_PORT =
  Number(process.env.LIGHTHOUSE_DEBUGGING_PORT) || (await freePort())

/** Throws on a run that measured nothing: a page that never painted is no score of 0. */
const measure = async (
  url: string,
  formFactor: FormFactor
): Promise<Measure> => {
  const flags: Flags = {
    logLevel: 'error',
    onlyCategories: GATED_CATEGORIES,
    output: 'html',
    port: DEBUGGING_PORT
  }
  const result = await lighthouse(url, flags, configFor[formFactor])

  if (result === undefined) {
    throw new Error(`Lighthouse returned nothing for ${url} (${formFactor})`)
  }

  const { runtimeError } = result.lhr

  if (runtimeError !== undefined) {
    throw new Error(
      `${url} (${formFactor}): ${runtimeError.code} ${runtimeError.message}`
    )
  }

  const scores = Object.fromEntries(
    GATED_CATEGORIES.map((id) => {
      const score = result.lhr.categories[id]?.score

      if (typeof score !== 'number') {
        throw new Error(
          `${url} (${formFactor}): Lighthouse could not score ${id}`
        )
      }

      return [id, Math.round(score * 100)]
    })
  )

  return { report: String(result.report), scores }
}

const failuresOf = (reading: Measure): string[] =>
  Object.entries(reading.scores)
    .filter(([, score]) => score < MIN_SCORE)
    .map(([id, score]) => `${id} ${score}`)

const reportNameFor = (
  path: string,
  formFactor: FormFactor,
  scheme: ColorScheme
) =>
  `${path.slice(1).replaceAll('/', '-') || 'root'}.${formFactor}.${scheme}.html`

const auditEveryPage = async (origin: string): Promise<string[]> => {
  const failures: string[] = []

  await mkdir(REPORT_DIR, { recursive: true })

  for (const colorScheme of ['light', 'dark'] satisfies ColorScheme[]) {
    const browser = await launchMutedBrowser({
      colorScheme,
      debuggingPort: DEBUGGING_PORT
    })

    try {
      for (const formFactor of ['mobile', 'desktop'] satisfies FormFactor[]) {
        for (const path of AUDITED_PATHS) {
          const label = `${path} ${formFactor} ${colorScheme}`
          const reading = await measure(`${origin}${path}`, formFactor)
          const broken = failuresOf(reading)

          console.info(
            `${broken.length === 0 ? 'ok  ' : 'FAIL'} ${label.padEnd(24)}${broken.length === 0 ? '' : ` ${broken.join(', ')}`}`
          )

          if (broken.length > 0) {
            failures.push(`${label}: ${broken.join(', ')}`)
          }
          await writeFile(
            join(REPORT_DIR, reportNameFor(path, formFactor, colorScheme)),
            reading.report
          )
        }
      }
    } finally {
      await browser.close()
    }
  }

  return failures
}

const baseUrl = process.env.LIGHTHOUSE_BASE_URL
const local: RunningPreview | undefined =
  baseUrl === undefined ? await startPreviewServer() : undefined

try {
  const failures = await auditEveryPage(baseUrl ?? local?.origin ?? '')

  if (failures.length > 0) {
    console.error(
      `\n${failures.length} audit(s) under the bar, reports in lighthouse-reports/:\n${failures.join('\n')}`
    )
    process.exitCode = 1
  } else {
    console.info(
      '\nEvery page scores 100 in accessibility, best practices and SEO, on both screens and in both themes.'
    )
  }
} catch (error) {
  console.error('\nThe Lighthouse gate could not measure:', error)
  process.exitCode = 1
} finally {
  await local?.close()
}
