# Standards for every tool

Checked automatically where marked **[checked]** (see [checks.md](checks.md)); the rest are checked in the
design and content audits ([workflow.md](workflow.md)).

## One page, no build

- One self-contained `<slug>/index.html`: inline CSS and JS, no build step, no framework. **[checked: size]**
  Page budget: warning over 200 KB, error over 300 KB.
- The only outside file a tool loads is the site's `/theme.js`, plus its own plates in `/media/<slug>/`
  if it has any. **[checked]**

## Site-wide settings live in theme.js, never in a tool

1. `<script src="/theme.js"></script>` in `<head>`, before the first `<style>`. **[checked]**
2. Light colours declared once on `:root`, exactly these names and values (order free): **[checked]**
   `--bg:#F6F8F8; --card:#FFFFFF; --ink:#13191B; --muted:#505A5D; --line:#DCE2E3; --accent:#00708A; --warn:#9A3B00; --warnbg:#FFF6EC`.
   `theme.js` supplies `--accent-ink` and every dark value, plus the extra names it lists at its top
   (`--fill`, `--ok`/`--okbg`, `--bad`/`--badbg`, `--scrim`, the `--ecg-*` and `--hrt-*` sets).
3. Use only those names for colour everywhere else: no `#fff`, `white`, `black`, hex, `rgb()` or `hsl()` in
   rules, inline styles, SVG fills or JS. `var(--card)` for input and button backgrounds, `var(--accent-ink)`
   for text on accent, `currentColor` for icons. A colour the list lacks goes into `theme.js` (light and dark)
   in the same pull request, not into the tool. **[checked: hardcoded colours, undefined names]**
4. No theme code: no `prefers-color-scheme`, no theme `localStorage`, no toggle. `theme.js` adds the
   Auto / Light / Dark control to the end of the tool's `<footer>`, so every tool needs a `<footer>`. **[checked]**
5. Any new site-wide setting (text size, units) goes in `theme.js`, so one change reaches every tool. The
   Science / Patient explanation switch is one: a tool only marks content `data-v="sci"` / `data-v="pt"` and
   places `<div data-voice-switch></div>` (see teaching.md).

## Fonts

`theme.js` loads Atkinson Hyperlegible Next (text) and Atkinson Hyperlegible Mono (labels, numbers) from
`/fonts/` and defines `--sans` and `--mono`. It also loads Source Serif 4 and defines `--serif`, used only on
reading surfaces (Learn chapters, Go deeper, trial cards; see design.md, Journal voice) and for the
bedside.tools wordmark (home page and navigation bar), never on Treat, inputs, result cards. A tool writes `font-family:var(--sans)` on `body` and
`var(--mono)` for labels and numbers, including SVG text (as a `style`, not an attribute). It never names a
font, declares `--sans`/`--mono`, adds `@font-face`, or links a font service. **[checked]** Characters outside
the Latin subset (≥ ≤ → Δ β, subscripts) fall back to the system font; that is expected.

## Installable and offline

`theme.js` adds the manifest and icons and registers `/sw.js`; the home page saves every `live: true` tool.
A tool adds nothing for this and must work with no connection after one load. **[checked: offline pass]**
When a newer copy of an open page arrives after the reader has started using it, `theme.js` shows an
"This page has been updated · Reload" bar instead of waiting silently for the next visit.

## Number entry

`theme.js` makes typed numbers safe on every page; a tool reads `box.value` as usual and adds no code of its own.
A decimal comma in a decimal or numeric box reads as a point ("6,5" is 6.5); a comma before exactly three digits
("1,200") is a thousands separator. A `data-lab` box holding a typed value outside that lab's plausible range (the
range in `labs.js`) reads as blank, so the tool shows its "enter a value" state, and the box says "Check this
value" with the range. So every box that takes a lab value should carry its `data-lab` key, even on a tool with no
Import labs button. Never parse a value with `parseInt` on a decimal field. **[checked: page check]**

## Design

- Match the site look (design.md, the pocket handbook; tokens in `/DESIGN.md`). Cards with 1px borders and
  `var(--r-card)` corners until a tool moves onto ruled entries. No emoji, no gradients. **[checked: emoji]**
- Type sizes and corner radii only from the `--fs-*` and `--r-*` names (design.md, Type and shape); nothing under
  12 px; `<html data-ds="2">`. **[checked: design-system, type-scale, radius-scale, shared-component]**
- 44 px touch targets. **[checked: warning]**
- Works at phone width (390 px) with no sideways scroll, and at desktop width (including ~1100 px).
  **[checked]**
- Readable in light and dark. **[screenshots on every pull request]**

## Header and footer

- Header: `<a class="back" href="/">← bedside.tools</a>`, the tool name, a one-line purpose. **[checked: link]**
  `theme.js` replaces that link with the site's navigation bar, which stays at the top of every tool: Back
  (one step: the previous tab, then the previous page), the bedside.tools mark (home), and the tool's name
  once the heading has scrolled away (tap: back to the top). The link stays in the page for when scripts are
  off. A tool builds no navigation of its own.
