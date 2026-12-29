/** Settings persistence and the live Host state the UI subscribes to. */
export const DEFAULT_SETTINGS = {
  provider: 'deepseek',
  customWindows: '',
  customZone: 'utc',
  customProviders: [],
  overrides: {},
  /** Currencies offered in the quick select, in the user's order. */
  currencies: [...CURRENCIES],
  warnMinutes: DEFAULT_WARN,
  labelCountdown: true,
  currency: 'USD',
  checkOfficial: true,
}

/** Normalize a stored record: unknown providers, zones and currencies fall back. */
export function normalizeSettings(raw) {
  const merged = { ...DEFAULT_SETTINGS, ...(raw ?? {}) }
  if (!Array.isArray(merged.customProviders)) merged.customProviders = []
  merged.customProviders = merged.customProviders.flatMap((entry) => {
    if (entry === null || typeof entry !== 'object' || typeof entry.id !== 'string') return []
    const clean = normalizeProviderEntry(entry)
    return clean === undefined ? [] : [{ id: entry.id, ...clean }]
  })
  const provider = merged.provider
  const known = PROVIDERS.includes(provider)
    || (typeof provider === 'string' && provider.startsWith('user:') && merged.customProviders.some((entry) => `user:${entry.id}` === provider))
  const overrides = {}
  if (merged.overrides !== null && typeof merged.overrides === 'object' && !Array.isArray(merged.overrides)) {
    for (const [id, value] of Object.entries(merged.overrides)) {
      const clean = normalizeOverrideEntry(value)
      if (clean !== undefined) overrides[id] = clean
    }
  }
  merged.overrides = overrides
  if (!known) merged.provider = 'deepseek'
  if (merged.customZone !== 'local') merged.customZone = 'utc'
  const codes = Array.isArray(merged.currencies)
    ? merged.currencies.filter((code) => typeof code === 'string' && /^[A-Z]{3}$/.test(code))
    : []
  const unique = [...new Set(codes)]
  merged.currencies = unique.length > 0 ? unique : [...CURRENCIES]
  if (typeof merged.currency !== 'string' || !/^[A-Z]{3}$/.test(merged.currency)) merged.currency = 'USD'
  return merged
}

