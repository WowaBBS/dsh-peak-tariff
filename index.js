/**
 * Host half of the peak-tariff badge.
 *
 * Serves one same-origin route the browser polls:
 *   GET /peak-tariff/state[?refresh=schedule|prices|rates|all]
 *   → { windows, windowsSource, windowsCheckedAt, windowsError,
 *       prices: { models, source, checkedAt, error },
 *       rates, ratesSource, ratesCheckedAt, ratesError }
 *
 * Peak windows and list prices come from the Markdown build of the published
 * DeepSeek pricing page; exchange rates come from a public FX endpoint. Both are
 * cached for six hours, a failed read retries after five minutes, and every
 * failure keeps the previous value (the built-in table on first run). The
 * `refresh` query bypasses the cache, which is what the settings buttons use:
 * `schedule`/`prices` re-read the page (it carries both), `rates` re-reads FX.
 */
import { readFileSync } from 'node:fs'

export const name = 'peak-tariff'

/** This package's manifest version, the "current version" of the update check. */
const PLUGIN_VERSION = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version
const UPDATE_URL = 'https://registry.npmjs.org/dsh-peak-tariff/latest'

const PRICING_URL = 'https://api-docs.deepseek.com/quick_start/pricing.md'
const FX_URL = 'https://open.er-api.com/v6/latest/USD'
const TTL = 6 * 60 * 60 * 1000
/** A failed read retries sooner than a successful one. */
const RETRY_AFTER = 5 * 60 * 1000
const REQUEST_TIMEOUT = 8000

/** Built-in schedule: UTC minutes from midnight, Monday through Friday. */
const BUILTIN_WINDOWS = [[60, 240], [360, 600]]

/** Built-in USD list prices per 1M tokens, peak and off-peak (half). */
const BUILTIN_MODELS = [
  { id: 'deepseek-flash', peak: { cacheRead: 0.006, input: 0.3, output: 1.2 }, off: { cacheRead: 0.003, input: 0.15, output: 0.6 } },
  { id: 'deepseek-v4-pro', peak: { cacheRead: 0.044, input: 1.32, output: 3.96 }, off: { cacheRead: 0.022, input: 0.66, output: 1.98 } },
]

let windowCache = { at: 0, windows: BUILTIN_WINDOWS, source: 'builtin', error: null }
let priceCache = { at: 0, models: BUILTIN_MODELS, source: 'builtin', error: null }
let fxCache = { at: 0, rates: null, source: 'none', error: null }

async function readText(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT),
    headers: { accept: 'text/markdown, text/plain;q=0.9, */*;q=0.8', 'user-agent': 'dsh-peak-tariff/1.2' },
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return await response.text()
}

/**
 * Pull the published peak windows out of the pricing page text. The prose is
 * "Peak hours are 01:00 - 04:00 and 06:00 - 10:00 UTC, Monday through Friday",
 * so the sentence is located first and only its time pairs are read.
 */
export function parseWindows(text) {
  const flat = String(text).replace(/\s+/g, ' ')
  const sentence = /Peak hours are([^.]{0,240})/i.exec(flat)
  if (sentence === null) return undefined
  const windows = []
  for (const match of sentence[1].matchAll(/(\d{1,2}):(\d{2})\s*[-\u2013\u2014]\s*(\d{1,2}):(\d{2})/g)) {
    const start = Number(match[1]) * 60 + Number(match[2])
    const end = Number(match[3]) * 60 + Number(match[4])
    if (start >= 0 && end <= 1440 && start < end) windows.push([start, end])
  }
  return windows.length > 0 ? windows : undefined
}

const money = (cell) => {
  const value = Number(String(cell).replace(/[^0-9.]/g, ''))
  return Number.isFinite(value) && value > 0 ? value : undefined
}

/**
 * Read the price table: the header row names the models, then one row per
 * (metric, tariff). Metrics are cache-hit input, cache-miss input and output;
 * tariffs are PEAK and OFF-PEAK. A model is kept only with all six figures.
 */
