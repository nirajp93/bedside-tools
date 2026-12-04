# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Internal medicine residents first: interns and residents on wards, nights, ICU and clinic, usually on a phone,
often one-handed and mid-task (a page, a pre-round, a family meeting). Medical students and attendings use the
site too, but residents' needs decide trade-offs (confirmed 2026-12-04).

## Product Purpose
Single-page clinical tools that serve the shift and teach at the same time: enter what is in front of you, get
the answer and the action on top, and learn why one tap below. Success is a resident reaching the right action
fast and safely, and understanding the physiology well enough to need the tool less over time.

## Positioning
One page per clinical problem that is both a bedside calculator and a teaching text, from the same engine and
the same audited sources: every diagram, result card and trial card agrees, and each dose or threshold is
checked against its primary source before it ships. It works offline as an installable app, makes no network
request beyond its own files, and stores nothing the user enters.

## Operating Context
- Phones first (390 px is the reference width); also projected on rounds and used at a desktop.
- Hospital conditions: weak or no signal, interruptions, glare, night shifts (dark mode matters).
- Organised by rotation (Wards, Nights, ICU, Clinic) and by specialty; a question can be asked from any page
  and lands on the tool or section that answers it.
- 75 live tools plus a home page; tools are self-contained HTML with inline CSS and JS, no build step.

## Capabilities and Constraints
- Static site on GitHub Pages; offline via a service worker; installable PWA.
- No analytics, accounts, outside fonts or third-party requests; no author-identifying information anywhere.
- Shared settings live in `theme.js` (colours, fonts, navigation bar, footer, search button) and `sw.js`;
  tools must not carry their own theme, font, dark-mode or offline code.
- Teaching structure is product truth (docs/teaching.md): answer on top, one "Why:" line, one "More", figure
  chips, a Learn tab, a narrowing workup, trial cards.
- Every tool goes through a decision table, an independent content audit against primary sources, a design
  audit, and owner approval of a final preview. Changes land by pull request; the owner merges.
- Proprietary references (UpToDate, Sanford, CredibleMeds) are summarised and cited, never copied.
- The home page's main job is asking a question (search is the front door); picking a tool by rotation and
  continuing where you were come second (confirmed 2026-12-04).
- Open (asked 2026-12-04, not made binding): the type family and the + mark. Light and dark are both
  first-class (binding).

## Brand Commitments
- Name: bedside.tools (domain bedside.tools).
- Voice: plain clinical English, short sentences, numbers with units, evidence tier named; no hype.
- Must not read as a startup or SaaS product (marketing gloss, hero banners, "get started") nor as the
  hospital EHR (dense grey enterprise UI, tiny type, tabs everywhere) (confirmed 2026-12-04).
- Colour means clinical state (binding, confirmed 2026-12-04): red, amber and green mean act now, check, and in
  range, always with a word; colour is never the only signal, and the accent never marks a state.
- Footer carries the education-only disclaimer, Last reviewed date, sources and the exact privacy line.

## Evidence on Hand
- 75 live tools, 349 landmark-trial flashcards, 40 lab drills and 12 ECG drills, 10 CCS cases.
- Licensed figure plates and photos in `media/<slug>/` (54 folders), with credits in each tool.
- No testimonials, usage numbers or endorsements exist; do not invent any.

## Product Principles
1. Answer and action first; teaching one tap away, never in the way.
2. Safety over speed: never a confident answer from a blank, implausible or ambiguous input.
3. One source of truth: every surface of a tool comes from the same engine and the same audited sources.
4. Works anywhere: offline, one hand, bright or dark, slow phone.
5. Private by construction: nothing entered leaves the device.

## Accessibility & Inclusion
Readable at arm's length and in glare: body text 16 px, nothing under 12 px, 44 px targets, contrast at
least 4.5:1 in light and dark, colour never the only signal, works with reduced motion and screen readers.
Real photos include darker skin where available.
