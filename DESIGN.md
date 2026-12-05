---
name: bedside.tools
description: A white-coat pocket handbook for internal medicine residents, with a thumb-reach index, in black ink with one teal spot colour.
colors:
  spot-teal: "#00708A"
  spot-tint: "#E3F0F2"
  spot-ink: "#FFFFFF"
  paper: "#FFFFFF"
  page-tint: "#F6F8F8"
  ink: "#13191B"
  muted-ink: "#505A5D"
  hairline: "#DCE2E3"
  field-stroke: "#C2CBCD"
  fill: "#EEF2F2"
  state-bad: "#B3261E"
  state-bad-bg: "#FBEAE8"
  state-warn: "#9A3B00"
  state-warn-bg: "#FFF6EC"
  state-ok: "#2E7D32"
  state-ok-bg: "#EAF4EB"
  night-page: "#0E1314"
  night-paper: "#151B1D"
  night-ink: "#E9EEEE"
  night-muted: "#9DA9AB"
  night-hairline: "#263033"
  night-fill: "#1C2427"
  night-teal: "#62C3D6"
  night-tint: "#12313A"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  reading:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.12em"
  label-tab:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  xs: "2px"
  sm: "4px"
  ctl: "6px"
  card: "8px"
  sheet: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  row: "10px"
  md: "14px"
  gutter: "16px"
  stack: "22px"
components:
  search-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "52px"
    padding: "0 4px 0 14px"
  continue-entry:
    backgroundColor: "{colors.spot-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 4px 12px 14px"
  best-match:
    backgroundColor: "{colors.spot-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.sm}"
    padding: "14px 12px 14px 14px"
  rotation-switch:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "44px"
  rotation-switch-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  entry-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "10px 0"
    height: "48px"
  section-head:
    textColor: "{colors.spot-teal}"
    typography: "{typography.label}"
    padding: "0 0 6px"
  index-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    height: "52px"
  specialty-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "48px"
  specialty-cell-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-bar:
    backgroundColor: "{colors.page-tint}"
    textColor: "{colors.ink}"
    height: "48px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.ctl}"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    height: "48px"
---

# Design System: bedside.tools

## Overview

**Creative North Star: "The Pocket Handbook"**

bedside.tools is the reference a resident keeps in a white coat: one printed book with a thumb-reach index, set in near-black ink on white paper with a single teal spot colour. Entries are ruled lines in a table, not tiles in a grid; sections are announced by small teal mono capitals the way a handbook prints its running heads; the edge of the book carries a full-height index you can tap or drag along. The reader finds an entry by asking (the search field is the front door) or by thumbing the edge.

The system is dense but calm: 16 px body text, 44 px targets, hairlines instead of boxes, small square-ish corners (2 to 6 px on almost everything). Depth comes from rules and one pale tint, not from shadows. Dark mode is the same book under a night light: a blue-black page, soft ink that is never pure white, and a lighter teal.

This record is taken from the shipped shell (`theme.js`) and home page (`index.html`). The 75 tool pages share the palette, radii, navigation bar and search overlay, but their bodies have not yet moved into this world; they keep their earlier card layouts until converted.

**Key Characteristics:**
- One spot colour (teal) plus ink; no second accent hue.
- Ruled entries (1 px ink rule on top, hairlines between) instead of cards.
- 2 px ink rule under the wordmark and the navigation bar; 1.5 px ink stroke on controls.
- Serif only for the wordmark and long reading text; Atkinson sans for every entry and control; Atkinson mono caps for section heads and index tabs.
- Flat: no shadows except the floating Index button.
- Light and dark are equal citizens.

## Colors

Near-black ink on white paper, cool grey-teal neutrals, and one deep teal spot colour with its pale tint; clinical state colours sit outside the world and keep their earlier values.

