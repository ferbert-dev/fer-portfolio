# Decisions

Decisions made by the owner, Igor Ferbert. Dated 2026-10-10 unless noted. Decisions 12–15 (2026-10-19) override older ones where they differ; decision 17 (2026-10-26) overrides 16; decision 18 (2026-10-26) sets the prices and timelines.

## In force

### 24. Umami for events; link previews per page
2026-12-07: Vercel Hobby records page views only, and the owner wants to see where visitors stop, how far they scroll, which buttons they use and where the contact form is abandoned. Chosen: Umami Cloud next to Vercel Web Analytics (option 2 of three; Vercel Pro and self-hosted Umami were the others).
- Script `cloud.umami.is/script.js`, website id in `src/content/site.ts` (`umami`, set to null to switch off). It counts only on the public address (`data-domains`), never on previews or localhost, and leaves query strings out of page views. CSP allows `cloud.umami.is` (script) and `gateway.umami.is` (sending).
- New events: `scroll_depth`, `page_exit`, `calculator_use`, `offer_details`, and the form funnel `form_start`, `form_field`, `form_error`, `form_abandon`. Field names only, never what is typed. Full list in [analytics.md](analytics.md).
- The privacy notice names both services and the anonymous actions recorded (site and canvas D-Legal).
- Link previews: every page has its own title, description and share image (contact, privacy and blog draw their own headline; home keeps the hero).

### 23. No GitHub on the site
2026-12-07: the owner's GitHub is not shown to visitors: no footer link, no row on the contact page, not in the search data, and not in the copy or the design canvas. The code repository itself stays on GitHub; it is how Vercel deploys the site.

### 22. Impressum hidden until Ferbert is registered; privacy notice completed
2026-12-07: the owner has no clients yet and will register as autónomo once the first ones come. Until then:
- **Impressum hidden** behind one switch, `showImpressum` in `src/content/site.ts`. While off, `/legal` is the privacy notice only ("Your data and privacy."), the footer has no Impressum link, and the search data carries no phone or address. To show it, fill in the company details and set the switch to true. The canvas has the same switch as a Tweak on D-Legal, and a note beside the legal artboards.
- **Privacy notice:** enquiries are kept for 12 months after the last contact and deleted on request at any time; agents run on AWS and Google Cloud (GCP) in EU regions; the hosting line names Vercel Inc. without a region; last updated 7 December 2026. The "draft for your lawyer" note and the line about a binding German version are off the page.
- **Owner informed of the risk:** a site that offers services is generally expected to name its provider (Spain: LSSI art. 10; Germany: DDG § 5), even before the first client. Not legal advice.

### 21. Step 3 of the critique: live hero panel, example cards, savings estimate
2026-12-07:
- **Hero:** from 1024px the card is a live run panel beside the copy (every step, the running one tinted, the newest log line).
- **How we work:** the two decorative tiles are replaced by a small example above each step, built from the sample report and workflow already on the page.
- **Savings estimate** under the sample report: on the visitor's own numbers, including the share an agent could take over (their guess; we state no typical share). 46 working weeks a year. "Send these numbers" carries the estimate into the contact message.

### 20. Readability round and company facts in one file
2026-12-07, after a usability review of the live site (axe: 0 issues on 4 pages, phone and desktop, both themes):
- **Labels:** the mono labels are 12px at every width (they were 11px above 900px).
- **Support agent demo:** until a question is picked, the empty chat says what to do; the hint under the questions only says the demo uses sample data.
- **Browser bar:** the `theme-color` meta follows the theme chosen on the site, not only the system theme.
- **Phone:** no double-tap zoom delay (`touch-action: manipulation`; pinch zoom stays). The email field has spellcheck off.
- **Company facts in one place:** email, phone, booking link, contact channels and the Impressum details (legal name, address, representative, register, VAT ID) live in `src/content/site.ts`. Contact, Impressum, footer and search data read them from there; the copy files only hold labels. Not environment variables: the values are public, the same in every language, and should be reviewed in pull requests like any copy. Only the site address can also be set per deployment (`NEXT_PUBLIC_SITE_URL`).
- **Phone number** for the Impressum: +49 163 8731153.

### 19. Critique round: credibility basics and fit on every screen
2026-11-11: the owner approved steps 1 and 2 of the site critique (live site checked at seven screen sizes).
- **Nothing in brackets reaches visitors on Contact:** a contact channel is shown only once its link is set in `src/content/site.ts` (today: email and GitHub), and the reply-time clause is left out until the owner gives a number (open data 6, 8–11).
- **Search and sharing:** share image drawn from the hero headline, `sitemap.xml`, `robots.txt`, canonical links and company data (JSON-LD) from known facts only. The site address is `site.url`; `NEXT_PUBLIC_SITE_URL` overrides it. The draft legal page stays out of the sitemap.
- **Short laptop windows (up to 820 px tall):** tighter section rhythm and a smaller h2, so a section opened from the menu shows its content in the first window. "How we work" shows its four steps in one row there, without the two decorative tiles.
- **Phones:** mono labels are 12px up to 900 px wide; the agent's running step is named in the chat's typing bubble; pricing offers 2 and 3 fold to title and price with a "Details" button; "What we automate" hides its tags.
- **Wide screens:** the hero, closing panel and footer stop at 1416 px and stay centred with the content.
- **Still open:** the booking link. Until it is set, "Book a free call" leads to the contact page.

