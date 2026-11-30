/** Registration: the locale dictionaries, the Host poll, and the two slot contributions. */
export const inject = ['slots', 'locale']

export function apply(ctx) {
  // Effects own every registration: a recomposition disposes them before the
  // next apply, and the locale service refuses a duplicate locale.
  ctx.effect(() => ctx.locale.register(NS, { en, zh, ru, ja }), 'peak-tariff: locales')
  ctx.effect(() => {
    const timer = setInterval(() => { void refreshLive() }, POLL_INTERVAL)
    void refreshLive()
    return () => { clearInterval(timer) }
  }, 'peak-tariff: poll')
  ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
    name: 'conversation.composer.dock',
    id: 'peak-tariff',
    order: 20,
    locale: NS,
  }, PeakTariffBadge))
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'peak-tariff',
    order: 60,
    locale: NS,
  }, SettingsRow))
}
