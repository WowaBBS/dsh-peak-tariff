/** Pure schedule arithmetic: phases, transitions, window parsing, and which windows apply. */

// --- schedule core ------------------------------------------------------

export function utcParts(at) {
  const date = new Date(at)
  return {
    day: date.getUTCDay(),
    minute: date.getUTCHours() * 60 + date.getUTCMinutes(),
  }
}

/** UTC midnight of the instant's day. */
export function utcMidnight(at) {
  const date = new Date(at)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}

/**
 * @param holidays - optional list of UTC dates (YYYY-MM-DD) that are Chinese
 *   public holidays: the price is off-peak for the whole day, so a weekday in
 *   that list has no peak window. The list stays empty while the calendar could
 *   not be read.
 */
export function phaseOf(at, windows, warnMinutes, holidays) {
  const { day, minute } = utcParts(at)
  if (day === 0 || day === 6) return 'off'
  if (Array.isArray(holidays) && holidays.length > 0 && holidays.includes(new Date(at).toISOString().slice(0, 10))) return 'off'
  for (const [start, end] of windows) {
    if (minute >= start && minute < end) return 'peak'
    if (warnMinutes > 0 && minute >= start - warnMinutes && minute < start) return 'soon'
  }
  return 'off'
}

/** Instants where the phase may change: day starts and every window edge. */
export function boundariesFrom(at, windows, warnMinutes) {
  const midnight = utcMidnight(at)
  const offsets = [0]
  for (const [start, end] of windows) {
    if (warnMinutes > 0) offsets.push(start - warnMinutes)
    offsets.push(start, end)
  }
  const result = []
  // A stretch of Chinese holidays can hide peak windows for more than a week
  // (National Day plus weekends), so look two weeks ahead.
  for (let day = 0; day <= 14; day += 1) {
    for (const offset of offsets) result.push(midnight + day * DAY + offset * MINUTE)
  }
  return result.sort((left, right) => left - right)
}

/** The next instant whose phase differs from the current one. */
export function nextTransition(at, windows, warnMinutes, holidays) {
  const current = phaseOf(at, windows, warnMinutes, holidays)
  for (const candidate of boundariesFrom(at, windows, warnMinutes)) {
    if (candidate <= at) continue
    if (phaseOf(candidate, windows, warnMinutes, holidays) !== current) return candidate
  }
  return at + DAY
}

/** The next instant a peak window opens, regardless of the current phase. */
export function nextPeakStart(at, windows, holidays) {
  for (const candidate of boundariesFrom(at, windows, 0)) {
    if (candidate > at && phaseOf(candidate, windows, 0, holidays) === 'peak' && phaseOf(candidate - MINUTE, windows, 0, holidays) !== 'peak') {
      return candidate
    }
  }
  return at + DAY
}

/**
 * Read "HH:MM-HH:MM, ..." into UTC-minute windows. A pair whose end is not
 * after its start is one window crossing midnight and is split in two.
 */
export function parseCustom(text) {
  const windows = []
  for (const match of String(text ?? '').matchAll(/(\d{1,2}):(\d{2})\s*[-\u2013\u2014]\s*(\d{1,2}):(\d{2})/g)) {
    const start = Number(match[1]) * 60 + Number(match[2])
    const end = Number(match[3]) * 60 + Number(match[4])
    if (start > 1439 || end > 1440 || start === end) continue
    if (start < end) windows.push([start, end])
    else {
      windows.push([start, 1440])
      if (end > 0) windows.push([0, end])
    }
  }
  return windows
}

/** Shift local-minute windows into UTC using the local offset at `at`. */
export function toUtcWindows(windows, offsetMinutes) {
  const shift = (minute) => (((minute - offsetMinutes) % 1440) + 1440) % 1440
  const result = []
  for (const [start, end] of windows) {
    const utcStart = shift(start)
    const utcEnd = shift(end)
    if (utcStart < utcEnd) result.push([utcStart, utcEnd])
    else {
      result.push([utcStart, 1440])
      if (utcEnd > 0) result.push([0, utcEnd])
    }
  }
  return result
}

