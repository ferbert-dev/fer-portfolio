# Open data

In the built site every value below is set in one file, `src/content/site.ts` (decision 20); the copy files only hold labels.

Values only the owner can supply. In the designs they appear in `[SQUARE BRACKETS]`. Nothing here may be invented. Last checked against the design files on 2026-10-10.

For each item the owner can give the value, or say "hide" to remove the element.

## Home

| # | Needed | Placeholder | Where |
|---|---|---|---|
| 1 | ~~Fixed price of the process analysis~~ | Done: €500 (decision 18) | |
| 2 | ~~Hourly rate~~ | Done: from €65 (decision 18) | |
| 3 | ~~Weeks from analysis to first live agent~~ | Done: 2–6 weeks (decision 18) | |
| 4 | Prices for agent build and for run and improve | `[PRICE]` | B only, cards 2 and 3. Not needed if B takes the hourly model |
| 5 | Pricing terms sentence | `[PRICING TERMS…]` | B only. Not needed if B takes the hourly model |

## Contact

| # | Needed | Placeholder |
|---|---|---|
| 6 | Reply time promise | `[2 WORKING DAYS]`. Left out of the page until given (decision 19) |
| 7 | Booking link for the free call | `[BOOKING URL]` |
| 8 | LinkedIn page | `[LINKEDIN PAGE]` |
| 9 | WhatsApp number | `[NUMBER]` |
| 10 | Telegram handle | `[HANDLE]` |
| 11 | X handle | `[HANDLE]` |

Already filled: email (ferbertigo@gmail.com). GitHub is not shown on the site (decision 23). Channels 8–11 are hidden on the site until their link is set in `src/content/site.ts` (decision 19).

## Impressum and privacy

The Impressum (rows 12–16) is hidden on the site until Ferbert is registered (decision 22); fill these in, then set `showImpressum: true` in `src/content/site.ts`.

| # | Needed | Placeholder |
|---|---|---|
| 12 | Legal company name and form | `[LEGAL NAME, e.g. Ferbert S.L.]` |
| 13 | Street and postcode in Valencia | `[STREET, POSTCODE]` |
| 14 | ~~Phone~~ | Done: +49 163 8731153 (2026-12-07) |
| 15 | Commercial register entry | `[REGISTRO MERCANTIL, ENTRY]` |
| 16 | VAT ID | `[ES NIF / VAT NUMBER]` |
| 17 | ~~How long enquiries are kept~~ | Done: 12 months after the last contact; deletion on request at any time (2026-12-07) |
| 18 | ~~Analytics used, or none~~ | Done: Vercel Web Analytics, see docs/analytics.md |
| 19 | ~~AI providers and regions used for client work~~ | Done: AWS and Google Cloud (GCP), EU regions (2026-12-07) |
| 20 | ~~Hosting region~~ | Dropped: the notice names Vercel Inc. without a region |
| 21 | ~~Date of last update~~ | Done: 7 December 2026 |

Already filled: represented by Igor Ferbert; contact and privacy email ferbertigo@gmail.com.

The legal texts were drafted without a lawyer and are not legal advice. The "draft" note and the line about the binding German version were taken off the page on 2026-12-07 (decision 22).

## Blog

| # | Needed | Placeholder |
|---|---|---|
| 22 | Post titles, dates, summaries, cover images | `[POST TITLE…]`, `[DATE]`, `[TWO-SENTENCE SUMMARY…]`, `[COVER IMAGE]` |

No posts exist yet. One option is to hide the blog from the navigation until the first post is written.

The blog design still names "Voice agents" as a filter and in one example title. Voice agents are out of scope, so both should go when the blog is next edited.

## Not a placeholder, but worth improving

- A domain email address in place of the Gmail address.
- A portrait of the founder, if the owner wants a face on the site. The closing panel of D has a slot that could take it.

## German

- All German copy: translate the `[DE] ` texts in `src/content/de.ts` (run `npm run check:content` to see how many remain).
