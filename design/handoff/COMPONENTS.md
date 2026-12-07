# Components

The building blocks of the four pages, in build order. Each entry names the canvas source, the content keys in `src/content/en.ts`, the states and how it changes per screen size. Sizes refer to the breakpoints in DESIGN.md: desktop ≥1024px, tablet 561–1023px, phone ≤560px.

Suggested file layout for the Next.js App Router:

```
src/app/[locale]/layout.tsx        header, footer, theme script, fonts
src/app/[locale]/page.tsx          home
src/app/[locale]/contact/page.tsx
src/app/[locale]/blog/page.tsx
src/app/[locale]/legal/page.tsx
src/components/...                 one file per component below
src/styles/tokens.css              copy of design/handoff/tokens.css
```

Server components by default. Only the parts marked **client** need `"use client"`.

## Where to change what (the built site)

Every repeated element is built once in `src/components/ui/` and styled once in `src/app/globals.css` (block "Shared components"). Change it there and it changes on every page. Colours, type and motion values come from `src/styles/tokens.css`.

| To change | Edit | Used by |
|---|---|---|
| Any marked heading: size, line length, word-by-word entrance, marker | `Heading`, `MarkedText` in `ui/Heading.tsx`; `.xl` `.lg` `.mk` `.wd` in CSS | every section, the closing panel, page titles |
| Paragraph beside a heading | `Lead` in `ui/Heading.tsx` | sections, closing panel |
| Mono label row with the lime square | `SectionLabel` in `ui/Heading.tsx`; `.lab` | every section and page |
| Home section frame (width, rhythm) | `Section` in `ui/Layout.tsx`; `.wrap` `.sec` | all home sections |
| Label + heading + lead row | `SectionHead` in `ui/Layout.tsx`; `.head-row` | workflow, agent demo, documents demo, services, pricing |
| Inner page frame and header | `Page`, `PageHeader`, `PageLead` in `ui/Layout.tsx`; `.page` `.page-head` `.page-lead` | Contact, Blog, Legal, 404 |
| Framed panel with dot grid and glow | `FramePanel` in `ui/Layout.tsx`; `.frame` | hero, closing panel |
| Dot grid on a panel | `.dots` | workflow panel, agent steps, contact booking card |
| Primary button (label block + lime arrow tile) | `ButtonFace`, `PrimaryButton`, `SubmitButton` in `ui/Button.tsx`; `.btn` `.btn-l` `.btn-t` | hero, analysis, pricing, closing, contact, mobile menu |
| Outline button | `OutlineButton`; `.btn-o` | hero |
| Text link with round arrow tile | `ArrowLink`, `ArrowTile` in `ui/Button.tsx`; `.lnk` `.lnk-t` | services, trust, FAQ, closing, contact channels, blog, legal, 404, mobile menu |
| Toggle buttons (pressed state) | `ToggleChip` in `ui/Controls.tsx`; `.chip-segment` `.chip-filter` `.chip-topic` `.chip-choice` | theme switch, blog filters, contact topics, document questions |
| Pause / Play | `PlayPauseButton` in `ui/Controls.tsx`; `.ctl` (`.ctl-sm` on the hero card) | tool marquee, invoice workflow, hero mini card |
| Border colour of every control | `--ctl-bd` in `src/styles/tokens.css` | inputs, chips, filters, pause, outline button, header theme switch, agent questions |
| Small rounded labels | `Pill` in `ui/Controls.tsx`; `.pill` and tones `.t-acc` `.t-tint` `.t-on-acc` `.t-good` `.t-warn` `.t-muted` | "Recommended", potential levels, sources, blog tags, "Demo" |
| Form field (label, control, error, hint) | `Field` in `ui/Controls.tsx`; `.fld` `.inp` `.fld-err` `.fld-hint` | contact form |
| Icons | `ui/icons.tsx`, and `home/icons.ts` for the demo icon paths | everywhere |

Two looks are kept as drawn and chosen by a prop: the primary button's arrow (`icon="pixel"` on the home page, `icon="chevron"` on Contact and in the mobile menu), and the arrow tile (pixel arrow in `ArrowLink`, chevron in `ArrowTile`). Pick one each and set it as the default to make them match.