/** Local-minus-UTC offset in minutes for one instant (Samara = 240). */
export function localOffset(at) {
  return -new Date(at).getTimezoneOffset()
}

/** Which provider serves a model: a user provider's model id, else DeepSeek. */
export function modelProvider(model, current) {
  if (typeof model !== 'string' || model === '') return undefined
  const users = Array.isArray(current.customProviders) ? current.customProviders : []
  const match = users.find((entry) => entry.model === model)
  if (match !== undefined) return `user:${match.id}`
  if (model.toLowerCase().includes('deepseek')) return 'deepseek'
  return undefined
}

/** A user-defined provider by id, or undefined. */
export function findUserProvider(current, id) {
  const list = Array.isArray(current.customProviders) ? current.customProviders : []
  return list.find((entry) => entry?.id === id)
}

/** Halve a peak price row into the off-peak row. */
function halve(price) {
  return {
    input: price.input / 2,
    cacheRead: price.cacheRead / 2,
    output: price.output / 2,
  }
}

/**
 * Which windows and which prices apply to the current settings. Pure: the
 * caller passes the live Host state and the instant used for local shifts.
 * @returns windows, a kind for the components to localize, and a price set.
 */
export function resolveSchedule(current, state, at) {
  const provider = current.provider
  const overrides = current.overrides !== null && typeof current.overrides === 'object' ? current.overrides : {}
  const override = overrides[provider]
  // A built-in provider may be overridden; the override wins over its preset and
  // over the fetched DeepSeek page.
  if (PRESETS[provider] !== undefined && override !== undefined
    && typeof override.windows === 'string' && override.windows.trim() !== '') {
    const typedOverride = parseCustom(override.windows)
    if (typedOverride.length > 0) {
      const price = override.price
      const priced = price !== null && price !== undefined && typeof price.input === 'number' && typeof price.output === 'number'
      return {
        windows: override.zone === 'local' ? toUtcWindows(typedOverride, localOffset(at)) : typedOverride,
        kind: 'preset-override',
        provider,
        zone: override.zone === 'local' ? 'local' : 'utc',
        prices: priced
          ? {
            source: 'user',
            models: [{
              id: typeof override.model === 'string' && override.model !== '' ? override.model : provider,
              peak: { input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output },
              off: halve({ input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output }),
            }],
          }
          : null,
      }
    }
  }
  if (provider === 'custom') {
    const typed = parseCustom(current.customWindows)
    if (typed.length === 0) return { windows: DEFAULT_WINDOWS, kind: 'custom-invalid', prices: null }
    return {
      windows: current.customZone === 'local' ? toUtcWindows(typed, localOffset(at)) : typed,
      kind: 'custom',
      zone: current.customZone,
      prices: null,
    }
  }
  if (typeof provider === 'string' && provider.startsWith('user:')) {
    const user = findUserProvider(current, provider.slice('user:'.length))
    if (user === undefined) return { windows: DEFAULT_WINDOWS, kind: 'user-missing', prices: null }
    const remote = state.remote !== null && state.remote !== undefined && user.url !== undefined
      && user.url !== '' && state.remote.url === user.url ? state.remote : null
    if (remote !== null && Array.isArray(remote.windows) && remote.windows.length > 0) {
      return {
        windows: remote.windows,
        kind: 'user-remote',
        providerName: user.name,
        checkedAt: Number(remote.checkedAt) || 0,
        prices: Array.isArray(remote.models) && remote.models.length > 0
          ? { source: 'official', models: remote.models }
          : null,
      }
    }
    const typed = parseCustom(user.windows)
    if (typed.length === 0) return { windows: DEFAULT_WINDOWS, kind: 'user-invalid', providerName: user.name, prices: null }
    const price = user.price
    const priced = price !== null && price !== undefined && typeof price.input === 'number' && typeof price.output === 'number'
    return {
      windows: user.zone === 'local' ? toUtcWindows(typed, localOffset(at)) : typed,
      kind: 'user',
      providerName: user.name,
      zone: user.zone,
      prices: priced
        ? {
          source: 'user',
          models: [{
            id: user.model ?? user.name,
            peak: { input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output },
            off: halve({ input: price.input, cacheRead: price.cacheRead ?? price.input, output: price.output }),
          }],
        }
        : null,
    }
  }
  if (provider === 'deepseek') {
    if (!current.checkOfficial) return { windows: DEFAULT_WINDOWS, kind: 'off', prices: state.prices ?? null }
    if (state.windowsSource === 'official') {
      return { windows: state.windows, kind: 'official', checkedAt: state.windowsCheckedAt, prices: state.prices ?? null }
    }
    if (!state.loaded) return { windows: DEFAULT_WINDOWS, kind: 'checking', prices: state.prices ?? null }
    return { windows: DEFAULT_WINDOWS, kind: 'builtin', prices: state.prices ?? null }
  }
  const preset = PRESETS[provider] ?? PRESETS.deepseek
  return { windows: preset.windows, kind: 'preset', provider, prices: null }
}