- Tabs: the main tab row is `role="tablist"` holding `role="tab"` buttons with `aria-selected`. `theme.js`
  relies on that to make each tab change one Back step and to fade the edge of a row that scrolls sideways.
- Sticky elements: `top:var(--bt-bar,0px)` (or `calc(var(--bt-bar,0px) + Npx)`), never `top:0`, so they sit
  under the navigation bar. Keep `z-index` under 10 for sticky rows; sheets and their scrims are 20 or more.
- Taps: `theme.js` gives every control its pressed state, removes the double-tap wait, and keeps fields at
  16 px on phones (a smaller field makes a phone zoom the page). A tool adds no `:active` or tap-highlight
  rules. Controls are real `<button>`, `<a>`, `<summary>`, `<select>`, `<input>` or `<label>` elements.
- Footer, as plain paragraphs (theme.js collapses them into one "Disclaimers and sources" dropdown; do not
  build a dropdown in the tool): **[checked]**
  - `For education only. Not a substitute for clinical judgment.`
  - `Last reviewed: <date>`
  - Sources: each named guideline or trial with its year; show each recommendation's evidence tier
    (guideline class/level, or "expert practice").
  - Privacy, exactly:
    `Privacy: everything runs in your browser. Nothing you enter is sent anywhere or stored, and there are no analytics. Do not enter names, record numbers, or dates of birth.`
    (The older wording with "only your light/dark choice is saved on this device" was dropped by the owner;
    do not use it.)

## Privacy

Everything runs in the browser. Nothing entered is sent or stored beyond the page session; no analytics.
Never ask for a name, record number or date of birth. A future "save for later" list is phone-only, stores the
topic name and date on the device only, has no accounts or sync, and requires updating the privacy wording.
`theme.js` sets a Content-Security-Policy on every page (self only; inline script and style allowed; images and
media also from `data:` and `blob:`), so the browser itself refuses any request to another site. A tool that seems
to need an outside source needs a change to the rule here first, never a change to the policy in one tool.

## Lab import

A tool whose inputs are lab values marks the block that gets the button with `data-lab-import` and each such
input with `data-lab="<key>"` (keys and units at the top of `labs.js`; `@prev` for a previous-value field). It
writes no parsing code: `theme.js` loads `/labs.js`, which fills the inputs in the same tab panel and fires
`input` and `change` so the tool recalculates. Values arrive in the site's US units.
Choose the key that matches the field exactly: `ph_a` and `pco2_a` for fields labelled arterial or PaCO2 (filled only
from a gas not marked venous), `ph` and `pco2` where a venous gas is acceptable; urine fields use the urine keys
(`una`, `uk`, `ucl`, `uosm`, `ucr`, `uun`, `uca`, `uglu`, `uacr`), which a serum line never fills. Do not map a field
whose meaning a pasted value could miss: a corrected, baseline, earlier or time-specific value, a calculated value
(CrCl), an assay-specific value (troponin), or a field whose unit the user chooses.

## Search (every page)

The site has one question search, reachable from every page: the bar on the home page, and the search button at
the right of the navigation bar on every tool (added by `theme.js`; a tool adds nothing for it). Both use
`/search.js`, which holds the `TOOLS` list and the matching, runs on the device, and is kept offline by `/sw.js`.

Every tool must be findable by the questions people ask about it:

- Give each major section or input group an `id`.
- Its `TOOLS` entry in `search.js` lists `sections` as `[label, anchor id, question words]`, and `keys` for the
  tool as a whole. Question words are how people ask: synonyms, brand and generic drug names, abbreviations, the
  problem in plain words ("how fast", "too high"). Only list what the section really covers.
- Every anchor listed must exist once the page has run, before any input. **[checked in the browser]**
- Before opening the pull request, ask the search five real questions the tool answers, in your own words, and
  confirm the tool (or the right section) comes first; add question words until it does. List the questions in
  the pull request. New abbreviations or phrasings that apply site-wide go in `ALIAS` or `words()` in `search.js`.

## No author information

Nowhere in a served file: header, footer, metadata, comments, alt text. **[checked]**

## Clinical content

- Build to national guidelines. Anything hospital-specific (formulary, protocol numbers, antibiogram) goes in
  a labelled "adjust to your institution" note.
- Safety guards are prominent and on by default (correction-rate limits, potassium-before-insulin gates,
  cross-tolerance dose reductions).
- Practice tab with 5–10 cases where it fits, run through the same engine as the calculator.
- Reuse shapes: score calculator, decision engine, fluid/lab interpreter, card deck, case drill. Copy the
  structure of an existing tool of the same shape rather than inventing one.
- Do not copy proprietary tables or databases; summarise activity and cite.

## Bringing an older tool up to standard

Add the `/theme.js` line, replace hardcoded colours with the shared names, remove its theme code, update the
privacy wording, check light and dark. Do not change clinical content while doing it.
