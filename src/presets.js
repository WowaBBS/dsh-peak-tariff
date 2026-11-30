/** Built-in schedule constants and the provider presets. */

/** Built-in DeepSeek schedule: UTC minutes from midnight, Monday through Friday. */
export const DEFAULT_WINDOWS = [[60, 240], [360, 600]]
export const DEFAULT_WARN = 60
export const LEAD_TIMES = [0, 15, 30, 45, 60, 90, 120]
export const CURRENCIES = ['USD', 'RUB', 'EUR', 'CNY']
export const PROVIDERS = ['deepseek', 'opencode', 'workbuddy', 'ollama', 'custom']

/**
 * Provider windows in UTC, from each vendor's published schedule:
 * DeepSeek 01:00-04:00 and 06:00-10:00 (Beijing 09:00-12:00, 14:00-18:00),
 * OpenCode Go the same windows published in UTC, WorkBuddy the same Beijing
 * hours, Ollama Cloud 12:00-18:00 UTC. Only DeepSeek has a price table here.
 */
export const PRESETS = {
  deepseek: { windows: DEFAULT_WINDOWS },
  opencode: { windows: [[60, 240], [360, 600]] },
  workbuddy: { windows: [[60, 240], [360, 600]] },
  ollama: { windows: [[720, 1080]] },
}