## Shared

### ThemeSwitch (client)
- Source: header in any `D-*.dc.html`. Content: `header.theme`.
- States: Auto, Light, Dark. Stored in `localStorage["ferbert-theme"]`; Auto removes the key or stores `auto`.
- Desktop: three-segment pill, the active segment is the inverted fill. ≤900px: one round button showing the current mode; each press cycles Auto → Light → Dark.
- Set `data-theme` on `<html>` in a small inline script in `<head>` before first paint, so there is no flash of the wrong theme.

### Header (client part: menu)
- Source: `D-Home.dc.html` header. Content: `header`, `nav`, `common.cta`.
- Sticky, 56px tall, blurred `--hdr` background, 1px `--p3` bottom line, 2px lime scroll-progress bar on its top edge.
- Desktop: logo, separator, tagline (≥1280px only), four links (Analysis, Demos, What we automate, Pricing), theme switch, "Book a free call" pill (44px). No language switch until German is translated; Blog joins as a fifth link once it has real posts.
- ≤900px: logo, theme button, Menu button. Menu opens a full-width panel below the header: large links (26px, 52px rows) with an arrow tile (the four links plus Contact), then the primary button. Selecting a link closes the menu. The Menu button reads "Close" while it is open.

### Button
- Primary: label block (inverted fill) and a separate 46px lime arrow tile, 4px apart, both 46px tall, 10px radius. Hover sweeps the fill to lime and nudges the tile 3px right. Content: `common.cta`.
- Outline: 46px, 1px `--ln2` border, `--p1` fill ("Watch an agent think").
- Text link: mono label plus a 26px round tile in `--acc-tint`; 44px tall ("Write to us", "See a sample report").

### SectionHead
- Mono label row (6px lime square, label, hairline), then the h2 with the lime marker and the lead paragraph. On desktop they sit side by side (flex, `space-between`, aligned to the bottom); on smaller screens they wrap.
- Marked headings come from `{ before, mark, after }`; wrap `mark` + `after`'s leading punctuation in a nowrap span.

### Footer
- Source: any page. Content: `footer`, `site.email`.
- 28px-radius panel 12px from the edges: large email link, page pills, then Privacy (and Impressum while it is shown, decision 22) and the copyright line. No GitHub link (decision 23). Wraps to one column on phone.

## Home

| Section | Desktop | Tablet | Phone |
|---|---|---|---|
| Hero | Framed, 700px min height, left rail (status, place), mini card bottom right | No rail, no min height, mini card right-aligned 12px below the buttons | Same as tablet; mini card full width |
| Tool list | Lime band, marquee | same | same, wraps into rows under reduced motion |
| Invoice workflow | 5 cards in a row joined by lines, log below | 3 + 2 cards, no lines | Compact rows: icon, kind, title, detail, tick |
| Analysis | Text left, report right | Stacked | Report rows restack: name and level, then the two bars; column headers replaced by one key line |
| Support agent | Steps left (min 800px), chat right | Chat first (470px), steps below | Chat 620px, steps below |
| Documents demo | 3 columns: questions, passages, answer | Questions and answer left, passages right | Questions, answer, passages |
| What we automate | Number, title, body in 3 columns | Number + title, body below | same as tablet |
| Data protection | Text left, 2×2 cards | Stacked, 2 columns | 1 column, compact cards |
| How we work | Cadence line, 4 steps with 2 decorative tiles | 2 columns, no tiles | 1 column |
| Pricing | 3 cards | Recommended card full width, 2 below | Stacked |
| Company, FAQ, Closing | as drawn | as drawn | as drawn |

### Hero (client: loader, scramble)
- Content: `home.hero`, `home.workflow.nodes[].short`, `common`.
- The mini card mirrors the invoice workflow state (`home.workflow.short`) and lights its five steps in lime as they finish.
- The mini card has its own small Pause / Play control (`PlayPauseButton`, `.ctl-sm`). It pauses the shared loop, so the workflow section pauses too, and the live dot stops blinking (WCAG 2.2.2).
- Loader: see DESIGN.md §4. It is `aria-hidden`; the hero content is in the DOM underneath.
- From 1024px the card becomes a live run panel beside the copy (`.hero-low`, `.hero-copy`): every step with its full title and kind (`home.workflow.nodes[].title` / `.kind`), the running step tinted (`--acc-tint`), and the newest run-log line below. Width `clamp(420px, 38vw, 520px)`. Below 1024px it stays the compact card with short step names.

