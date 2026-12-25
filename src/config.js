/** Runtime constants shared by every module. */

export const NS = 'peakTariff'
/** Shown in the dialog header so a stale window is obvious; the build checks it. */
export const VERSION = '1.10.2'
export const SETTINGS_KEY = 'dsh-peak-tariff/settings'
export const LEGACY_SETTINGS_KEY = 'dsh-offpeak-badge/settings'
export const STATE_URL = '/peak-tariff/state'
export const POLL_INTERVAL = 5 * 60 * 1000
export const TICK_INTERVAL = 10 * 1000
export const HOVER_LINGER = 150
export const MINUTE = 60_000
export const DAY = 86_400_000