### Primary
- **Handbook Teal** (spot-teal): the one spot colour. Thumb-index tabs, section heads, link text (Back, Cancel, "All for …"), the search field's focus stroke, the focus ring, the Continue and best-match arrows, the install icon tile.
- **Teal Wash** (spot-tint): the pale tint of the spot colour. Fills the Continue entry and the best-match result, highlights matched words (`mark`), text selection, and the search focus halo.
- **On-Teal White** (spot-ink): text and glyphs on a teal fill (the + tile).

### Neutral
- **Paper** (paper): the home page's ground and every control's fill. On tools it is the card surface.
- **Page Tint** (page-tint): the tool page ground, the navigation bar, and the browser `theme-color`.
- **Ink** (ink): text, every structural rule (wordmark rule, nav-bar rule, table top rule, control strokes), and the selected state of switches the Index button, and the current specialty in the index (ink fill, paper text).
- **Muted Ink** (muted-ink): one-line purposes under entry names, counts, hints, the search glyph, "Soon" tags.
- **Hairline** (hairline): rules between entries and around the search overlay's list.
- **Field Stroke** (field-stroke): the 1 px border of secondary pill-like buttons (the "try" suggestions).
- **Fill** (fill): subtle panels, the numbered step squares in the install sheet.

### Night (dark mode)
- **Night Page** (night-page) and **Night Paper** (night-paper): the blue-black page and its raised surface.
- **Night Ink** (night-ink): soft ink, never pure white. **Night Muted** (night-muted), **Night Hairline** (night-hairline), **Night Fill** (night-fill).
- **Night Teal** (night-teal) with **Night Wash** (night-tint): the spot colour and its tint under the night light; on a night-teal fill the text is night-page.

### Clinical state (unchanged by this world)
- **Bad** (state-bad / state-bad-bg): act now. **Warn** (state-warn / state-warn-bg): act soon or caution. **OK** (state-ok / state-ok-bg): in range or correct. Each always travels with a word. Dark values live in the `DARK` string in `theme.js`. Whether colour stays reserved for clinical state is an open decision (PRODUCT.md).

### Named Rules
**The One Spot Rule.** Ink plus one teal. A screen never introduces a second accent hue; emphasis is weight, ink fill, or the teal wash.

**The Ink-Selects Rule.** The selected state of any switch, segment or index tab is an ink fill with paper text, never a teal fill. Teal marks what can be tapped; ink marks where you are.

**The Shared Line Rule.** Every page declares the same eight-name light palette line (`--bg --card --ink --muted --line --accent --warn --warnbg`) and takes everything else, including all dark values, from `theme.js`. A page never names a colour of its own.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Times New Roman)
**Body Font:** Atkinson Hyperlegible Next (with system-ui)
**Label/Mono Font:** Atkinson Hyperlegible Mono (with ui-monospace, Menlo)

**Character:** A legibility face built for low vision carries every entry and control, so text reads at arm's length in glare; the serif is kept for the wordmark and long reading text, where it signals "book"; the mono caps act as the handbook's running heads.

All three faces are self-hosted from `/fonts/`. The type family is an open decision per PRODUCT.md; the names `--sans`, `--mono`, `--serif` mean a change in `theme.js` reaches every page.

### Hierarchy
- **Display** (Source Serif 4 700, 24 px, 28 px at 800 px and wider, tracking -0.015em): the bedside.tools wordmark only. In the tool navigation bar it is 18 px.
- **Headline** (700, 21 px, line height 1.25, -0.01em): the "All N tools, by specialty" divider and the best-match name.
- **Title** (700, 16 px, line height 1.3): entry names in the ruled table; the Continue name runs at 17 px.
- **Body** (400, 16 px, line height 1.5): page text and fields; the home search input is 17 px.
- **Body small** (400, 14 px, line height 1.4, muted ink): one-line purposes, hints. Never clamped: purposes wrap in full, because they carry clinical scope.
- **Reading** (Source Serif 4 400, 16 px, line height 1.6): trial cards and Learn chapters inside tools.
- **Label** (Mono 700, 13 px, 0.12em, uppercase, teal): section heads, with the count at right in the sans face (14 px, muted, lowercase, no tracking), e.g. "4 · 1 coming".
- **Label tab** (Mono 700, 12 px, 0.02em, uppercase): the specialty abbreviation on the Index button (WARD, CRIT, CARD …). Mono 12 px is also the "Soon" tag and the spec tag in rotation lists.