### ToolMarquee (client)
- Content: `home.tools`. Two copies of the list; the second is `aria-hidden`.
- Pause / Play button (44px, mono) with `aria-label` from `pauseLabel` / `playLabel`. Also pauses on hover and on focus inside.

### InvoiceWorkflow (client)
- Content: `home.workflow`.
- State `wf` 0–8 advances every 900ms unless paused: 0 = new email arriving, 1–5 = node n active, 6–8 = done. Active node: lime border plus a 4px `--acc-tint` ring. Done node: lime tick. Log lines appear as their node finishes.
- Pause / Play button, 44px. Under reduced motion it starts paused at `wf = 6`.
- Known content issue: the "Human review if unsure" node shows done on a run whose log says no review was needed. Owner to decide whether it should show "skipped".

### SampleReport
- Content: `home.analysis.report`. A real `<table>` with a `thead`, a `tbody` row per process and a `tfoot` total.
- Bars: "today" in `--bar`, "with agents" in `--acc-tx`, widths relative to the largest value (38 h = 100%), at least 3%. Bars grow in on reveal.
- Potential pill: High = lime border and text, Medium = `--warn-*`, Low = neutral.
- Phone: each row becomes a 2-column grid (name | pill, then bars across); the `thead` hides and `phoneKey` shows instead.

