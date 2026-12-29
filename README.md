# dsh-peak-tariff

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that
shows the peak / off-peak pricing state of the provider serving your session in
the composer status row.

- **Red** during a peak window, **amber** for a configurable lead time before it,
  **green** otherwise. The dot carries the state, so the badge text itself is just
  the countdown and the chat cost: `0:45 · $1.71` (switch the countdown off and
  only the amount stays).
- Hover or click the badge for the peak hours in UTC and local time, the countdown
  to the next change, the price per million tokens in your currency, the session
  cost, and where the schedule and the price came from. A small **Settings**
  button in the card opens the detailed settings dialog right from there.
- The schedule and the DeepSeek price table are re-read from the published
  pricing page; exchange rates come from a public FX endpoint. Both are cached for
  six hours, failures fall back to a built-in table, and the settings dialog can
  force a refresh.
- Your own providers: windows in UTC or local time, an optional model id, page and
  price row. Built-in presets can be overridden or cloned. The list reorders,
  exports to JSON and imports back.
- The badge follows the session's selected model; an unknown model keeps the
  provider you picked by hand.
- Settings live in the browser (`localStorage['dsh-peak-tariff/settings']`).

## Install

Tested with DeepSeek Harness 0.3.0-rc.3, 0.3.0-rc.4 and 0.4.0-rc.1. The manifest declares no `engines.dsh`, so a DSH update never disables the plugin. On a DSH version that is not in `TESTED_DSH` (src/config.js) the badge dot blinks and clicking the badge offers to update the plugin. A failed registration or render is contained: the badge hides instead of breaking the composer, and a route reports an error instead of failing the request.

```sh
dsh plugin add dsh-peak-tariff
```

Or straight from the repository:

```sh
dsh plugin add github:WowaBBS/dsh-peak-tariff
```

Or from the Plugins page: install the package `dsh-peak-tariff`, then reload the
window (`F12` → `location.reload()`) so the browser half is picked up. Installing
over an older version needs the same reload.

## Settings

Settings → General → **Peak tariff**:

| Control | Meaning |
|---|---|
| Provider | DeepSeek API, OpenCode Go, WorkBuddy, Ollama Cloud, a custom schedule, or your own providers |
| Amber lead time | off, 15, 30, 45, 60, 90 or 120 minutes before a peak window |
| Show the countdown in the badge | appends a compact duration |
| Currency | chosen from the codes you tick in **Choose…** |
| Check the schedule against the DeepSeek site | DeepSeek provider only |

**More settings…** opens the detailed dialog: provider tables (built-in and your
own, with use / clone / move / edit / delete / export), the refresh buttons with a
named source, export/import of the provider list as JSON, and **Version and
updates** — current version, *Check for updates* (the npm registry's latest) and,
for a plugin installed from npm, *Update to …* that runs the Host plugin manager's
update.

## Limitations

- Chinese public holidays are taken into account: the Host reads the community
  holiday-cn calendar (State Council announcements) through jsDelivr / GitHub
  mirrors, with a built-in table for the years it knows offline. On a holiday the
  price is off-peak all day; make-up workdays that fall on a weekend stay off-peak.
- Prices are list prices, not a bill: no account credits.
- Chat cost comes from the session log: every logged request is priced at the
  tariff of its own minute and the model of its step (peak / off-peak split and
  the last request included). When the log cannot be read the card falls back to
  the token totals at the current tariff. Subagent sessions and web search fees are
  not counted yet, so the figure is still an estimate, not an invoice.
- A provider page is read only on demand, and only when it carries the same
  "Peak hours are …" sentence and price-table shape.
- The card is positioned with CSS anchor positioning, which the Harness shell
  already relies on.

## Development

Sources live in `src/`; `client.js` is generated:

```sh
node build.mjs
```

The build strips `export ` keywords, concatenates the modules in a fixed order,
checks locale key parity across `en`/`zh`/`ru`/`ja`, verifies that every `t('…')`
key exists, and keeps `VERSION` in `src/config.js` equal to the package version.

## License

MIT