The shared scale in `theme.js` is `--fs-xs` 12, `--fs-sm` 13, `--fs-ui` 14, `--fs-md` 15, `--fs-base` 16, `--fs-lg` 18, `--fs-xl` 21, `--fs-2xl` 26, `--fs-num` 30 px.

### Named Rules
**The Twelve Floor Rule.** Nothing is set under 12 px, in either theme.

**The Serif Is For Reading Rule.** Source Serif 4 appears in the wordmark and in long reading text only; never on a control, an entry name, or a number.

## Layout

A single column, 960 px maximum, 16 px side gutter, phones first at 390 px. The home page stacks its blocks with a 22 px gap: wordmark row, search field (14 px below), Continue, rotation switch, the rotation's first eight entries, then every specialty as its own ruled section.

At 800 px and wider the entry table becomes two columns (name at 19rem, purpose beside it). The Index button floats 16 px from the bottom-right corner (above the safe area) on the home view only; search results and the rotation list hide it, and the page keeps 84 px of room below so the last entry clears it.

Entries are 48 px minimum with 10 px vertical padding. The tool navigation bar is 48 px, sticky, centred to 1120 px; tools offset their own sticky rows with `top: var(--bt-bar)`.

## Elevation & Depth

Flat. Depth is carried by rules and tint: a 2 px ink rule closes the header and the navigation bar, a 1 px ink rule opens each table, hairlines separate entries, and the teal wash lifts Continue and the best match off the page. Modal sheets and the search overlay sit over a scrim (`--scrim`), not a shadow.

### Shadow Vocabulary
- **Index button** (`box-shadow: 0 6px 18px rgba(0,0,0,.18)`): the only element that floats over the page.

### Named Rules
**The Ruled-Not-Boxed Rule.** Group with a rule, not a box. A new list is a ruled table (ink rule on top, hairlines between), never a grid of cards.

## Shapes

Small, nearly square corners. Controls and fields use 6 px (`--r-ctl`); Continue, best match and icon tiles 4 px (`--r-sm`); highlight marks 2 px; the install sheet's top 12 px (`--r-sheet`). Thumb tabs round only their inner (left) corners so they read as tabs cut into the page edge. Controls are stroked in ink at 1.5 px; table rules are 1 px; header rules 2 px. The full scale is `--r-xs` 2, `--r-sm` 4, `--r-ctl` 6, `--r-card` 8, `--r-sheet` 12, `--r-pill` 999 px.

## Components

### Search field
The front door. 52 px tall, paper fill, 1.5 px ink stroke, 6 px corners, a muted magnifier at left, 17 px input. Focus turns the stroke teal and adds a 3 px teal-wash halo. A 44 px clear button appears once there is text. The same field, 46 px, heads the search overlay on every tool.

### Ruled entry table
The core list. A 1 px ink rule on top; each entry is a full-width link, 48 px minimum, name in bold title type, one-line purpose in muted body-small beside it (two columns) or below it (stacked, in search results). Hover underlines the name and turns it teal. An entry not built yet shows its name in muted 500 with a mono "Soon" tag and is not a link.

### Section head
Teal mono caps at 13 px with 0.12em tracking, count at the right in muted sans ("4 · 1 coming"; counts name live tools only). Sits directly on the table's ink rule.

### Continue entry and best match
Both are the teal wash at 4 px corners with no stroke, a bold name, a muted line under it, and a teal arrow at right. Continue (60 px minimum) carries a 44 px muted dismiss button; the best match uses the 21 px headline name.

