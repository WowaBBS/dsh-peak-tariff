# Peak tariff badge

Shows a provider's peak / off-peak pricing state in the composer dock, next to
the context meter.

| State | Signal | Meaning |
|---|---|---|
| Peak | red dot | Inside a peak window: full price |
| Peak soon | amber dot | Within the configured lead time before a peak window |
| Off-peak | green dot | Half price |

The dot is the state signal; the badge text itself shows the countdown to the
next change and, to its right, the chat cost — `0:45 · $1.71`. With the countdown
turned off only the amount stays. The state word is still in the button's
accessible name and in the card heading.

Hovering opens a card; clicking pins it; Escape or leaving both closes it. The
card names the provider, lists the peak hours in UTC and in local time, shows the
next transition with a countdown, the price per million tokens in the chosen
currency, where the schedule and the price came from, and a **⚙ Settings**
button that opens the detailed settings dialog directly from the card (its
tooltip still names the Settings → General path).

## What is refreshed, and when

The Host half owns the network. It serves `GET /peak-tariff/state` and refreshes
two independent things:

| Data | Source | Cache |
|---|---|---|
| Peak windows | the "Peak hours are …" sentence of `api-docs.deepseek.com/quick_start/pricing.md` | 6 h |
| List prices | the price table on the same page, by model column and PEAK / OFF-PEAK row | 6 h |
| Exchange rates | `open.er-api.com` (all quoted codes, USD = 1) | 6 h |
| Chinese holidays | holiday-cn off days for the current and next Beijing year (four mirrors, built-in fallback for 2026–2027) | 6 h |

A failed read retries after five minutes and keeps the previous value — the
built-in DeepSeek windows and table on first run — so the badge state never
depends on the network. The browser polls the route every five minutes and once
at startup; the settings dialog has **Schedule / Prices / Rates / Everything**
buttons that add `?refresh=…` to bypass the Host cache immediately.

## Settings

Settings → General, block **Peak tariff**. It is drawn as ordinary rows — no
frame, background or badge — so it reads like the host's own settings.
**More settings…** opens the detailed dialog.

The quick row holds: **Provider** (built-in presets, the custom schedule, and your
own providers), **Amber lead time** (off, 15, 30, 45, 60, 90, 120 minutes before a
peak window), the **countdown** toggle, the **currency** select with its
**Choose…** button, and the DeepSeek-only **check the schedule against the site**
switch.

The dialog holds:

- **Built-in providers** — name and effective windows only; the hidden facts
  (zone, model, page) live in the row tooltip. `▶` switches to one, `✎` edits it
  as an **override** of the preset (the override wins over the preset and over the
  fetched DeepSeek page), `↺` drops it, `⧉` clones it into your list.
- **Your providers** — the same two columns, with per-row buttons to use, clone,
  move up, move down, edit, delete and export.
- **Add / Export all / Import** — export copies the JSON to the clipboard and
  shows it inline with **Copy**, **Save file** and **Close**, so it does not
  depend on the window allowing downloads; import accepts an exported list,
  `{ providers: [...] }`, or one provider, and adds entries under fresh ids.
  Exported payloads also carry the built-in overrides.
