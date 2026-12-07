# Analytics

Two services, both cookieless and neither identifies visitors (decision 24):

- **Vercel Web Analytics**: page views. Visitors are counted with a hash of the request that Vercel discards after 24 hours.
- **Umami Cloud** (https://cloud.umami.is): page views and all custom events below. Dashboard: log in at cloud.umami.is.

The privacy notice in `src/content/en.ts` (`legal.privacy`) names both and what they record. Change it when events change.

## Umami

- Settings in `src/content/site.ts` → `umami` (website id and script address). Set it to `null` to switch Umami off; nothing else needs to change.
- The script is loaded by `src/components/layout/Tracker.tsx` with `data-domains` set to the public address (`NEXT_PUBLIC_SITE_URL` or `site.url`), so previews and localhost send nothing. If the site moves to its own domain, set `NEXT_PUBLIC_SITE_URL` and add the domain in the Umami website settings.
- Query strings are left out of page views (`data-exclude-search`): the contact link from the savings estimate carries the visitor's numbers.
- CSP (`next.config.ts`): `script-src https://cloud.umami.is`, `connect-src https://gateway.umami.is` (the endpoint the script sends to, checked 2026-12-07). If Umami changes its endpoint, the browser console shows a CSP error and events stop: update the host there.
- Events sent before the script has loaded wait in a queue (`src/lib/analytics.ts`) and go out once it is ready.
- In the dashboard: **Events** lists event counts; open an event to see its properties (`location`, `label`, and the extras listed below). **Funnels** can chain `form_start` → `form_field` → `contact_submit`; **Journeys** shows paths between pages.

## Vercel

| Plan | What is recorded |
|---|---|
| Hobby (current) | Page views only: page, referring site, country, browser, device type. 50,000 events a month, kept for one month. |
| Pro | Also the custom events below, with 2 properties each (`location`, `label`). Kept for 12 months. |
| Pro + Web Analytics Plus | Same events, up to 8 properties, kept for 24 months, UTM reports. |

Source: Vercel's [pricing page for Web Analytics](https://vercel.com/docs/analytics/limits-and-pricing), checked 2026-10-26.

Custom events to Vercel (Pro only): add the environment variable `NEXT_PUBLIC_ANALYTICS_EVENTS=1` for Production and redeploy. Without it the code sends custom events to Umami only.

## Custom events

All events are defined in `src/lib/analytics.ts`. Elements are tagged with `data-track` attributes (helper `tag()`), sections with `data-section`; one listener in `src/components/layout/Tracker.tsx` sends them. Every event has the same two properties, so exports line up in one table; a few add extras (Umami only). No event ever contains a name, email address, message text or any typed value.

| Event | `location` | `label` | When |
|---|---|---|---|
| `section_view` | page path, e.g. `/` | section id: `hero`, `tools`, `workflow`, `analysis`, `demos`, `knowledge`, `services`, `trust`, `how`, `start`, `company`, `faq`, `closing` | A section reaches the upper half of the window, once per page view |
| `scroll_depth` | page path | `25`, `50`, `75`, `100` (% of the page) | The bottom of the window passes that share of the page, once each per page view |
| `page_exit` | page path | section under the middle of the window when leaving (where people stop); `none` on pages without sections (contact, privacy) | The tab is hidden or closed, or another page is opened. Extras: `deepest` (last section seen), `depth` (deepest `scroll_depth` step, 0 if none), `time` (`0-10s`, `10-30s`, `30-60s`, `1-3m`, `3-10m`, `10m+`). Hidden counts as leaving, so a visitor who switches tabs and comes back is counted once |
| `cta_click` | `header`, `menu`, `hero`, `analysis`, `pricing`, `closing`, `contact` | `book-call`, `watch-agent`, `booking`, `calculator` | A main call to action is clicked (`calculator`: "Send these numbers" under the savings estimate) |
| `nav_click` | `header`, `menu`, `footer`, `services`, `trust` | link target, e.g. `/#demos`, `privacy` | A navigation link is clicked |
| `email_click` | `closing`, `faq`, `footer` | – | The email link is clicked |
| `demo_question` | `support`, `documents` | the question text | A question is asked in a demo |
| `faq_open` | `faq` | the question text | A FAQ item is opened |
| `offer_details` | `pricing` | offer title | "Details" is opened on a folded offer (phones) |
| `calculator_use` | `analysis` | `people`, `hours`, `share`, `cost` | A field of the savings estimate is changed, once per field per page view. Never the values |
| `form_start` | `contact` | first field entered: `name`, `email`, `company`, `size`, `topics`, `message` | The visitor enters the contact form, once per page view |
| `form_field` | `contact` | field name | A field is left filled in (or the size or a topic is changed), once per field |
| `form_error` | `contact` | the fields that blocked sending, comma separated | Send is pressed with a field missing or invalid |
| `form_abandon` | `contact` | last field entered | The visitor leaves after `form_start` without sending. Extra: `filled` (number of fields filled) |
| `contact_submit` | `contact` | chosen topics, comma separated | The contact form is sent (opens the email app) |
| `contact_channel` | `contact` | channel key, e.g. `linkedin` | A contact channel is clicked |
| `theme_change` | `header` | `auto`, `light`, `dark` | The theme is switched |
| `blog_filter` | `blog` | the topic | A blog filter is chosen |

To add an event: add its name to `EventName` in `src/lib/analytics.ts`, tag the element with `{...tag('name', 'location', 'label')}` (or call `trackEvent` for anything that is not a click), and add a row to this table.

Form funnel in short: visitors who started = `form_start`; got stuck = `form_error`; gave up = `form_abandon` (its label says at which field); sent = `contact_submit`.

## Export to Excel (Vercel)

```bash
VERCEL_TOKEN=... npm run analytics:export -- --since 2026-10-01 --until 2026-10-31
```

- Create the token at https://vercel.com/account/settings/tokens. Keep it out of the repo; the script reads it from the environment only.
- Files land in `analytics-export/<since>_<until>/` (ignored by git), one CSV per report: page views by day, page, day and page, referrer, country, device, UTM source; custom events by day, name and location, name and label, label.
- The separator is `;` and files start with a UTF-8 marker, so German Excel opens them with a double click. Use `--sep ,` for English Excel or Google Sheets.
- Reports the current plan does not include (for example UTM on Hobby) are skipped with a note. Event reports stay empty until custom events are on.
- `--dry-run` prints the API requests without calling anything.
- Data older than the plan's reporting window (one month on Hobby) is no longer available, so export monthly if you want a longer history.