### Rotation switch
Four equal cells (Wards, Nights, ICU, Clinic) inside one 1.5 px ink stroke at 6 px corners, divided by 1.5 px ink rules, 44 px tall, 15 px semibold. The pressed cell is ink with paper text. The home footer's Auto / Light / Dark control is the same component.

### Buttons
- **Primary:** ink fill, paper text, 48 px, 6 px corners, 15 px semibold.
- **Secondary:** paper fill, 1.5 px ink stroke, ink text, same size.
- **Text link action:** teal, 15 px semibold, underlined on hover ("All for wards", "Home", Back, Cancel).

### Navigation bar (every tool)
48 px sticky bar on the page tint, closed by a 2 px ink rule. Left: a teal "Back" with a chevron. Then the serif wordmark at 18 px behind a 22 px teal tile carrying a white +. Once the tool's heading scrolls away, the tool name fades in at the right in 12 px mono muted (tap: back to top). Far right: a 44 px search button that opens the overlay.

### Search overlay
Full screen on phones, a 680 px sheet with 12 px corners and a hairline border at 720 px and wider, over the scrim. The sticky top holds the field and a teal Cancel; results follow the home page's pattern (teal-wash best match, teal mono section head, ruled rows with muted chevrons) and end with the privacy line.

### Index (signature)
The handbook's index, in reach of the thumb. An ink Index button sits at the bottom edge; it names the specialty on screen in mono caps (CRIT, CARD …) once the reader is in the specialty list. Tapping it opens a bottom sheet of every specialty in handbook order, two columns of 48 px cells with the live tool count, the current one in ink; tap one to jump there. The same cells sit on the page under "All N tools, by specialty" (three columns at 800 px and wider). It replaced a full-height strip of tabs on the right edge (2026-12-05): the top tabs were out of a thumb's reach, it suited only the right hand, and it took 56 px from every line.

## Do's and Don'ts

### Do:
- **Do** take every colour from the shared names; declare only the eight-name light line and let `theme.js` supply the rest and the whole dark palette.
- **Do** list things as a ruled table: 1 px ink rule on top, hairlines between, 48 px rows.
- **Do** mark the selected or current item with an ink fill and paper text.
- **Do** head a section with teal mono caps at 13 px, 0.12em, with its count at right.
- **Do** stroke controls in ink at 1.5 px with 6 px corners, and keep every target at least 44 px.
- **Do** use the type and radius names (`--fs-*`, `--r-*`) from `theme.js`.
- **Do** keep a clinical state colour paired with its word.

### Don't:
- **Don't** build a grid of calculator tiles or cards on the home page or in lists.
- **Don't** add a second accent hue, a decorative gradient fill, or emoji (the edge fade on a sideways tab row is a mask, not a fill).
- **Don't** use shadows for depth; the floating Index button is the only shadow.
- **Don't** set the serif on controls, entry names or numbers.
- **Don't** set any text under 12 px.
- **Don't** use pure white text in dark mode; night ink is the lightest text.
- **Don't** name a font or a raw colour inside a page.

## Status and conflicts

- `docs/design.md` still describes the earlier look in places: its corner table lists `--r-sm` 8, `--r-ctl` 10, `--r-card` 14, `--r-sheet` 20 px (shipped: 4, 6, 8, 12); it bans all shadows (the scrub label has one); and it reserves `--accent` for "tappable and nothing else" (section heads here are teal and not tappable). The colour-as-clinical-state rule is open per PRODUCT.md; the owner decides which stands, then both files are brought into line.
- Open per PRODUCT.md: the type family, the colour-as-clinical-state rule, and the + mark (the teal tile with a white + in the nav bar, favicon and install row).
- Home-screen PNG icons in `icons/` still carry the old blue mark.
- Tool bodies have not migrated to this world; only palette, radii, navigation bar and search overlay reach them so far.