export function parsePrices(text) {
  const lines = String(text).split(/\r?\n/)
  const headerIndex = lines.findIndex((line) => /^\|\s*MODEL\s*\|/.test(line))
  if (headerIndex < 0) return undefined
  const header = lines[headerIndex].split('|').slice(1, -1).map((cell) => cell.trim())
  const modelNames = header.slice(3).map((name) => name.replace(/\s*\(\d+\)\s*$/, '').trim())
  if (modelNames.length === 0) return undefined

  const table = new Map()
  for (const line of lines.slice(headerIndex + 1)) {
    if (!line.trim().startsWith('|')) {
      if (table.size > 0) break
      continue
    }
    const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
    if (!/^PRICING/.test(cells[0] ?? '')) continue
    const metric = cells[1] ?? ''
    const tariff = (cells[2] ?? '').toUpperCase()
    const key = /CACHE HIT/i.test(metric) ? 'cacheRead' : /CACHE MISS/i.test(metric) ? 'input' : /OUTPUT/i.test(metric) ? 'output' : undefined
    if (key === undefined) continue
    if (tariff !== 'PEAK' && tariff !== 'OFF-PEAK') continue
    cells.slice(3).forEach((cell, index) => {
      const value = money(cell)
      const name = modelNames[index]
      if (value === undefined || name === undefined) return
      let model = table.get(name)
      if (model === undefined) {
        model = { id: name, peak: {}, off: {} }
        table.set(name, model)
      }
      model[tariff === 'PEAK' ? 'peak' : 'off'][key] = value
    })
  }

  const models = []
  for (const model of table.values()) {
    const complete = ['cacheRead', 'input', 'output']
      .every((key) => typeof model.peak[key] === 'number' && typeof model.off[key] === 'number')
    if (complete) models.push(model)
  }
  return models.length > 0 ? models : undefined
}

async function refreshSchedule(now, force) {
  const age = now - windowCache.at
  if (!force) {
    if (age < RETRY_AFTER) return
    if (windowCache.source === 'official' && age < TTL) return
  }
  try {
    const text = await readText(PRICING_URL)
    const windows = parseWindows(text)
    if (windows === undefined) throw new Error('peak-window sentence not found')
    windowCache = { at: now, windows, source: 'official', error: null }
    const models = parsePrices(text)
    priceCache = models === undefined
      ? { ...priceCache, at: now, error: 'price table not found' }
      : { at: now, models, source: 'official', error: null }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    windowCache = { ...windowCache, at: now, error: message }
    priceCache = { ...priceCache, at: now, error: message }
  }
}

async function refreshRates(now, force) {
  const age = now - fxCache.at
  if (!force) {
    if (age < RETRY_AFTER) return
    if (fxCache.rates !== null && age < TTL) return
  }
  try {
    const response = await fetch(FX_URL, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      headers: { accept: 'application/json', 'user-agent': 'dsh-peak-tariff/1.2' },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const body = await response.json()
    const source = body?.rates
    if (source === undefined || typeof source !== 'object') throw new Error('rates missing')
    const rates = { USD: 1 }
    for (const [code, value] of Object.entries(source)) {
      if (typeof value === 'number' && value > 0 && /^[A-Z]{3}$/.test(code)) rates[code] = value
    }
    if (Object.keys(rates).length < 2) throw new Error('no usable rates')
    fxCache = { at: now, rates, source: body?.provider ?? 'open.er-api.com', error: null }
  } catch (error) {
    fxCache = { ...fxCache, at: now, error: error instanceof Error ? error.message : String(error) }
  }
}

/**
 * Chinese public holidays: the price is off-peak for the whole day, so a weekday
 * in this list has no peak window. The calendar comes from the community
 * holiday-cn data built out of State Council announcements; mirrors are tried in
 * order and a built-in table (current years) is the offline fallback. Make-up
 * workdays stay off-peak as weekends, which is what the pricing page says.
 */
const HOLIDAY_SOURCES = [
  'https://fastly.jsdelivr.net/gh/NateScarlet/holiday-cn@master',
  'https://gcore.jsdelivr.net/gh/NateScarlet/holiday-cn@master',
  'https://raw.githubusercontent.com/NateScarlet/holiday-cn/master',
  'https://cdn.jsdelivr.net/gh/NateScarlet/holiday-cn@master',
]

/** Off-day dates (isOffDay: true) for the years known offline. */
const BUILTIN_HOLIDAYS = {
  2026: [
    '2026-01-01', '2026-01-02', '2026-01-03',
    '2026-02-15', '2026-02-16', '2026-02-17', '2026-02-18', '2026-02-19',
    '2026-02-20', '2026-02-21', '2026-02-22', '2026-02-23',
    '2026-04-04', '2026-04-05', '2026-04-06',
    '2026-05-01', '2026-05-02', '2026-05-03', '2026-05-04', '2026-05-05',
    '2026-06-19', '2026-06-20', '2026-06-21',
    '2026-09-25', '2026-09-26', '2026-09-27',
    '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04', '2026-10-05',
    '2026-10-06', '2026-10-07',
  ],
  2027: [
    '2027-01-01', '2027-01-02', '2027-01-03',
    '2027-02-05', '2027-02-06', '2027-02-07', '2027-02-08', '2027-02-09',
    '2027-02-10', '2027-02-11', '2027-02-12', '2027-02-13',
    '2027-04-03', '2027-04-04', '2027-04-05',
    '2027-05-01', '2027-05-02', '2027-05-03', '2027-05-04', '2027-05-05',
    '2027-06-09', '2027-09-15',
    '2027-10-01', '2027-10-02', '2027-10-03', '2027-10-04', '2027-10-05',
    '2027-10-06', '2027-10-07',
  ],
}

let holidayCache = { at: 0, dates: [], source: 'builtin', error: null }

/** The Chinese calendar year of an instant (Beijing time, UTC+8). */
function beijingYear(now) {
  return new Date(now + 8 * 3600 * 1000).getUTCFullYear()
}

function builtinHolidays(year) {
  return [...(BUILTIN_HOLIDAYS[year] ?? [])]
}

/** Read one holiday-cn year document: the days marked as off days. */
export function parseHolidayDays(body) {
  if (body === null || typeof body !== 'object' || !Array.isArray(body.days)) return undefined
  const dates = []
  for (const day of body.days) {
    if (day !== null && typeof day === 'object' && day.isOffDay === true
      && typeof day.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day.date)) dates.push(day.date)
  }
  return dates.length > 0 ? [...new Set(dates)].sort() : undefined
}