### Calculator (client, under the sample report)
- Content: `home.analysis.calc`. "Estimate your own numbers": people, hours each per week, the share an agent could take over (range 10–90 %, step 5, the visitor's guess) and an optional cost per hour in euros.
- Results (`aria-live="polite"`): hours a week back = people × hours × share, rounded; hours a year = that × 46 working weeks; with a cost, the yearly value in euros. Numbers use `Intl.NumberFormat`.
- Fields keep the text as typed, so they can be cleared and retyped; an empty field counts as 0. Limits: people 10,000, hours 168, cost 10,000.
- "Send these numbers" opens `/contact?people=…&hours=…&share=…`; the contact form writes the estimate (`contact.form.estimate`) into the message. Invalid or missing values leave the message empty.
- Inputs and results side by side from about 900px; below that the results move under the inputs, and on phones the fields stack.

### SupportAgentDemo (client)
- Content: `home.agent`.
- States: waiting → question picked (`step` 0–5, 850ms each, timer shows seconds) → answered ("Answered in 5.1 s", answer bubble plus source pills). Question buttons are disabled while it runs.
- Step tiles: idle (`--p2`), active (lime fill and pulsing ring), done (`--acc-tint`, lime icon). The help-centre step expands the retrieved passages with scores; the order step expands a small table.
- The chat column reserves its height (see table above) so new messages do not push the page. Messages stick to the bottom; older ones scroll out of view at the top.
- Chat messages: `aria-live="polite"`. Thinking dots: `aria-label="Agent is thinking"`.
- Until a question is picked, the empty chat says what to do (`.ag-empty`: "Pick a question below to start the demo."; ≤960px it adds that the steps appear under the chat). The hint under the questions only says the demo uses sample data.
- ≤960px the steps panel is below the chat, so the typing bubble also names the running step (`.msg-step`: "3/6 Search the help centre"). Hidden on desktop, where the steps sit beside the chat.

### DocumentsDemo (client)
- Content: `home.knowledge`. Three question buttons (`aria-pressed`); the selected one has a lime border and tint.
- Passages that answer the question are highlighted (`--acc-tint` with a lime outline); others are muted.
- The answer card is lime with source pills, `aria-live="polite"`.

### ServiceRows, TrustCards, HowWeWork, Company
- Static. Content: `home.services`, `home.trust`, `home.how`, `home.company`.
- Service rows with a demo link scroll to that demo; "Integrations and software" has no link.
- Cadence line: each value stays on one line and the slash stays with the value before it.
- Phone: service rows hide their tags (they repeat the sentence above them).
- "How we work": each step has a small example card above it (`.how-art`, 132px, `aria-hidden`): the call ("Ferbert + You"), the first row of the sample report, three run-log lines as a test run, and the invoice agent running after launch. All built from the sample report and workflow, so nothing new is claimed. Labels: `home.how.artefacts`. Phones show the steps without the cards.
- Short desktop windows (≤820px tall): the cards are 116px tall, so the four steps still fit one window.

### Pricing
- Content: `home.pricing`. Three cards; the first is `recommended`, carries the "Recommended" pill, the inverted theme and the only button. Card heading reserves 3.6em so prices line up; German may need more.
- "How pricing works" panel below: three numbered steps.
- Phone: offers 2 and 3 fold (`OfferCard.tsx`, client). Number, timeline, title and price stay; a "Details" button (`aria-expanded`) opens the list and the "best if" line. From 561px the list is always shown and the button is hidden.

### FAQ
- Content: `home.faq`. `details/summary` items; the plus tile turns 45° and fills lime when open. Footer row: "Your question is not here?" and "Write to us".

### Closing
- Content: `home.closing`. Framed panel, centred: label, xl headline, a thin vertical line, lead, the logo tile "+" a dashed "You" tile (decorative, `aria-hidden`), primary button and "Write to us".

## Contact (client: form)

- Content: `contact`.
- Desktop: header row (h1 left, lead right), then two columns (5fr / 7fr). Left: booking card (dot-grid background, whole card is a link) and "Other ways to reach us". Right: the form.
- ≤900px: one column in the order booking card, form, channels. Form fields stay in two columns down to 561px; one column on phone. Channel label column 96px, 72px on phone.
- Form: Name and Work email required; Team size defaults to 11–50; topic chips are toggle buttons in a `fieldset`. Validation copy is in `contact.form.errors` (not drawn; show it under the field, linked with `aria-describedby`).
- Submit opens the visitor's email app; nothing is sent from the site (`mailtoHref` in `src/components/contact/ContactForm.tsx`):
  - To: `site.email`. Subject: `Process enquiry from {name}, {company}` (without ", {company}" when empty).
  - Body: the message, a blank line, then Name, Work email, Company, Team size, Topics, one per line ("not given" when empty). Labels are in `contact.form.mail`.
  - The link stays under 1,800 characters; a longer message is shortened with "…", the details always stay.
- After submit the form is replaced by a status panel (`role="status"`): lime envelope icon, "Your email app should be open now.", the reply note, "Nothing opened? Open the email again or write to …", and "Back to the form", which restores the form with the values still filled in.
- Channels, email, phone and company details live in `src/content/site.ts` (decision 20). A channel shows only once it is set there; the copy holds only the channel names.

## Blog (client: filters)

**Not linked at launch** (decision 17): no header, menu or footer link points here until there are real posts; the page is marked `noindex`.

- Content: `blog`.
- Filters: All, RAG, Automation, Engineering (44px pills, `aria-pressed`). The featured post shows for All and Automation.
- Featured post: desktop cover and text side by side (7fr / 5fr, cover at least 380px tall); tablet keeps that with the cover at 280px; phone stacks with a 16:10 cover.
- Post cards: desktop 3 columns with a 1.5 aspect cover; tablet rows (cover left, text right); phone stacked.
- Empty state: "No posts on this topic yet."
- Cover images are placeholders (`[COVER IMAGE]` on a ring pattern) until there are real posts.

## Legal

- Content: `legal`. Header: h1 and the last-updated line.
- `site.showImpressum` (decision 22): while false, the page is the privacy notice only. Title `legal.privacyOnly` ("Your data and privacy."), no Impressum section or list entry, sections numbered 01–03, no "Impressum" link in the footer, no phone or address in the search data. While true, the title is "Impressum and privacy." and the Impressum comes first (01–04). The canvas has the same switch as a Tweak on D-Legal ("Show Impressum").
- Desktop: "On this page" list on the left, article on the right. Smaller screens stack the list above the article.
- Impressum is a `dl` (label column then value; label above value on phone). The agents-and-data list uses lime tick icons.

## Not drawn

- 404 page: content in `notFound`; use the Legal page header layout.
- Blog post page: not designed yet; needed once real posts exist.
