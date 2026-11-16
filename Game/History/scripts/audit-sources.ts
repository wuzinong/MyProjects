import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { chapters, sources } from './catalog.ts'
import { parse } from 'parse5'
import type { DefaultTreeAdapterMap } from 'parse5'

type HtmlNode = DefaultTreeAdapterMap['node']
function plainText(node: HtmlNode): string {
  if (
    'tagName' in node &&
    ['script', 'style', 'nav', 'footer'].includes(node.tagName)
  )
    return ''
  if (
    'attrs' in node &&
    node.attrs.some(
      (attribute) =>
        attribute.name === 'class' &&
        /(?:^| )(?:navbox|reflist)(?: |$)/.test(attribute.value),
    )
  )
    return ''
  if ('value' in node && node.nodeName === '#text') return node.value
  return 'childNodes' in node ? node.childNodes.map(plainText).join(' ') : ''
}

const output = process.argv[2]
if (!output) throw new Error('Pass a path for the source-audit JSON report.')
const exec = promisify(execFile)
let unique = [
  ...new Map(sources.map((source) => [source.url, source])).values(),
]
const results: {
  id: string
  url: string
  status: number
  title: string
  dates: { event: string; year: number; excerpts: string[] }[]
  error?: string
}[] = []
if (process.argv.includes('--resume')) {
  const previous: { results: typeof results } = JSON.parse(
    await readFile(output, 'utf8'),
  )
  results.push(
    ...previous.results.filter((result) => {
      if (!sources.some((source) => source.url === result.url)) return false
      if (result.status === 403) return true
      if (
        result.status !== 200 ||
        result.dates.some((date) => !date.excerpts.length)
      )
        return false
      const relatedIds = sources
        .filter((source) => source.url === result.url)
        .map((source) => source.id)
      const currentDates = chapters
        .flatMap((chapter) => chapter.events)
        .filter((event) =>
          event.sourceIds.some((id) => relatedIds.includes(id)),
        )
        .flatMap((event) =>
          [...new Set([event.date.start, event.date.end])].map(
            (year) => `${event.id}/${year}`,
          ),
        )
      const previousDates = new Set(
        result.dates.map((date) => `${date.event}/${date.year}`),
      )
      return (
        currentDates.length === previousDates.size &&
        currentDates.every((date) => previousDates.has(date))
      )
    }),
  )
  unique = unique.filter(
    (source) => !results.some((result) => result.url === source.url),
  )
}
let next = 0
let limited = false
async function worker() {
  while (next < unique.length && !limited) {
    const source = unique[next++]
    try {
      const { stdout } = await exec(
        process.platform === 'win32' ? 'curl.exe' : 'curl',
        [
          '--silent',
          '--show-error',
          '--location',
          '--max-time',
          '30',
          '--write-out',
          '\n%{http_code}',
          source.url,
        ],
        { maxBuffer: 12 * 1024 * 1024, windowsHide: true },
      )
      const status = Number(stdout.slice(stdout.lastIndexOf('\n') + 1).trim())
      const html = stdout.slice(0, stdout.lastIndexOf('\n'))
      const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''
      const document = parse(html)
      const body = plainText(document)
        .replace(/\s+/g, ' ')
        .replace(/(\d),(\d{3})/g, '$1$2')
      const relatedIds = sources
        .filter((item) => item.url === source.url)
        .map((item) => item.id)
      const related = chapters
        .flatMap((chapter) => chapter.events)
        .filter((item) => item.sourceIds.some((id) => relatedIds.includes(id)))
      const dates = related.flatMap((event) =>
        [...new Set([event.date.start, event.date.end])].map((year) => {
          const pattern = new RegExp(`(?<!\\d)${Math.abs(year)}(?!\\d)`, 'g')
          const matches = [...body.matchAll(pattern)].slice(0, 3)
          return {
            event: event.id,
            year,
            excerpts: matches.map((match) =>
              body.slice(Math.max(0, match.index! - 85), match.index! + 150),
            ),
          }
        }),
      )
      results.push({ id: source.id, url: source.url, status, title, dates })
      if (status === 429) limited = true
    } catch (error) {
      results.push({
        id: source.id,
        url: source.url,
        status: 0,
        title: '',
        dates: [],
        error:
          error instanceof Error ? error.message.slice(0, 200) : String(error),
      })
    }
    await new Promise((resolve) => setTimeout(resolve, 2500))
  }
}
await worker()
for (const source of unique.slice(next))
  results.push({
    id: source.id,
    url: source.url,
    status: 0,
    title: '',
    dates: [],
    error: 'Deferred after server rate limit; retry later.',
  })
await mkdir(dirname(output), { recursive: true })
await writeFile(
  output,
  JSON.stringify(
    {
      method:
        'TLS-verified curl; date excerpts are editorial review aids, not proof of historical accuracy.',
      results,
    },
    null,
    2,
  ),
)
console.log(
  JSON.stringify(
    {
      total: results.length,
      accessible: results.filter((result) => result.status === 200).length,
      failures: results
        .filter((result) => result.status !== 200)
        .map(({ id, status, error }) => ({ id, status, error })),
      datesNeedingReview: results.flatMap((result) =>
        result.status === 200
          ? result.dates
              .filter((date) => !date.excerpts.length)
              .map(({ event, year }) => ({ event, year }))
          : [],
      ),
    },
    null,
    2,
  ),
)
if (results.some((result) => result.status !== 200)) process.exitCode = 1
