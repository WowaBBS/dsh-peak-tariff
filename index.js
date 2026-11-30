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
export const name = 'peak-tariff'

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

function stateBody(now) {
  return {
    windows: windowCache.windows,
    windowsSource: windowCache.source,
    windowsCheckedAt: windowCache.at,
    windowsError: windowCache.error,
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

export function apply(ctx) {
  ctx.inject(['webServer'], (scoped) => {
    scoped.effect(() => scoped.webServer.register({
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
        ])
        return new Response(JSON.stringify({ ...stateBody(now), remote }), {
          headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
        })
      },
    }), 'peak-tariff: state route')
  })
}
