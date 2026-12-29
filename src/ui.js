/** Formatting helpers, styles, the composer badge, the settings row and its dialog. */
export function localeTag() {
  if (typeof document === 'undefined') return undefined
  return document.documentElement.lang === '' ? undefined : document.documentElement.lang
}

export function clock(at) {
  const options = { hour: '2-digit', minute: '2-digit', hour12: false }
  try {
    return new Intl.DateTimeFormat(localeTag(), options).format(new Date(at))
  } catch {
    return new Date(at).toISOString().slice(11, 16)
  }
}

/** Format a window list as "05:00–08:00, 10:00–14:00" for any count. */
export function windowsText(pairs) {
  return pairs.map(([start, end]) => `${start}–${end}`).join(', ')
}

export function utcWindows(windows) {
  const text = (minute) => {
    const hours = Math.floor(minute / 60)
    return `${String(hours).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
  }
  return windows.map(([start, end]) => [text(start), text(end)])
}

export function localWindows(at, windows) {
  const midnight = utcMidnight(at)
  return windows.map(([start, end]) => [clock(midnight + start * MINUTE), clock(midnight + end * MINUTE)])
}

export function leftText(ms, t) {
  if (ms < MINUTE) return t('left.lessMinute')
  const minutes = Math.floor(ms / MINUTE)
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return t('left.minutes', { m: rest })
  return t('left.hoursMinutes', { h: hours, m: rest })
}

/** Compact duration with an explicit unit, so it never reads as a clock time. */
export function compactLeft(ms, t) {
  const total = Math.max(0, Math.floor(ms / MINUTE))
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  if (hours === 0) return t('short.minutes', { m: minutes })
  if (minutes === 0) return t('short.hours', { h: hours })
  return `${t('short.hours', { h: hours })} ${t('short.minutes', { m: minutes })}`
}

export function money(value, currency) {
  try {
    return new Intl.NumberFormat(localeTag(), {
      style: 'currency',
      currency,
      maximumFractionDigits: value < 1 ? 3 : 2,
    }).format(value)
  } catch {
    return `${value} ${currency}`
  }
}

export const TINTS = {
  peak: 'var(--dsw-alias-state-error-primary)',
  soon: 'var(--dsw-alias-state-warn-primary)',
  off: 'var(--dsw-alias-state-success-primary)',
}

export const rootStyle = { position: 'relative', display: 'inline-flex', flex: 'none' }

export function triggerStyle(open) {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    flex: 'none',
    margin: 0,
    padding: '1px 8px',
    border: 'none',
    borderRadius: 'var(--dsw-radius-sm)',
    background: open ? 'var(--dsw-alias-interactive-bg-hover)' : 'transparent',
    color: open ? 'var(--dsw-alias-label-secondary)' : 'var(--dsw-alias-label-tertiary)',
    fontFamily: 'inherit',
    fontSize: 'var(--dsh-content-font-size-secondary, 13px)',
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    anchorName: '--dsh-peak-tariff',
  }
}

export function dotStyle(phase, open) {
  return {
    width: '8px',
    height: '8px',
    flex: 'none',
    borderRadius: '999px',
    background: TINTS[phase],
    boxShadow: open ? `0 0 0 3px color-mix(in srgb, ${TINTS[phase]} 22%, transparent)` : 'none',
  }
}

// Fixed positioning anchored to the trigger, so no scrolling ancestor can
// clip the card and it never pushes the composer layout around.
export const panelStyle = {
  position: 'fixed',
  positionAnchor: '--dsh-peak-tariff',
  left: 'anchor(left)',
  bottom: 'calc(anchor(top) + 6px)',
  zIndex: 1100,
  boxSizing: 'border-box',
  width: 'min(380px, calc(100vw - 24px))',
  maxHeight: 'min(420px, 60vh)',
  overflowY: 'auto',
  padding: '12px',
  border: '0.5px solid var(--dsw-alias-border-l1)',
  borderRadius: 'var(--dsw-radius-lg)',
  background: 'var(--dsw-specific-menu, var(--dsw-alias-bg-overlay))',
  backdropFilter: 'var(--dsw-menu-backdrop-filter)',
  boxShadow: 'var(--dsw-elevation-prominent)',
  color: 'var(--dsw-alias-label-secondary)',
  fontSize: '12px',
  lineHeight: '20px',
  textAlign: 'left',
  whiteSpace: 'normal',
}

export const headingStyle = { margin: '0 0 4px', color: 'var(--dsw-alias-label-primary)', fontWeight: 500 }
export const faint = { color: 'var(--dsw-alias-label-tertiary)' }
export const noteStyle = { margin: '6px 0 0', ...faint }
export const controlStyle = {
  font: 'inherit',
  fontSize: '13px',
  color: 'var(--dsw-alias-label-primary)',
  background: 'var(--dsw-alias-bg-layer-2)',
  border: '0.5px solid var(--dsw-alias-border-l2)',
  borderRadius: 'var(--dsw-radius-sm)',
  padding: '2px 6px',
}
export const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '4px 0' }
export const labelStyle = { color: 'var(--dsw-alias-label-primary)', fontSize: '13px' }

/** The price rows for one resolved schedule, already in the chosen currency. */
export function PriceBlock({ prices, phase, currency, rates, ratesSource, t }) {
  if (prices === null || prices === undefined) return null
  const rate = currency === 'USD' ? 1 : rates?.[currency]
  const displayCurrency = rate === undefined ? 'USD' : currency
  const convert = (value) => value * (rate ?? 1)
  const models = Array.isArray(prices.models) ? prices.models : []
  if (models.length === 0) return null
  const tariff = phase === 'peak' ? 'peak' : 'off'
  const checkedAt = Number(prices.checkedAt) || 0
  return h(
    'div',
    { style: { marginTop: '6px', paddingTop: '6px', borderTop: '0.5px solid var(--dsw-alias-border-l1)' } },
    h('div', { style: { color: 'var(--dsw-alias-label-primary)' } }, t('prices.title', { currency: displayCurrency })),
    h('div', { style: faint }, t(`prices.tariff.${tariff}`)),
    ...models.map((model) => {
      const row = model[tariff] ?? model.peak
      return h(
        'div',
        { key: model.id, style: { fontVariantNumeric: 'tabular-nums' } },
        t('prices.line', {
          model: model.id,
          input: money(convert(row.input), displayCurrency),
          cache: money(convert(row.cacheRead), displayCurrency),
          output: money(convert(row.output), displayCurrency),
        }),
      )
    }),
    rate === undefined ? h('div', { style: faint }, t('prices.noRates')) : null,
    h('div', { style: faint }, prices.source === 'user'
      ? t('prices.userSource')
      : t('prices.source', {
        source: ratesSource ?? 'open.er-api.com',
        at: checkedAt > 0 ? clock(checkedAt) : '—',
      })),
  )
}

/** The session's selected model id from the durable selection projection. */
export function readSelectedModel(selection) {
  if (selection === null || typeof selection !== 'object') return undefined
  const candidates = [selection.model, selection.selected?.model, selection.lastUsed?.model]
  for (const value of candidates) {
    if (typeof value === 'string' && value !== '') return value
  }
  return undefined
}

export function PeakTariffBadge({ t, useProjection, useSession }) {
  const [now, setNow] = React.useState(() => Date.now())
  const [open, setOpen] = React.useState(false)
  const [pinned, setPinned] = React.useState(false)
  const [detailOpen, setDetailOpen] = React.useState(false)
  const closeTimer = React.useRef(undefined)
  const current = useSettings()
  const state = useLive()
  const [sessionCost, setSessionCost] = React.useState(null)
  const sessionId = typeof useSession === 'function' ? useSession((snapshot) => snapshot?.sessionId) : undefined
  const dshVersion = typeof state.dshVersion === 'string' && state.dshVersion !== '' ? state.dshVersion : null
  const untested = dshVersion !== null && !TESTED_DSH.includes(dshVersion)
  const [blinkOn, setBlinkOn] = React.useState(true)
  const [compatUpdate, setCompatUpdate] = React.useState(null)
  const [compatBusy, setCompatBusy] = React.useState(false)

  React.useEffect(() => {
    const timer = setInterval(() => { setNow(Date.now()) }, TICK_INTERVAL)
    return () => { clearInterval(timer) }
  }, [])

  // On a DSH version this release was not checked against, the dot blinks.
  React.useEffect(() => {
    if (!untested) { setBlinkOn(true); return }
    const timer = setInterval(() => { setBlinkOn(value => !value) }, 700)
    return () => { clearInterval(timer) }
  }, [untested])

  // Then the card asks the Host for the latest plugin version and offers an
  // update right there.
  React.useEffect(() => {
    if (!untested || !open || compatUpdate !== null) return
    let cancelled = false
    setCompatBusy(true)
    fetch('/peak-tariff/update', { headers: { accept: 'application/json' } })
      .then((response) => response.json())
      .then((body) => { if (!cancelled) setCompatUpdate(body) })
      .catch((error) => { if (!cancelled) setCompatUpdate({ error: String(error) }) })
      .finally(() => { if (!cancelled) setCompatBusy(false) })
    return () => { cancelled = true }
  }, [untested, open, compatUpdate])

  const applyCompatUpdate = () => {
    setCompatBusy(true)
    fetch('/peak-tariff/update?apply=1', { headers: { accept: 'application/json' } })
      .then((response) => response.json())
      .then((body) => { setCompatUpdate(body) })
      .catch(() => { setCompatUpdate({ application: 'reloaded' }) })
      .finally(() => { setCompatBusy(false) })
  }

  // Exact chat cost from the session log, fetched as soon as the session is
  // known and refreshed every 30 s and on every card open. Until it arrives (or
  // when the log is unavailable) the card keeps the rough estimate.
  const costBucket = Math.floor(now / 30000)
  React.useEffect(() => {
    if (typeof sessionId !== 'string' || sessionId === '') return
    let cancelled = false
    fetch('/peak-tariff/session-cost?session=' + encodeURIComponent(sessionId), { headers: { accept: 'application/json' } })
      .then((response) => response.json())
      .then((body) => { if (!cancelled) setSessionCost(body) })
      .catch(() => { /* keep the estimate */ })
    return () => { cancelled = true }
  }, [open, sessionId, costBucket])

  // Hover opens; the short linger lets the pointer cross the gap into the card,
  // which cancels the pending close on its own mouseenter.
  const cancelClose = () => {
    if (closeTimer.current !== undefined) {
      clearTimeout(closeTimer.current)
      closeTimer.current = undefined
    }
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = setTimeout(() => {
      closeTimer.current = undefined
      if (!pinned) setOpen(false)
    }, HOVER_LINGER)
  }
  React.useEffect(() => () => { cancelClose() }, [])

  const projectionOf = typeof useProjection === 'function' ? useProjection : undefined
  const selection = projectionOf === undefined ? undefined : projectionOf('modelSelection')
  const selectedModel = readSelectedModel(selection)
  const autoProvider = modelProvider(selectedModel, current)
  const effective = autoProvider === undefined ? current : { ...current, provider: autoProvider }
  const resolved = resolveSchedule(effective, state, now)
  const windows = resolved.windows
  const warn = Math.max(0, Number(current.warnMinutes) || 0)
  const holidays = Array.isArray(state.holidays) ? state.holidays : []
  const phase = phaseOf(now, windows, warn, holidays)
  const changeAt = nextTransition(now, windows, warn, holidays)
  const left = leftText(Math.max(0, changeAt - now), t)
  const label = t(`state.${phase}`)
  const providerName = resolved.providerName ?? t(`provider.${effective.provider}`)

  let line
  if (phase === 'peak') {
    line = t('now.peak', { at: clock(changeAt), left })
  } else if (phase === 'soon') {
    line = t('now.soon', { at: clock(changeAt), left })
  } else {
    const peakAt = nextPeakStart(now, windows, holidays)
    const peakLeft = leftText(Math.max(0, peakAt - now), t)
    line = warn > 0
      ? t('now.off', { warnAt: clock(changeAt), warnLeft: left, peakAt: clock(peakAt), peakLeft })
      : t('now.offNoWarn', { peakAt: clock(peakAt), peakLeft })
  }

  const utc = utcWindows(windows)
  const local = localWindows(now, windows)
  const kind = resolved.kind

  // Session cost: the durable token totals priced at the current tariff.
  const totals = projectionOf === undefined ? undefined : projectionOf('tokenUsage')
  let costLine = null
  /** Short amount shown right after the countdown in the badge itself. */
  let badgeAmount = null
  if (totals !== undefined && totals !== null && resolved.prices !== null && resolved.prices !== undefined) {
    const models = Array.isArray(resolved.prices.models) ? resolved.prices.models : []
    const priced = models.find((model) => model.id === selectedModel) ?? models[0]
    if (priced !== undefined) {
      const set = phase === 'peak' ? priced.peak : priced.off
      const input = Number(totals.uncachedInputTokens) || 0
      const cacheRead = Number(totals.cacheReadTokens) || 0
      const cacheWrite = Number(totals.cacheWriteTokens) || 0
      const output = Number(totals.outputTokens) || 0
      if (input + cacheRead + cacheWrite + output > 0) {
        const usd = (input * set.input + cacheRead * set.cacheRead + cacheWrite * set.input + output * set.output) / 1e6
        const rate = current.currency === 'USD' ? 1 : state.rates?.[current.currency]
        const displayCurrency = rate === undefined ? 'USD' : current.currency
        badgeAmount = money(usd * (rate ?? 1), displayCurrency)
        costLine = t('cost.session', { amount: badgeAmount })
      }
    }
  }
  // Exact chat cost from the session log: every step at its own minute's tariff.
  let exactLine = null
  let exactLast = null
  if (sessionCost !== null && sessionCost.ok === true && typeof sessionCost.usd === 'number') {
    const exactRate = current.currency === 'USD' ? 1 : state.rates?.[current.currency]
    const exactCurrency = exactRate === undefined ? 'USD' : current.currency
    const fmt = (usd) => money(usd * (exactRate ?? 1), exactCurrency)
    exactLine = t('cost.exact', {
      amount: fmt(sessionCost.usd),
      peak: fmt(sessionCost.peakUsd ?? 0),
      off: fmt(sessionCost.offUsd ?? 0),
    })
    badgeAmount = fmt(sessionCost.usd)
    if (sessionCost.last !== null && sessionCost.last !== undefined && typeof sessionCost.last.usd === 'number') {
      exactLast = t('cost.last', { amount: fmt(sessionCost.last.usd) })
    }
  }
  let sourceLine
  if (kind === 'off') sourceLine = t('source.off')
  else if (kind === 'official') sourceLine = t('source.official', { at: clock(resolved.checkedAt) })
  else if (kind === 'checking') sourceLine = t('source.checking')
  else if (kind === 'preset') sourceLine = t('source.preset', { provider: providerName })
  else if (kind === 'custom') sourceLine = t('source.custom', { zone: t(`zone.${resolved.zone}`) })
  else if (kind === 'custom-invalid') sourceLine = t('custom.invalid')
  else if (kind === 'user') sourceLine = t('source.user', { provider: providerName })
  else if (kind === 'user-remote') sourceLine = t('source.userRemote', { provider: providerName, at: clock(resolved.checkedAt) })
  else if (kind === 'user-invalid') sourceLine = t('source.userInvalid', { provider: providerName })
  else if (kind === 'user-missing') sourceLine = t('source.userMissing')
  else sourceLine = t('source.builtin')

  const toggle = () => {
    cancelClose()
    setPinned(value => !value)
    setOpen(value => !value)
  }
  const close = () => {
    setPinned(false)
    setOpen(false)
  }
  // The dot already carries the state colour, so the trigger shows only the
  // countdown and the chat cost: "0:45 · $1.71".
  const compact = compactLeft(Math.max(0, changeAt - now), t)
  const text = current.labelCountdown
    ? (badgeAmount === null ? compact : `${compact} · ${badgeAmount}`)
    : (badgeAmount === null ? compact : badgeAmount)

  return h(
    React.Fragment,
    null,
    h(
    'div',
    {
      style: rootStyle,
      onMouseEnter: () => { cancelClose(); setOpen(true) },
      onMouseLeave: scheduleClose,
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      },
    },
    h(
      'button',
      {
        type: 'button',
        style: triggerStyle(open),
        'aria-label': t('aria', { provider: providerName, state: label, left }),
        'aria-expanded': open,
        onClick: toggle,
        onKeyDown: (event) => {
          if (event.key === 'Escape') close()
        },
      },
      h('span', { style: { ...dotStyle(phase, open), opacity: untested && !blinkOn ? 0.2 : 1 }, 'aria-hidden': 'true' }),
      h('span', null, text),
    ),
    open
      ? h(
        'div',
        {
          style: panelStyle,
          role: 'dialog',
          'aria-label': `${providerName}: ${t(`style.${phase}`)}`,
          onMouseEnter: () => { cancelClose(); setOpen(true) },
          onMouseLeave: scheduleClose,
        },
        h('div', { style: headingStyle }, `${providerName} · ${t(`style.${phase}`)}`),
        untested
          ? h('div', {
            style: {
              margin: '4px 0 8px', padding: '6px 8px', borderRadius: 'var(--dsw-radius-sm)',
              border: '1px solid color-mix(in srgb, currentColor 25%, transparent)',
              background: 'color-mix(in srgb, currentColor 8%, transparent)',
              color: 'var(--dsw-alias-label-primary)',
            },
          },
          h('div', null, t('compat.untested', { version: dshVersion })),
          compatUpdate === null
            ? h('div', { style: faint }, t('update.checking'))
            : (compatUpdate.error !== undefined && compatUpdate.error !== null
              ? h('div', { style: faint }, t('update.error', { error: String(compatUpdate.error) }))
              : compatUpdate.updateAvailable === true
                ? (compatUpdate.mode === null
                  ? h('div', { style: faint }, t('update.manual'))
                  : (compatUpdate.application !== undefined && compatUpdate.application !== null
                    ? h('div', { style: faint }, compatUpdate.application === 'applied' || compatUpdate.application === 'reloaded'
                      ? t('update.done')
                      : compatUpdate.application === 'restart-required'
                        ? t('update.restart')
                        : t('update.failed', { reason: compatUpdate.error ?? compatUpdate.application }))
                    : h('button', {
                      type: 'button', style: { ...controlStyle, cursor: 'pointer', marginTop: '4px' }, disabled: compatBusy,
                      onClick: applyCompatUpdate,
                    }, compatBusy ? t('update.updating') : t('update.action', { version: compatUpdate.latest }))))
                : h('div', { style: faint }, t('compat.noUpdate'))))
          : null,
        h('div', null, t('windows.utc', { windows: windowsText(utc) })),
        h('div', { style: faint }, t('windows.local', { windows: windowsText(local) })),
        h('div', { style: { marginTop: '4px', color: 'var(--dsw-alias-label-primary)' } }, line),
        h('div', { style: faint }, t('model.line', { model: selectedModel === undefined ? t('model.unknown') : selectedModel })),
        exactLine === null
          ? (costLine === null ? null : h('div', { style: faint }, costLine))
          : h('div', { style: faint }, exactLine),
        exactLast === null ? null : h('div', { style: faint }, exactLast),
        h(PriceBlock, {
          prices: resolved.prices,
          phase,
          currency: current.currency,
          rates: state.rates,
          ratesSource: state.ratesSource,
          t,
        }),
        h('div', { style: noteStyle }, sourceLine),
        h('div', { style: noteStyle }, t('note')),
        h('button', {
          type: 'button',
          style: { ...controlStyle, cursor: 'pointer', fontSize: '12px', padding: '1px 8px', marginTop: '6px' },
          title: t('hint'),
          onClick: (event) => { event.stopPropagation(); setDetailOpen(true) },
        }, '⚙ ' + t('card.settings')),
      )
      : null,
    ),
    detailOpen ? h(DetailDialog, { t, onClose: () => { setDetailOpen(false) } }) : null,
  )
}

/** One labelled control row inside the settings dialog. */
export function Field({ label, children }) {
  return h(
    'div',
    { style: { ...rowStyle, alignItems: 'flex-start' } },
    h('span', { style: { ...labelStyle, paddingTop: '2px' } }, label),
    h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' } }, children),
  )
}

/** The provider editor: list, add, edit and delete user providers. */
export function ProviderEditor({ t, current, state }) {
  const [editing, setEditing] = React.useState(null)
  const [notice, setNotice] = React.useState('')
  const [exportState, setExportState] = React.useState(null)
  const fileRef = React.useRef(null)
  const exportRef = React.useRef(null)

  const overrides = current.overrides !== null && typeof current.overrides === 'object' ? current.overrides : {}
  const overrideOf = (id) => (overrides[id] === undefined ? null : overrides[id])

  const presetWindows = (id) => windowsText(utcWindows(PRESETS[id] === undefined ? DEFAULT_WINDOWS : PRESETS[id].windows))
  const overrideWindows = (entry) => {
    if (entry === null || typeof entry.windows !== 'string' || entry.windows.trim() === '') return ''
    const typed = parseCustom(entry.windows)
    return typed.length === 0 ? entry.windows : windowsText(utcWindows(typed))
  }

  /** Editor draft for a new provider (id null) or an existing one. */
  const blank = () => ({ id: null, overrideId: null, name: '', windows: '', zone: 'utc', model: '', url: '', input: '', output: '', cacheRead: '' })

  const startAdd = () => { setEditing(blank()) }

  const startEditUser = (provider) => {
    setEditing({
      id: provider.id,
      overrideId: null,
      name: provider.name,
      windows: provider.windows,
      zone: provider.zone,
      model: provider.model ?? '',
      url: provider.url ?? '',
      input: provider.price === null ? '' : String(provider.price.input ?? ''),
      output: provider.price === null ? '' : String(provider.price.output ?? ''),
      cacheRead: provider.price === null || provider.price.cacheRead === undefined ? '' : String(provider.price.cacheRead),
    })
  }

  const startEditOverride = (id, name) => {
    const entry = overrideOf(id)
    setEditing({
      id: null,
      overrideId: id,
      name,
      windows: entry !== null && entry.windows !== '' ? entry.windows : presetWindows(id),
      zone: entry === null ? 'utc' : entry.zone,
      model: entry === null ? '' : entry.model,
      url: entry === null ? '' : entry.url,
      input: entry === null || entry.price === null ? '' : String(entry.price.input ?? ''),
      output: entry === null || entry.price === null ? '' : String(entry.price.output ?? ''),
      cacheRead: entry === null || entry.price === null || entry.price.cacheRead === undefined ? '' : String(entry.price.cacheRead),
    })
  }

  const save = () => {
    const draft = editing
    if (draft === null) return
    const price = draft.input.trim() === '' || draft.output.trim() === ''
      ? null
      : {
        input: Number(draft.input),
        output: Number(draft.output),
        cacheRead: draft.cacheRead.trim() === '' ? undefined : Number(draft.cacheRead),
      }
    const entry = { windows: draft.windows, zone: draft.zone, model: draft.model.trim(), url: draft.url.trim(), price }
    if (draft.overrideId !== null) {
      setProviderOverride(draft.overrideId, entry)
      setEditing(null)
      return
    }
    const name = draft.name.trim() === '' ? t('provider.untitled') : draft.name.trim()
    if (draft.id === null) {
      const id = newProviderId()
      const provider = addUserProvider({ id, name, ...entry })
      setSettings({ provider })
    } else {
      updateUserProvider(draft.id, { name, ...entry })
    }
    setEditing(null)
  }

  const remove = (id) => {
    removeUserProvider(id)
    if (editing !== null && editing.id === id) setEditing(null)
  }

  const onImport = (event) => {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (!file) return
    file.text().then((text) => {
      const parsed = parseProvidersPayload(text)
      if (parsed.error !== undefined) { setNotice(t('provider.importFailed')); return }
      const count = importProviders(parsed.providers, parsed.overrides)
      setNotice(t('provider.imported', { n: count }))
    }).catch(() => { setNotice(t('provider.importFailed')) })
  }

  const payload = () => providersPayload(current.customProviders, overrides)

  const openExport = (name, data) => {
    const json = JSON.stringify(data, null, 2)
    setExportState({ name, json })
    copyText(json, null, () => { setNotice(t('provider.copied')) })
  }

  if (editing !== null) {
    const set = (patch) => { setEditing({ ...editing, ...patch }) }
    const isOverride = editing.overrideId !== null
    return h(
      'div',
      { style: { display: 'grid', gap: '6px', padding: '6px 0' } },
      h('div', { style: { ...labelStyle, fontWeight: 500 } },
        isOverride ? t('provider.editBuiltin', { name: editing.name }) : editing.id === null ? t('provider.addTitle') : t('provider.editTitle')),
      isOverride
        ? h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.editBuiltinHint'))
        : h(Field, { label: t('provider.name') },
          h('input', {
            type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.name,
            placeholder: 'Acme', onChange: (event) => set({ name: event.target.value }),
          })),
      h(Field, { label: t('custom.label') },
        h('input', {
          type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.windows,
          placeholder: '09:00-12:00, 14:00-18:00', onChange: (event) => set({ windows: event.target.value }),
        })),
      h('div', { style: { ...faint, fontSize: '12px', margin: '-2px 0 2px' } }, t('provider.editHint')),
      h(Field, { label: t('custom.zone') },
        h('select', {
          style: controlStyle, value: editing.zone,
          onChange: (event) => set({ zone: event.target.value }),
        },
        h('option', { value: 'utc' }, t('zone.utc')),
        h('option', { value: 'local' }, t('zone.local')))),
      h(Field, { label: t('provider.model') },
        h('input', {
          type: 'text', style: { ...controlStyle, width: '190px' }, value: editing.model,
          placeholder: 'deepseek-flash', onChange: (event) => set({ model: event.target.value }),
        })),
      h(Field, { label: t('provider.url') },
        h('input', {
          type: 'url', style: { ...controlStyle, width: '260px' }, value: editing.url,
          placeholder: 'https://example.com/pricing', onChange: (event) => set({ url: event.target.value }),
        })),
      h(Field, { label: t('provider.prices') },
        h('input', {
          type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.input,
          placeholder: 'in', onChange: (event) => set({ input: event.target.value }),
        }),
        h('input', {
          type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.cacheRead,
          placeholder: 'cache', onChange: (event) => set({ cacheRead: event.target.value }),
        }),
        h('input', {
          type: 'number', step: '0.001', min: '0', style: { ...controlStyle, width: '74px' }, value: editing.output,
          placeholder: 'out', onChange: (event) => set({ output: event.target.value }),
        })),
      h('div', { style: { display: 'flex', gap: '8px', justifyContent: 'flex-end' } },
        h('button', { type: 'button', style: controlStyle, onClick: () => setEditing(null) }, t('action.cancel')),
        h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: save }, t('action.save'))),
    )
  }

  const cell = {
    padding: '3px 8px', borderBottom: '0.5px solid var(--dsw-alias-border-l1)',
    textAlign: 'left', verticalAlign: 'middle', whiteSpace: 'nowrap',
  }
  const headCell = { ...cell, color: 'var(--dsw-alias-label-tertiary)', fontWeight: 500 }
  const iconButton = { ...controlStyle, cursor: 'pointer', padding: '1px 6px', marginRight: '2px' }
  const ellipsis = { maxWidth: '170px', overflow: 'hidden', textOverflow: 'ellipsis' }

  const builtinRows = [
    ...PROVIDERS.filter((id) => id !== 'custom').map((id) => {
      const entry = overrideOf(id)
      const effective = overrideWindows(entry)
      return {
        key: id,
        name: t(`provider.${id}`),
        windows: effective === '' ? presetWindows(id) : effective,
        zone: entry === null ? 'UTC' : t(`zone.${entry.zone}`),
        model: entry === null || entry.model === '' ? (id === 'deepseek' ? 'deepseek-flash / deepseek-v4-pro' : '—') : entry.model,
        price: entry !== null && entry.price !== null
          ? `${entry.price.input} / ${entry.price.output}`
          : id === 'deepseek' ? t('provider.livePrices') : '—',
        url: entry === null || entry.url === '' ? '—' : entry.url,
        provider: id,
        overrideId: id,
        overridden: entry !== null,
        userId: null,
        details: [entry === null ? 'UTC' : t(`zone.${entry.zone}`), id === 'deepseek' ? 'deepseek-flash / deepseek-v4-pro' : '', entry === null ? '' : entry.url].filter((part) => part !== '').join(' · '),
      }
    }),
    {
      key: 'custom',
      name: t('provider.custom'),
      windows: current.customWindows === '' ? '—' : current.customWindows,
      zone: t(`zone.${current.customZone}`),
      model: '—',
      price: '—',
      url: '—',
      provider: 'custom',
      overrideId: null,
      overridden: false,
      userId: null,
    },
  ]

  const userRows = current.customProviders.map((provider) => ({
    key: provider.id,
    userId: provider.id,
    name: provider.name,
    windows: provider.windows === '' ? '—' : provider.windows,
    zone: t(`zone.${provider.zone}`),
    model: provider.model === '' ? '—' : provider.model,
    price: provider.price === null ? '—' : `${provider.price.input} / ${provider.price.output}`,
    url: provider.url === undefined || provider.url === '' ? '—' : provider.url,
    provider: `user:${provider.id}`,
    overrideId: null,
    overridden: false,
    editable: true,
    details: [t(`zone.${provider.zone}`), provider.model, provider.url].filter((part) => part !== '' && part !== undefined).join(' · '),
  }))

  const cloneProvider = (row) => {
    const source = row.userId === null
      ? { name: row.name, windows: row.windows === '—' ? '' : row.windows, zone: 'utc', model: '', url: '', price: null }
      : current.customProviders.find((item) => item.id === row.userId)
    if (source === undefined) return
    const id = newProviderId()
    addUserProvider({
      id,
      name: `${source.name} 2`,
      windows: source.windows ?? '',
      zone: source.zone ?? 'utc',
      model: source.model ?? '',
      url: source.url ?? '',
      price: source.price ?? null,
    })
    setNotice(t('provider.cloned', { name: source.name }))
  }

  const renderTable = (rows) => h('div', { style: { overflowX: 'auto', maxWidth: '100%' } },
    h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: '12px' } },
      h('thead', null, h('tr', null,
        h('th', { style: headCell }, t('provider.table.name')),
        h('th', { style: headCell }, t('provider.table.windows')),
        h('th', { style: headCell }, ''),
      )),
      h('tbody', null, ...rows.map((row) => {
        const active = current.provider === row.provider
        const index = row.userId === null ? -1 : current.customProviders.findIndex((item) => item.id === row.userId)
        return h('tr', { key: row.key },
          h('td', { style: { ...cell, color: 'var(--dsw-alias-label-primary)', maxWidth: '170px', overflow: 'hidden', textOverflow: 'ellipsis' }, title: row.details }, row.name),
          h('td', { style: cell, fontVariantNumeric: 'tabular-nums' }, row.windows),
          h('td', { style: { ...cell, whiteSpace: 'nowrap' } },
            h('button', {
              type: 'button',
              style: { ...iconButton, cursor: active ? 'default' : 'pointer', opacity: active ? 0.5 : 1 },
              title: t('provider.use'), 'aria-label': t('provider.use'),
              disabled: active,
              onClick: () => { setSettings({ provider: row.provider }) },
            }, '▶'),
            h('button', {
              type: 'button', style: iconButton, title: t('provider.clone'), 'aria-label': t('provider.clone'),
              onClick: () => { cloneProvider(row) },
            }, '⧉'),
            row.editable === true ? h('button', {
              type: 'button', style: iconButton, title: t('provider.moveUp'), 'aria-label': t('provider.moveUp'),
              disabled: index <= 0, onClick: () => { moveUserProvider(row.userId, -1) },
            }, '↑') : null,
            row.editable === true ? h('button', {
              type: 'button', style: iconButton, title: t('provider.moveDown'), 'aria-label': t('provider.moveDown'),
              disabled: index < 0 || index === current.customProviders.length - 1,
              onClick: () => { moveUserProvider(row.userId, 1) },
            }, '↓') : null,
            row.editable === true ? h('button', {
              type: 'button', style: iconButton, title: t('action.edit'), 'aria-label': t('action.edit'),
              onClick: () => startEditUser(current.customProviders.find((item) => item.id === row.userId)),
            }, '✎') : null,
            row.overrideId !== null ? h('button', {
              type: 'button', style: iconButton, title: t('provider.edit'), 'aria-label': t('provider.edit'),
              onClick: () => startEditOverride(row.overrideId, row.name),
            }, '✎') : null,
            row.overridden === true ? h('button', {
              type: 'button', style: iconButton, title: t('provider.reset'), 'aria-label': t('provider.reset'),
              onClick: () => { setProviderOverride(row.overrideId, null) },
            }, '↺') : null,
            row.editable === true ? h('button', {
              type: 'button', style: iconButton, title: t('action.delete'), 'aria-label': t('action.delete'),
              onClick: () => remove(row.userId),
            }, '✕') : null,
            row.editable === true ? h('button', {
              type: 'button', style: iconButton, title: t('provider.exportOne'), 'aria-label': t('provider.exportOne'),
              onClick: () => openExport(`peak-tariff-${row.name}.json`, providersPayload([current.customProviders.find((item) => item.id === row.userId)], {})),
            }, '⤓') : null,
          ),
        )
      })),
    ))

  return h(
    'div',
    { style: { display: 'grid', gap: '8px', padding: '2px 0' } },
    h('div', { style: { ...faint, fontSize: '12px' } }, t('providers.desc')),
    h('div', { style: { fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('provider.builtinSection')),
    renderTable(builtinRows),
    h('div', { style: { fontWeight: 500, color: 'var(--dsw-alias-label-primary)', marginTop: '4px' } }, t('provider.mineSection')),
    current.customProviders.length === 0
      ? h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.empty'))
      : renderTable(userRows),
    h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' } },
      h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: startAdd }, t('provider.add')),
      h('button', {
        type: 'button', style: { ...controlStyle, cursor: 'pointer' },
        onClick: () => { openExport('peak-tariff-providers.json', payload()) },
      }, t('provider.exportAll')),
      h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { if (fileRef.current !== null) fileRef.current.click() } }, t('provider.import')),
      h('input', {
        ref: fileRef, type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onChange: onImport,
      }),
    ),
    notice === '' ? null : h('div', { style: { ...faint, fontSize: '12px' } }, notice),
    exportState === null ? null : h('div', { style: { display: 'grid', gap: '4px', padding: '6px 0' } },
      h('div', { style: { ...faint, fontSize: '12px' } }, t('provider.exportHint')),
      h('textarea', {
        ref: exportRef, readOnly: true, value: exportState.json, 'aria-label': t('provider.exportTitle'),
        style: {
          width: '100%', height: '150px', boxSizing: 'border-box',
          fontFamily: 'monospace', fontSize: '12px', color: 'var(--dsw-alias-label-primary)',
          background: 'var(--dsw-alias-bg-layer-1)', border: '0.5px solid var(--dsw-alias-border-l2)',
          borderRadius: 'var(--dsw-radius-sm)', padding: '6px',
        },
      }),
      h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
        h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { copyText(exportState.json, exportRef, () => { setNotice(t('provider.copied')) }) } }, t('provider.copy')),
        h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { downloadJson(exportState.name, JSON.parse(exportState.json)) } }, t('provider.download')),
        h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => { setExportState(null) } }, t('action.close')),
      )),
    state.rates === null ? h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.waiting')) : null,
  )
}

/** Download JSON text as a file without touching the document body. */
export function downloadJson(name, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => { URL.revokeObjectURL(url) }, 1000)
}

/** Copy text through the clipboard API, falling back to selecting the field. */
export function copyText(text, fieldRef, done) {
  const fallback = () => {
    const field = fieldRef === undefined || fieldRef === null ? null : fieldRef.current
    if (field !== null) {
      field.focus()
      field.select()
      try { document.execCommand('copy') } catch { /* nothing else to try */ }
    }
    done()
  }
  if (navigator.clipboard === undefined) { fallback(); return }
  navigator.clipboard.writeText(text).then(done).catch(fallback)
}

/** Export payload for one provider or the whole list; ids stay per-browser. */
export function providersPayload(providers, overrides) {
  const payload = {
    version: 1,
    providers: (providers ?? []).map((provider) => ({
      name: provider.name,
      windows: provider.windows,
      zone: provider.zone,
      model: provider.model,
      url: provider.url,
      price: provider.price,
    })),
  }
  if (overrides !== undefined && overrides !== null && Object.keys(overrides).length > 0) {
    payload.overrides = overrides
  }
  return payload
}

/** The currencies the quick select offers: the user's picks, plus the active one. */
export function quickCurrencies(current) {
  const list = Array.isArray(current.currencies) && current.currencies.length > 0 ? [...current.currencies] : [...CURRENCIES]
  if (!list.includes(current.currency)) list.push(current.currency)
  return list
}

/** Modal shell: backdrop, Escape, focus-free dialog surface. */
export function Modal({ t, title, onClose, children, width = 'min(560px, 100%)' }) {
  return h(
    'div',
    {
      role: 'presentation',
      onClick: (event) => { if (event.target === event.currentTarget) onClose() },
      onKeyDown: (event) => { if (event.key === 'Escape') onClose() },
      style: {
        position: 'fixed', inset: 0, zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px', background: 'var(--dsw-alias-bg-mask-2)',
      },
    },
    h(
      'div',
      {
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        style: {
          width, maxHeight: 'min(560px, calc(100vh - 48px))', overflowY: 'auto',
          padding: '16px', borderRadius: 'var(--dsw-radius-lg)', background: 'var(--dsw-alias-bg-layer-1)',
          boxShadow: 'var(--dsw-elevation-prominent)', color: 'var(--dsw-alias-label-secondary)',
          fontSize: '13px', lineHeight: '20px',
        },
      },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' } },
        h('div', { style: { ...labelStyle, fontWeight: 500, fontSize: '14px' } }, title),
        h('button', { type: 'button', style: controlStyle, onClick: onClose, 'aria-label': t('action.close') }, '×')),
      children,
    ),
  )
}

/** Human name of a currency code, empty when the platform has none. */
export function currencyName(code) {
  try {
    const names = new Intl.DisplayNames([localeTag() ?? 'en'], { type: 'currency' })
    const name = names.of(code)
    return name === undefined || name === code ? '' : name
  } catch {
    return ''
  }
}

/** Table of every quoted currency with checkboxes for the quick select. */
export function CurrencyPicker({ t, onClose }) {
  const current = useSettings()
  const state = useLive()
  const [filter, setFilter] = React.useState('')
  const all = currencyList(state)
  const query = filter.trim().toUpperCase()
  const shown = query === '' ? all : all.filter((code) => code.includes(query))
  const selected = new Set(current.currencies)

  const toggle = (code) => {
    const next = new Set(selected)
    if (next.has(code)) {
      if (next.size === 1) return // keep at least one
      next.delete(code)
    } else {
      next.add(code)
    }
    const list = [...next]
    setSettings({ currencies: list, currency: next.has(current.currency) ? current.currency : list[0] })
  }

  /** Check the code if needed and make it the active one. */
  const choose = (code) => {
    const currencies = selected.has(code) ? current.currencies : [...current.currencies, code]
    setSettings({ currencies, currency: code })
  }

  return h(Modal, { t, title: t('currency.pick'), onClose, width: 'min(460px, 100%)' },
    h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.desc')),
    h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.selected', { n: selected.size })),
    h('input', {
      type: 'text', style: { ...controlStyle, width: '100%', boxSizing: 'border-box', margin: '6px 0' },
      value: filter, placeholder: t('currency.filter'), 'aria-label': t('currency.filter'),
      onChange: (event) => setFilter(event.target.value),
    }),
    h('div', {
      style: {
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))', gap: '2px 10px',
        maxHeight: '280px', overflowY: 'auto', paddingRight: '4px',
      },
    },
    ...shown.map((code) => {
      const active = current.currency === code
      const name = currencyName(code)
      return h('div', { key: code, style: { display: 'flex', alignItems: 'center', gap: '6px', padding: '1px 0' } },
        h('input', {
          type: 'checkbox', checked: selected.has(code), onChange: () => toggle(code), 'aria-label': code,
        }),
        h('span', {
          role: 'button', tabIndex: 0,
          title: t('currency.activate'),
          onClick: () => choose(code),
          onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(code) } },
          style: {
            cursor: 'pointer', display: 'inline-flex', alignItems: 'baseline', gap: '4px',
            minWidth: 0, color: active ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
            fontWeight: active ? 600 : 400,
          },
        },
        active ? '●' : '',
        code,
        name === '' ? null : h('span', { style: { ...faint, fontSize: '11px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, name)))
    })),
    shown.length === 0 ? h('div', { style: { ...faint, fontSize: '12px' } }, t('currency.empty')) : null,
    h('div', { style: { display: 'flex', justifyContent: 'flex-end', marginTop: '10px' } },
      h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: onClose }, t('currency.done'))),
  )
}

/** The detailed dialog opened from the settings row. */
export function DetailDialog({ t, onClose }) {
  const current = useSettings()
  const state = useLive()
  const [updateState, setUpdateState] = React.useState(null)
  const [updateBusy, setUpdateBusy] = React.useState(false)

  const checkUpdate = () => {
    setUpdateBusy(true)
    fetch('/peak-tariff/update', { headers: { accept: 'application/json' } })
      .then((response) => response.json())
      .then((body) => { setUpdateState(body) })
      .catch((error) => { setUpdateState({ error: String(error) }) })
      .finally(() => { setUpdateBusy(false) })
  }
  const applyUpdate = () => {
    setUpdateBusy(true)
    fetch('/peak-tariff/update?apply=1', { headers: { accept: 'application/json' } })
      .then((response) => response.json())
      .then((body) => { setUpdateState(body) })
      .catch(() => { setUpdateState({ application: 'reloaded' }) })
      .finally(() => { setUpdateBusy(false) })
  }

  const resolved = resolveSchedule(current, state, Date.now())
  const dialogHolidays = Array.isArray(state.holidays) ? state.holidays : []
  const phase = phaseOf(Date.now(), resolved.windows, Math.max(0, Number(current.warnMinutes) || 0), dialogHolidays)

  const refresh = (kind) => { void refreshLive(kind, targetUrl === null ? undefined : targetUrl) }
  const activeUser = typeof current.provider === 'string' && current.provider.startsWith('user:')
    ? findUserProvider(current, current.provider.slice('user:'.length))
    : undefined
  const targetUrl = activeUser !== undefined && typeof activeUser.url === 'string' && activeUser.url !== '' ? activeUser.url : null

  return h(
    'div',
    {
      role: 'presentation',
      onClick: (event) => { if (event.target === event.currentTarget) onClose() },
      onKeyDown: (event) => { if (event.key === 'Escape') onClose() },
      style: {
        position: 'fixed', inset: 0, zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px', background: 'var(--dsw-alias-bg-mask-2)',
      },
    },
    h(
      'div',
      {
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': t('detail.title'),
        style: {
          width: 'min(560px, 100%)', maxHeight: 'min(560px, calc(100vh - 48px))', overflowY: 'auto',
          padding: '16px', borderRadius: 'var(--dsw-radius-lg)', background: 'var(--dsw-alias-bg-layer-1)',
          boxShadow: 'var(--dsw-elevation-prominent)', color: 'var(--dsw-alias-label-secondary)',
          fontSize: '13px', lineHeight: '20px',
        },
      },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' } },
        h('div', { style: { ...labelStyle, fontWeight: 500, fontSize: '14px' } }, t('detail.title') + ' · v' + VERSION),
        h('button', { type: 'button', style: controlStyle, onClick: onClose, 'aria-label': t('action.close') }, '×')),
      h('div', { style: { ...faint, fontSize: '12px' } }, t('settings.preview', {
        state: t(`state.${phase}`),
        left: leftText(Math.max(0, nextTransition(Date.now(), resolved.windows, Math.max(0, Number(current.warnMinutes) || 0), dialogHolidays) - Date.now()), t),
      })),
      h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('provider.section')),
      h(ProviderEditor, { t, current, state }),
      h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('refresh.section')),
      h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, t('refresh.desc')),
      h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, targetUrl === null
        ? t('refresh.targetDeepSeek')
        : t('refresh.target', { url: targetUrl })),
      h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
        h('button', { type: 'button', style: controlStyle, title: t('refresh.scheduleHint'), onClick: () => refresh('schedule') }, t('refresh.schedule')),
        h('button', { type: 'button', style: controlStyle, title: t('refresh.pricesHint'), onClick: () => refresh('prices') }, t('refresh.prices')),
        h('button', { type: 'button', style: controlStyle, title: t('refresh.ratesHint'), onClick: () => refresh('rates') }, t('refresh.rates')),
        h('button', { type: 'button', style: controlStyle, title: t('refresh.allHint'), onClick: () => refresh('all') }, t('refresh.all'))),
      h('div', { style: { ...faint, fontSize: '12px', marginTop: '4px' } },
        state.refreshing === null ? t('refresh.idle') : t('refresh.busy', { kind: t(`refresh.${state.refreshing}`) })),
      h('div', { style: { ...faint, fontSize: '12px' } }, t('source.official', { at: state.windowsCheckedAt > 0 ? clock(state.windowsCheckedAt) : '—' })),
      h('div', { style: { ...faint, fontSize: '12px' } }, state.prices === null
        ? t('prices.unavailable')
        : t('prices.checked', { at: Number(state.prices.checkedAt) > 0 ? clock(state.prices.checkedAt) : '—' })),
      h('div', { style: { ...faint, fontSize: '12px' } }, state.rates === null
        ? t('prices.noRates')
        : t('prices.ratesChecked', { source: state.ratesSource ?? '—', at: state.ratesCheckedAt > 0 ? clock(state.ratesCheckedAt) : '—' })),
      h('div', { style: { ...faint, fontSize: '12px' } }, state.holidaysSource === 'official'
        ? t('holidays.line', { n: state.holidays.length, at: state.holidaysCheckedAt > 0 ? clock(state.holidaysCheckedAt) : '—' })
        : t('holidays.builtin', { n: state.holidays.length })),
      h('div', { style: { margin: '10px 0 6px', fontWeight: 500, color: 'var(--dsw-alias-label-primary)' } }, t('update.section')),
      h('div', { style: { ...faint, fontSize: '12px' } }, t('update.current', { version: VERSION })),
      updateState === null
        ? h('button', {
          type: 'button', style: { ...controlStyle, cursor: 'pointer' }, disabled: updateBusy,
          onClick: checkUpdate,
        }, updateBusy ? t('update.checking') : t('update.check'))
        : h('div', { style: { display: 'grid', gap: '4px' } },
          updateState.error !== undefined && updateState.error !== null
            ? h('div', { style: { ...faint, fontSize: '12px' } }, t('update.error', { error: String(updateState.error) }))
            : h('div', { style: { ...faint, fontSize: '12px' } }, updateState.updateAvailable === true
              ? t('update.available', { version: updateState.latest })
              : t('update.none')),
          updateState.updateAvailable === true && (updateState.error === undefined || updateState.error === null)
            ? updateState.mode === null
              ? h('div', { style: { ...faint, fontSize: '12px' } }, t('update.manual'))
              : (updateState.application !== undefined && updateState.application !== null
                ? h('div', { style: { ...faint, fontSize: '12px' } }, updateState.application === 'applied' || updateState.application === 'reloaded'
                  ? t('update.done')
                  : updateState.application === 'restart-required'
                    ? t('update.restart')
                    : t('update.failed', { reason: updateState.error ?? updateState.application }))
                : h('button', {
                  type: 'button', style: { ...controlStyle, cursor: 'pointer' }, disabled: updateBusy,
                  onClick: applyUpdate,
                }, updateBusy ? t('update.updating') : t('update.action', { version: updateState.latest })))
            : null,
        ),
    ),
  )
}

export function SettingsRow({ t }) {
  const [now, setNow] = React.useState(() => Date.now())
  const [detailOpen, setDetailOpen] = React.useState(false)
  const [pickerOpen, setPickerOpen] = React.useState(false)
  const current = useSettings()
  const state = useLive()

  React.useEffect(() => {
    const timer = setInterval(() => { setNow(Date.now()) }, 30 * 1000)
    return () => { clearInterval(timer) }
  }, [])

  const warn = Math.max(0, Number(current.warnMinutes) || 0)
  const resolved = resolveSchedule(current, state, now)
  const rowHolidays = Array.isArray(state.holidays) ? state.holidays : []
  const phase = phaseOf(now, resolved.windows, warn, rowHolidays)
  const changeAt = nextTransition(now, resolved.windows, warn, rowHolidays)
  const preview = t('settings.preview', {
    state: t(`state.${phase}`),
    left: leftText(Math.max(0, changeAt - now), t),
  })

  const kind = resolved.kind
  let status
  if (kind === 'official') status = t('settings.statusChecked', { at: clock(resolved.checkedAt) })
  else if (kind === 'checking') status = t('settings.statusChecking')
  else if (kind === 'off') status = t('settings.statusOff')
  else if (kind === 'preset') status = t('settings.statusPreset')
  else if (kind === 'custom') status = t('settings.statusCustom')
  else if (kind === 'user') status = t('settings.statusUser')
  else if (kind === 'user-remote') status = t('settings.statusRemote', { at: clock(resolved.checkedAt) })
  else if (kind === 'custom-invalid' || kind === 'user-invalid') status = t('custom.invalid')
  else if (kind === 'user-missing') status = t('source.userMissing')
  else status = t('settings.statusFailed')

  const userProviders = current.customProviders
  const providerOptions = [
    ...PROVIDERS.map((id) => ({ value: id, label: t(`provider.${id}`) })),
    ...userProviders.map((provider) => ({ value: `user:${provider.id}`, label: provider.name })),
  ]

  return h(
    'div',
    {
      // The host separates its settings rows with this hairline; without it the
      // next host row reads as part of the plugin block.
      style: { padding: '10px 0', borderBottom: '0.5px solid var(--dsw-alias-border-l2)' },
      role: 'group',
      'aria-label': t('settings.title'),
    },
    h('div', { style: { display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' } },
      h('span', { style: { ...labelStyle, fontWeight: 500 } }, t('settings.title'))),
    h('div', { style: { ...faint, fontSize: '12px', marginBottom: '4px' } }, preview),
    h(Field, { label: t('provider.label') },
      h('select', {
        style: controlStyle, value: current.provider, 'aria-label': t('provider.label'),
        onChange: (event) => { setSettings({ provider: event.target.value }) },
      }, ...providerOptions.map((option) => h('option', { key: option.value, value: option.value }, option.label)))),
    current.provider === 'custom'
      ? h(Field, { label: t('custom.label') },
        h('input', {
          type: 'text', style: { ...controlStyle, width: '190px' }, value: current.customWindows,
          placeholder: '09:00-12:00, 14:00-18:00',
          onChange: (event) => { setSettings({ customWindows: event.target.value }) },
        }),
        h('select', {
          style: controlStyle, value: current.customZone, 'aria-label': t('custom.zone'),
          onChange: (event) => { setSettings({ customZone: event.target.value }) },
        },
        h('option', { value: 'utc' }, t('zone.utc')),
        h('option', { value: 'local' }, t('zone.local'))))
      : null,
    h(Field, { label: t('settings.warn') },
      h('select', {
        style: controlStyle, value: String(current.warnMinutes),
        'aria-label': `${t('settings.warn')}, ${t('settings.warnUnit')}`,
        onChange: (event) => { setSettings({ warnMinutes: Number(event.target.value) }) },
      }, ...LEAD_TIMES.map((value) => h('option', { key: value, value: String(value) }, value === 0 ? t('settings.warnOff') : String(value)))),
      h('span', { style: faint }, current.warnMinutes === 0 ? '' : t('settings.warnUnit'))),
    h(Field, { label: t('settings.countdown') },
      h('input', {
        type: 'checkbox', checked: current.labelCountdown === true, 'aria-label': t('settings.countdown'),
        onChange: (event) => { setSettings({ labelCountdown: event.target.checked }) },
      })),
    h(Field, { label: t('settings.currency') },
      h('select', {
        style: controlStyle, value: current.currency, 'aria-label': t('settings.currency'),
        onChange: (event) => { setSettings({ currency: event.target.value }) },
      }, ...quickCurrencies(current).map((code) => h('option', { key: code, value: code }, code))),
      h('button', {
        type: 'button', style: { ...controlStyle, cursor: 'pointer' },
        'aria-label': t('currency.pick'), title: t('currency.pick'), onClick: () => setPickerOpen(true),
      }, t('currency.choose'))),
    current.provider === 'deepseek'
      ? h(Field, { label: t('settings.official') },
        h('input', {
          type: 'checkbox', checked: current.checkOfficial === true, 'aria-label': t('settings.official'),
          onChange: (event) => { setSettings({ checkOfficial: event.target.checked }) },
        }))
      : null,
    h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } },
      h('div', { style: { ...faint, fontSize: '12px' } }, status),
      h('button', { type: 'button', style: { ...controlStyle, cursor: 'pointer' }, onClick: () => setDetailOpen(true) }, t('settings.more'))),
    detailOpen ? h(DetailDialog, { t, onClose: () => setDetailOpen(false) }) : null,
    pickerOpen ? h(CurrencyPicker, { t, onClose: () => setPickerOpen(false) }) : null,
  )
}

/** Hides a broken contribution instead of breaking the composer around it. */
class PeakTariffBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.warn('[dsh-peak-tariff] contribution failed:', error) }
  render() { return this.state.failed ? null : this.props.children }
}

/** Slot entry for the composer badge: render errors leave the composer intact. */
export function PeakTariffBadgeSlot(props) {
  return h(PeakTariffBoundary, null, h(PeakTariffBadge, props))
}

/** Slot entry for the settings row: render errors leave the settings page intact. */
export function PeakTariffSettingsSlot(props) {
  return h(PeakTariffBoundary, null, h(SettingsRow, props))
}