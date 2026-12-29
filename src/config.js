/** Runtime constants shared by every module. */

export const NS = 'peakTariff'
/** Shown in the dialog header so a stale window is obvious; the build checks it. */
export const VERSION = '1.10.5'
/**
 * DSH versions this plugin release was actually checked against. On any other
 * version the plugin still loads (no engines.dsh gate), but the badge dot
 * blinks and the card offers an update.
 */
export const TESTED_DSH = ['0.3.0-rc.3', '0.3.0-rc.4', '0.4.0-rc.1']
export const SETTINGS_KEY = 'dsh-peak-tariff/settings'
export const LEGACY_SETTINGS_KEY = 'dsh-offpeak-badge/settings'
export const STATE_URL = '/peak-tariff/state'
export const POLL_INTERVAL = 5 * 60 * 1000
export const TICK_INTERVAL = 10 * 1000
export const HOVER_LINGER = 150
export const MINUTE = 60_000
export const DAY = 86_400_000