### 18. Prices and timelines shown on the site
2026-10-26, the owner's values for the pricing placeholders:
- **Process analysis:** €500, fixed. Takes one week (a couple of meetings plus a full day of analysis), replacing "2–3 weeks" everywhere.
- **Hourly rate:** "from €65 / hour", shown on the Run and improve card ("from" leaves room to charge more for complex work). Agent builds stay "By estimate", in hours at this rate.
- **First live agent:** 2–6 weeks after the analysis (cadence line, Agent build card, FAQ).

### 17. Four header links, Blog and German hidden, contact by email app
2026-10-26, the owner's answers to the open questions in `design/handoff/DESIGN.md` §7:
- **Header:** the same four links on every page, desktop and phone menu: Analysis, Demos, What we automate, Pricing. The phone menu adds Contact. FAQ is reached by scrolling. Blog becomes the fifth link once it has real posts.
- **Blog:** not linked from the header, menu or footer until there are real posts. `/blog` still builds, marked `noindex`.
- **German:** no EN / DE switch until German is translated. `src/content/de.ts` and the `/de` pages stay (the content check still enforces the same shape), marked `noindex`, with no hreflang links. Replaces decision 16.
- **Contact form:** opens the visitor's email app (`mailto:` to the site email) with the message and details filled in. No email service; the Resend code path was removed.

### 16. German switch works now, with placeholder text (replaced by 17)
2026-10-19: the EN / DE switch is live on every page from the first build. German copy lives in `src/content/de.ts` with the same structure as English; untranslated texts show as `[DE] ` + English until the owner translates them. This replaces decision 3's "no working language switch".

### 12. Direction D is the design; B is retired
2026-10-19: one design, D, with Auto / Light / Dark themes. B is retired: its artboards were removed from the canvas and from `design/canvas/` (recoverable from commit `e413cee`). Decisions 4 and 5 below are history.

### 13. D critique fixed
2026-10-19: all P0/P1 items of the D critique were fixed, and one main action label is used on every page: "Book a free call", with "Write to us" (email) as the secondary action. See `HANDOFF.md`.

### 14. Confidentiality answer in the FAQ
2026-10-19: the home FAQ says "Will you show our project to other clients?" / "No. Your project stays confidential. We never name clients or show their automations without permission."

### 15. Responsive layouts and build handoff
2026-10-19: every page has desktop (from 1024 px), tablet (561–1023 px) and phone (up to 560 px) layouts. The build package is `design/handoff/` (design guide, components, tokens, 24 reference screenshots). It replaces `design-system.md` and `design-directions.md`, which described B and an early D.

### 1. No real projects on the site
The site shows no real projects, client names, case studies or side projects.

- Client automation work is confidential. Nobody outside the client should learn what was automated for them.
- Side projects, including the Telegram News Agent, are not client work and are not shown.
- The interactive demos are the proof. They are labelled as demos and use fictional companies.
- Client logos may be added later, one client at a time, only with that client's permission.

Effect: the "no real proof" finding in the critique of direction D is closed. Do not add a projects section. The Telegram agent panel, its mention in the company text and the link to its channel were removed from every page.

### 2. Design before code
No Next.js build until the owner approves a design. A build was started and stopped the same day. Its leftovers are in the repository (`package.json`, `tsconfig.json`, `next.config.ts`, `src/content/`); reuse or delete them when the build starts.

### 3. English first, German later
The first release is English only. German follows as a second step. Designs carry no working language switch for now.

### 4. Direction B stays as it is
The owner likes direction B and said not to change it. Named explicitly: the "Watch a support agent think" section and "Built for European data rules". The one change made after that instruction is the switch pill that links B and D.

### 5. Direction D is an alternative, not a replacement
The owner asked for a second design that looks and moves like tbdstudio.framer.ai, to compare against B. It lives in its own artboard. A choice between B and D has not been made.

### 6. Pricing is a fixed-price analysis, then an hourly estimate
The owner works at an hourly rate and has no fixed prices for build work. See [pricing.md](pricing.md).

### 7. Directions A and C are removed
Only B and D remain on the canvas and in `design/canvas/`. A and C are recoverable from git commit `783ee4c`.

### 8. Agent demo: the chat must not move
In direction D the chat column shifted down while the agent's steps unfolded. The owner asked for the panel to have its final size from the start. Done for D; see `design/handoff/COMPONENTS.md`. The same shift exists in B and was left alone because of decision 4.

### 9. Approved additions from the reference study
The owner approved six elements taken as structure from the reference site: FAQ, three ways to start, a case layout for the news agent (since removed with decision 1), numbered service rows, a cadence line, and a marker highlight on one headline word. Price placeholders were to be kept.

### 10. One design with light and dark themes
2026-10-10: instead of choosing between B and D, the owner asked for one design with an Auto / Light / Dark switch, based on D. Contact, blog, legal and a phone view were drawn in it.

### 11. B's details carried over, B removed
2026-10-11: the owner asked to bring B's strengths into the themed design: "What we automate" in B's row layout, two hero buttons, the EN / DE switch, soft shadows in light mode, and the highlighted first pricing card. A phone menu was added. The B artboards were deleted from the canvas and the repo (recoverable from commit `031451a`).

## Carried over from earlier sessions

- Brand name is "Ferbert". The site speaks as "we", as a small company, not as a one-person freelancer.
- Main offer: process analysis first, then building agents.
- Voice agents are out of scope for now.
- Stack for the build: Next.js (App Router, TypeScript), deployed on Vercel.
- Target: WCAG 2.2 AA, and all motion must respect reduced-motion settings.

## Open, waiting on the owner

1. When German is translated, bring back the EN / DE switch and the hreflang links (decision 17).
2. Whether the Telegram messenger entry stays on the contact page. It is a contact channel, not the news agent project.
3. The values in [open-data.md](open-data.md).