/** Normalize one provider entry; undefined when it is unusable. */
export function normalizeProviderEntry(entry) {
  if (entry === null || typeof entry !== 'object') return undefined
  const name = typeof entry.name === 'string' ? entry.name.trim() : ''
  if (name === '') return undefined
  const base = normalizeOverrideEntry(entry)
  return {
    name,
    windows: base === undefined ? '' : base.windows,
    zone: base === undefined ? 'utc' : base.zone,
    model: base === undefined ? '' : base.model,
    url: base === undefined ? '' : base.url,
    price: base === undefined ? null : base.price,
  }
}

/** Normalize a built-in provider override; the name is the preset's. */
export function normalizeOverrideEntry(entry) {
  if (entry === null || typeof entry !== 'object') return undefined
  const price = entry.price !== null && typeof entry.price === 'object'
    && typeof entry.price.input === 'number' && typeof entry.price.output === 'number'
    ? {
      input: entry.price.input,
      output: entry.price.output,
      cacheRead: typeof entry.price.cacheRead === 'number' ? entry.price.cacheRead : undefined,
    }
    : null
  const windows = typeof entry.windows === 'string' ? entry.windows.trim() : ''
  const model = typeof entry.model === 'string' ? entry.model.trim() : ''
  const url = typeof entry.url === 'string' ? entry.url.trim() : ''
  if (windows === '' && model === '' && url === '' && price === null) return undefined
  return {
    windows,
    zone: entry.zone === 'local' ? 'local' : 'utc',
    model,
    url,
    price,
  }
}

/**
 * Read an exported providers payload: a list, `{ providers: [...] }`, or one
 * provider object.
 * @returns providers, or an error code: `json`, `shape` or `empty`.
 */
export function parseProvidersPayload(text) {
  let data
  try {
    data = JSON.parse(String(text))
  } catch {
    return { error: 'json' }
  }
  let raw
  if (Array.isArray(data)) raw = data
  else if (Array.isArray(data?.providers)) raw = data.providers
  else if (data?.provider !== undefined) raw = [data.provider]
  else if (data !== null && typeof data === 'object' && typeof data.name === 'string') raw = [data]
  else return { error: 'shape' }
  const providers = raw.map(normalizeProviderEntry).filter((entry) => entry !== undefined)
  if (providers.length === 0) return { error: 'empty' }
  const overrides = {}
  if (data !== null && typeof data === 'object' && data.overrides !== null && typeof data.overrides === 'object' && !Array.isArray(data.overrides)) {
    for (const [id, value] of Object.entries(data.overrides)) {
      const clean = normalizeOverrideEntry(value)
      if (clean !== undefined) overrides[id] = clean
    }
  }
  return { providers, overrides }
}

// --- end schedule core --------------------------------------------------