function readSettings() {
  try {
    let raw = localStorage.getItem(SETTINGS_KEY)
    if (raw === null) {
      const legacy = localStorage.getItem(LEGACY_SETTINGS_KEY)
      if (legacy !== null) {
        localStorage.setItem(SETTINGS_KEY, legacy)
        localStorage.removeItem(LEGACY_SETTINGS_KEY)
        raw = legacy
      }
    }
    return normalizeSettings(JSON.parse(raw ?? '{}'))
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export let settings = readSettings()
const settingsListeners = new Set()

export function setSettings(patch) {
  settings = normalizeSettings({ ...settings, ...patch })
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  } catch {
    /* private mode: keep the in-memory value */
  }
  for (const listener of settingsListeners) listener()
}

function subscribeSettings(listener) {
  settingsListeners.add(listener)
  return () => { settingsListeners.delete(listener) }
}

export function useSettings() {
  return React.useSyncExternalStore(subscribeSettings, () => settings, () => settings)
}

/** A stable id for a user provider; the name is presentation only. */
export function newProviderId() {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export function addUserProvider(entry) {
  setSettings({ customProviders: [...settings.customProviders, entry] })
  return `user:${entry.id}`
}

export function updateUserProvider(id, entry) {
  setSettings({
    customProviders: settings.customProviders.map((item) => (item.id === id ? { ...item, ...entry } : item)),
  })
}

export function removeUserProvider(id) {
  const provider = settings.provider === `user:${id}` ? 'deepseek' : settings.provider
  setSettings({
    provider,
    customProviders: settings.customProviders.filter((item) => item.id !== id),
  })
}

/** Move one provider by `delta` places in the list; out-of-range moves are no-ops. */
export function moveUserProvider(id, delta) {
  const list = [...settings.customProviders]
  const index = list.findIndex((item) => item.id === id)
  const target = index + delta
  if (index < 0 || target < 0 || target >= list.length) return
  const [item] = list.splice(index, 1)
  list.splice(target, 0, item)
  setSettings({ customProviders: list })
}

/** Append imported providers under fresh ids; returns how many were added. */
export function importProviders(entries, overrides) {
  const added = entries.map((entry) => ({ id: newProviderId(), ...entry }))
  const patch = { customProviders: [...settings.customProviders, ...added] }
  if (overrides !== undefined && Object.keys(overrides).length > 0) {
    patch.overrides = { ...settings.overrides, ...overrides }
  }
  setSettings(patch)
  return added.length
}

/** Save or clear the override of a built-in provider. */
export function setProviderOverride(id, entry) {
  const clean = normalizeOverrideEntry(entry)
  const overrides = { ...settings.overrides }
  if (clean === undefined) delete overrides[id]
  else overrides[id] = clean
  setSettings({ overrides })
}

// --- live state (official schedule, prices, rates) ------------------------

const initialLive = {
  loaded: false,
  windows: DEFAULT_WINDOWS,
  windowsSource: 'builtin',
  windowsCheckedAt: 0,
  windowsError: null,
  prices: null,
  rates: null,
  ratesSource: null,
  ratesCheckedAt: 0,
  ratesError: null,
  remote: null,
  /** Chinese public holidays (UTC dates) from the Host calendar. */
  holidays: [],
  holidaysSource: null,
  holidaysCheckedAt: 0,
  /** DSH version reported by the Host (`DSH_INSTALL_DIR/package.json`), or null. */
  dshVersion: null,
  refreshing: null,
}

export let live = initialLive
const liveListeners = new Set()

function publishLive(next) {
  live = next
  for (const listener of liveListeners) listener()
}

function subscribeLive(listener) {
  liveListeners.add(listener)
  return () => { liveListeners.delete(listener) }
}

export function useLive() {
  return React.useSyncExternalStore(subscribeLive, () => live, () => live)
}

/**
 * Read the Host route.
 * @param refresh - omitted for the cached read, or `schedule` / `rates` / `all`
 *   to make the Host bypass its cache.
 */
export async function refreshLive(refresh, target) {
  const query = []
  if (refresh !== undefined) query.push(`refresh=${refresh}`)
  if (typeof target === 'string' && target !== '') query.push(`url=${encodeURIComponent(target)}`)
  const url = query.length === 0 ? STATE_URL : `${STATE_URL}?${query.join('&')}`
  publishLive({ ...live, refreshing: refresh ?? live.refreshing })
  try {
    const response = await fetch(url, { headers: { accept: 'application/json' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const body = await response.json()
    publishLive({
      loaded: true,
      windows: Array.isArray(body.windows) && body.windows.length > 0 ? body.windows : DEFAULT_WINDOWS,
      windowsSource: body.windowsSource === 'official' ? 'official' : 'builtin',
      windowsCheckedAt: Number(body.windowsCheckedAt) || 0,
      windowsError: body.windowsError ?? null,
      prices: body.prices ?? null,
      rates: body.rates ?? null,
      ratesSource: body.ratesSource ?? null,
      ratesCheckedAt: Number(body.ratesCheckedAt) || 0,
      ratesError: body.ratesError ?? null,
      remote: body.remote ?? null,
      holidays: Array.isArray(body.holidays?.dates) ? body.holidays.dates : live.holidays,
      holidaysSource: body.holidays?.source ?? live.holidaysSource,
      holidaysCheckedAt: Number(body.holidays?.checkedAt) || live.holidaysCheckedAt,
      dshVersion: typeof body.dshVersion === 'string' ? body.dshVersion : live.dshVersion,
      refreshing: null,
    })
  } catch (error) {
    publishLive({
      ...live,
      loaded: true,
      refreshing: null,
      windowsError: live.windowsError ?? (error instanceof Error ? error.message : String(error)),
    })
  }
}

/** Every currency the Host reported, USD first. */
export function currencyList(state) {
  const codes = state.rates === null || state.rates === undefined ? [] : Object.keys(state.rates)
  const unique = new Set(['USD', ...CURRENCIES, ...codes])
  return [...unique].sort((left, right) => (left === 'USD' ? -1 : right === 'USD' ? 1 : left.localeCompare(right)))
}