async function fetchHolidayYear(year) {
  for (const base of HOLIDAY_SOURCES) {
    try {
      const text = await readText(`${base}/${year}.json`)
      const dates = parseHolidayDays(JSON.parse(text))
      if (dates !== undefined) return dates
    } catch { /* this mirror failed; try the next one */ }
  }
  return undefined
}

async function refreshHolidays(now, force) {
  const age = now - holidayCache.at
  if (!force) {
    if (age < RETRY_AFTER) return
    if (holidayCache.source === 'official' && age < TTL) return
  }
  const first = beijingYear(now)
  const years = [first, first + 1]
  const dates = []
  let missing = 0
  for (const year of years) {
    const fetched = await fetchHolidayYear(year)
    if (fetched === undefined) {
      missing += 1
      dates.push(...builtinHolidays(year))
    } else {
      dates.push(...fetched)
    }
  }
  holidayCache = {
    at: now,
    dates: [...new Set(dates)].sort(),
    source: missing === 0 ? 'official' : 'builtin',
    error: missing === 0 ? null : `holiday calendar unavailable for ${missing} year(s)`,
  }
}

function stateBody(now) {
  return {
    windows: windowCache.windows,
    windowsSource: windowCache.source,
    windowsCheckedAt: windowCache.at,
    windowsError: windowCache.error,
    holidays: {
      dates: holidayCache.dates,
      source: holidayCache.source,
      checkedAt: holidayCache.at,
      error: holidayCache.error,
    },
    prices: {
      models: priceCache.models,
      source: priceCache.source,
      checkedAt: priceCache.at,
      error: priceCache.error,
    },
    rates: fxCache.rates,
    ratesSource: fxCache.source,
    ratesCheckedAt: fxCache.at,
    ratesError: fxCache.error,
    at: now,
  }
}

/**
 * Read one provider page on demand: peak windows from the "Peak hours are …"
 * sentence, prices from the same table shape when the page has one. Manual only,
 * so nothing is cached here.
 */
