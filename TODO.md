# TODO

## Planned

- [ ] **Colour the period list in the badge card.** Red for the period that is
  running now, yellow for the next upcoming period, green for every other period.
  - The list is per period, not the single "Peak by UTC, Mon-Fri" line: each peak
    window needs its own row so it can carry its own colour.
  - "Next period" means the first window that starts after the current instant,
    whether the current state is peak, amber or off-peak.
  - Periods that already ended are green as well, unless they are dropped from the
    list entirely.
  - Open question: show today's windows only, or also the first window of the next
    day when today's are over.

## Known gaps (from earlier reviews)

- [x] Cost of the last request and the exact chat cost (1.10.0): the Host reads
  the session log (`/peak-tariff/session-cost?session=`) and prices every
  `assistant/message` at the tariff of its own minute and its own model.
- [ ] Subagent sessions and web search fees in the chat cost.
- [x] Chinese public holidays (1.8.0): holiday-cn calendar via four mirrors plus a
  built-in 2026–2027 fallback; a holiday weekday is off-peak all day.
- [ ] Npm publishing with a bypass-2FA token is deprecated from January 2027;
  the workflow will need staged publishing after that.
