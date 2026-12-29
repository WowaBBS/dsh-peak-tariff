/** Registration: the locale dictionaries, the Host poll, and the two slot contributions. */
export const inject = ['slots', 'locale']

/** Keep one failed registration from taking the whole plugin (or the shell) down. */
function report(label, error) {
  console.warn('[dsh-peak-tariff] ' + label + ': ' + (error instanceof Error ? error.message : String(error)))
}

export function apply(ctx) {
  // Effects own every registration: a recomposition disposes them before the
  // next apply, and the locale service refuses a duplicate locale.
  try {
    ctx.effect(() => ctx.locale.register(NS, { en, zh, ru, ja }), 'peak-tariff: locales')
  } catch (error) { report('locales', error) }
  try {
    ctx.effect(() => {
      const timer = setInterval(() => { void refreshLive() }, POLL_INTERVAL)
      void refreshLive()
      return () => { clearInterval(timer) }
    }, 'peak-tariff: poll')
  } catch (error) { report('poll', error) }
  try {
    ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
      name: 'conversation.composer.dock',
      id: 'peak-tariff',
      order: 20,
      locale: NS,
    }, PeakTariffBadgeSlot))
  } catch (error) { report('badge slot', error) }
  try {
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
      name: 'settings.general.item',
      id: 'peak-tariff',
      order: 60,
      locale: NS,
    }, PeakTariffSettingsSlot))
  } catch (error) { report('settings slot', error) }
}