async function readRemote(url, now) {
  if (!/^https?:\/\//i.test(url)) return { url, error: 'bad-url' }
  try {
    const text = await readText(url)
    const windows = parseWindows(text)
    const models = parsePrices(text)
    if (windows === undefined && models === undefined) return { url, error: 'no-schedule' }
    return { url, windows, models, checkedAt: now, error: null }
  } catch (error) {
    return { url, error: error instanceof Error ? error.message : String(error) }
  }
}

/** Numeric compare of two dotted versions, prerelease counts as below its release. */
export function compareVersions(a, b) {
  const parts = (value) => String(value ?? '').split('-')
  const [aBase, ...aPre] = parts(a)
  const [bBase, ...bPre] = parts(b)
  const aNum = aBase.split('.').map((part) => Number(part) || 0)
  const bNum = bBase.split('.').map((part) => Number(part) || 0)
  for (let i = 0; i < Math.max(aNum.length, bNum.length); i += 1) {
    const diff = (aNum[i] ?? 0) - (bNum[i] ?? 0)
    if (diff !== 0) return diff > 0 ? 1 : -1
  }
  const aSuffix = aPre.join('-')
  const bSuffix = bPre.join('-')
  if (aSuffix === bSuffix) return 0
  if (aSuffix === '') return 1
  if (bSuffix === '') return -1
  return aSuffix > bSuffix ? 1 : -1
}

/** The active plugin manager, when this profile has one (it may be absent). */
let pluginManager

function jsonResponse(data) {
  return new Response(JSON.stringify(data), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  })
}

/**
 * Ask the npm registry for the latest release and, when the plugin manager is
 * present, how this installation can be updated ('registry' or 'git'; null for
 * a link: or other non-updatable install).
 */
async function updateInfo() {
  const info = { current: PLUGIN_VERSION, latest: null, updateAvailable: false, mode: null, error: null }
  let latest = null
  try {
    const response = await fetch(UPDATE_URL, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT),
      headers: { accept: 'application/json', 'user-agent': `dsh-peak-tariff/${PLUGIN_VERSION}` },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const body = await response.json()
    latest = typeof body?.version === 'string' ? body.version : null
    if (latest === null) throw new Error('version missing')
  } catch (error) {
    return { ...info, error: error instanceof Error ? error.message : String(error) }
  }
  info.latest = latest
  info.updateAvailable = compareVersions(latest, PLUGIN_VERSION) > 0
  if (pluginManager !== undefined) {
    try {
      const bundles = await pluginManager.listBundles({ names: ['dsh-peak-tariff'] })
      const mine = Array.isArray(bundles) ? bundles.find((item) => item.name === 'dsh-peak-tariff') : undefined
      info.mode = mine?.update ?? null
      if (mine?.version !== undefined) info.installed = mine.version
    } catch { /* the manager did not answer; leave the mode unknown */ }
  }
  return info
}

export function apply(ctx) {
  ctx.inject(['pluginManager'], (scoped) => {
    pluginManager = scoped.pluginManager
    scoped.effect(() => () => {
      if (pluginManager === scoped.pluginManager) pluginManager = undefined
    }, 'peak-tariff: plugin manager')
  })
  ctx.inject(['webServer'], (scoped) => {
    scoped.effect(() => {
      const offState = scoped.webServer.register({
        kind: 'exact',
        path: '/peak-tariff/state',
        resource: async (request) => {
          const now = Date.now()
          const params = new URL(request.url).searchParams
          const refresh = params.get('refresh')
          // The page carries both the windows and the price table.
          const pageForced = refresh === 'all' || refresh === 'schedule' || refresh === 'prices'
          const ratesForced = refresh === 'all' || refresh === 'rates'
          const target = params.get('url')
          const remote = target === null ? undefined : await readRemote(target, now)
          await Promise.all([
            refreshSchedule(now, pageForced),
            refreshRates(now, ratesForced),
            refreshHolidays(now, pageForced),
          ])
          return new Response(JSON.stringify({ ...stateBody(now), remote }), {
            headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
          })
        },
      })
      const offUpdate = scoped.webServer.register({
        kind: 'exact',
        path: '/peak-tariff/update',
        resource: async (request) => {
          const applyUpdate = new URL(request.url).searchParams.get('apply') === '1'
          const info = await updateInfo()
          if (!applyUpdate || info.error !== null || !info.updateAvailable) return jsonResponse(info)
          if (info.mode === null || pluginManager === undefined) return jsonResponse({ ...info, application: 'not-updatable' })
          try {
            const result = await pluginManager.updateBundle('dsh-peak-tariff', info.latest)
            return jsonResponse({ ...info, application: result?.result?.application ?? 'unknown' })
          } catch (error) {
            return jsonResponse({ ...info, application: 'failed', error: error instanceof Error ? error.message : String(error) })
          }
        },
      })
      return () => { offState(); offUpdate() }
    }, 'peak-tariff: routes')
  })
}