- **Refresh** — a line names the source the buttons read (the DeepSeek pricing
  page, or the active provider's page when it has a URL). *Schedule*, *Prices*,
  *Rates* and *Everything* each carry a hover explanation and bypass the cache.
- Status lines: when the schedule was checked, when prices were checked, and
  where the rates came from.

The badge follows the session's selected model: the durable `modelSelection`
projection names it, a user provider whose model id matches wins, a DeepSeek model
id selects DeepSeek, and an unknown model keeps the provider picked by hand. The
card prints the model name and the cost of the whole session, priced from the
`tokenUsage` projection totals (cache read, cache write, uncached input, output)
at the current tariff and converted to the chosen currency.

A provider page is read on demand: the refresh buttons fetch it, parse the
"Peak hours are …" sentence and, when the page has the same table shape, its
prices. There is no automatic polling for user providers — DeepSeek's page stays
the one that refreshes by itself.

Settings — including your providers — live in this browser
(`localStorage['dsh-peak-tariff/settings']`); a browser holding the former
package's key adopts it once and drops the old one.

## Version and updates

The detailed dialog ends with **Version and updates**: the running version read
from the package manifest, and a **Check for updates** button. The check asks the
Host route `GET /peak-tariff/update`, which reads
`registry.npmjs.org/dsh-peak-tariff/latest`, compares it with the installed
version and, when the Host plugin manager is present, asks `listBundles` how this
installation could be updated (`registry` or `git`; a `link:` install has no
update mode). A newer version installed from npm shows **Update to {version}**:
`GET /peak-tariff/update?apply=1` calls the Host plugin manager's
`updateBundle('dsh-peak-tariff', latest)`; the dialog then reports the outcome
(applied / restart required / failed) and asks for a window reload or a restart.
An installation from a local path or git says to update it from there.

## Layout and build

The web module loader serves exactly one artifact per package, so the sources
live in `src/` and `client.js` is generated:

| Path | Contents |
|---|---|
| `src/config.js` | storage key, route, intervals |
| `src/presets.js` | built-in windows, lead times, currencies, provider presets |
| `src/locales/<lang>.js` | one file per language: en, zh, ru, ja |
| `src/schedule.js` | pure phase/transition arithmetic, window parsing, schedule resolution |
| `src/store.js` | settings persistence, user providers, live Host state |
| `src/ui.js` | formatting, styles, the badge, the settings row, the dialog |
| `src/plugin.js` | locale registration, the poll, the two slot contributions |
| `build.mjs` | concatenates the modules into `client.js` |
| `locale/<lang>.json` | plugin-manager metadata only |

Run `node build.mjs` after editing `src/`. The build strips the leading
`export ` keywords, keeps the declaration order in `ORDER`, and fails when a
locale dictionary misses or adds a key relative to English, or when a literal
`t('key')` names a key no dictionary carries.

## Resilience

The manifest declares no `engines.dsh` (like balance-dsh) — only
`engines.node` — so DSH never refuses the bundle after an update. Instead the
client compares the running version (the Host reads it from
`DSH_INSTALL_DIR/package.json` and adds `dshVersion` to the state) with
`TESTED_DSH` in src/config.js. On a version not in that list the badge dot
blinks; opening the card then asks `GET /peak-tariff/update` and offers
**Update to {latest}** (through the plugin manager) or says that no newer plugin
version is published yet. Every registration (locale, poll, routes, slots) is
guarded so one failure is logged and the rest keeps working, the Host routes
return their own error JSON, and both slot contributions are wrapped in a React
error boundary that simply hides the badge or settings row when rendering throws.

## Chat cost

The badge card shows the exact cost of the current chat when the Host can read
its log. `GET /peak-tariff/session-cost?session=<id>` looks for
`$DSH_HOME/sessions/<workspace>/session-<id>/session.*.jsonl[.zstd]`, decompresses
it (zstd via `node:zlib`) and walks the events: every `assistant/message` carries
`time` and its `usage` (inputTokens, outputTokens, cacheReadTokens,
cacheWriteTokens); the model of a step is the `config.model` of the last
`request/header` before it. Each request is priced at the tariff of its own
minute (the same windows, weekends and holidays the badge uses) and its own
model. The reply is `{ ok, usd, peakUsd, offUsd, requests, tokens, models,
last: { time, model, usd } }`, cached per session until the log's mtime/size
changes. The card renders `Chat cost: … · peak … · off-peak …` and
`Last request: …` in the chosen currency. When the log is missing or unreadable
the card keeps the older estimate: session `tokenUsage` totals at the current
tariff. Subagent sessions and web search fees are not included yet.

## Holidays

Chinese public holidays are off-peak for the whole day, so on a holiday weekday
there is no peak window and no amber phase. The Host reads the community
holiday-cn calendar (built from State Council announcements) for the current and
next Beijing year; several mirrors (jsDelivr fastly/gcore, raw GitHub, jsDelivr)
are tried in order. The result rides the state route as
`holidays: { dates, source, checkedAt, error }`; it is cached with the same six
hours, retries after five minutes and falls back to a built-in off-day table for
2026–2027 when every mirror fails. Make-up workdays that fall on a Saturday or
Sunday stay off-peak because the weekday rule is unchanged — which matches the
pricing page wording. The dialog shows how many dates were loaded and when the
calendar was checked.

## Limitations

- The built-in holiday fallback covers 2026 and 2027 only; newer years rely on
  the online calendar.
- The price parser reads the current table shape (one row per metric and tariff,
  models from the header). If DeepSeek restructures the page the parse fails
  loudly in the dialog while the built-in table keeps working.
- A user provider's price is a single peak row; off-peak is exactly half, which
  matches DeepSeek's rule but may not match another vendor's.
- The card is positioned with CSS anchor positioning, which the Harness shell
  already relies on; a browser without it would show the card unanchored.
- The card is informational: it does not schedule or pause work.
