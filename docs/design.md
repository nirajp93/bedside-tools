# How a tool looks: the design system

The design system is the owner's "bedside.tools" Design System artifact (live component previews, the full
tool map and the clinical workflow layer). This file is its working copy for builds. Values (colours, fonts,
radii) stay in `theme.js` and [standards.md](standards.md); teaching rules stay in [teaching.md](teaching.md).
This file adds how a page is **composed**, so seventy-odd tools stop sharing one generic card stack.

**Status.** Rules marked **[now]** apply to every new build and every redesign. Rules marked **[planned]**
need a site-wide change first (named in brackets); do not build them into a tool by hand.

## Principles

1. **The figure is the concept.** Each tool has one signature figure, its *hero*, that shows what is being
   taught and is also an input. Pick its archetype below; the tool map in the project assigns one per tool. **[now]**
2. **Open on a worked example, never an empty form.** The hero opens in a realistic state tagged `Example`
   (script tools: `Example wording`); the tag changes to `Your values` the moment one value is the user's. **[now]**
3. **Answer on top, teaching one tap away** (teaching.md). **[now]**
4. **Every claim wears its source.** On phones the evidence tiers sit in the card's `More`; at 1000 px and wider
   they move into an evidence column at the card's right edge (`.has-src` / `.res-src`, see `hyperkalemia`). **[now]**
5. **Colour means clinical state.** `--bad` act now, `--warn` act soon or caution, `--ok` in range or correct,
   each with a word. `--accent` means "tappable" and nothing else. **[now]**
6. **Link, don't repeat.** Doses live in the tool that owns them; exam findings link to the exam figure. **[now]**

## Composition: the order of a tool page [now]

1. Title and one-line purpose. A `Code mode` button sits beside the title on tools that have one.
2. Tab bar at the top: text tabs with an accent underline on the selected tab, never pills, never at the
   bottom. Up to five fit a phone; more scroll sideways (theme.js fades the edge). **[now for redesigned tools;
   the rest follow with their redesign]**
3. **Hero**, full width, in its `Example` state, with its zone scale and two to four labelled rows.
4. **Your patient**: only the inputs the hero does not already hold. The hero's controls are the patient's
   inputs; never give one value two controls. `Import labs` heads this block (see Lab import).
5. Result cards in order of urgency (teaching.md), each with short tier tags.
6. Footer (standards.md).

**Choices are pills, tabs are not.** Inputs and figure states use pills inside cards; navigation uses the tab bar.

## The Learn tab [now]

The Learn tab teaches the concept as one connected picture, aimed at the patient being seen. Reference: `hyperkalemia`.

1. **A map on top, not chapter pills.** Its shape follows the hero archetype: a causal chain for mechanisms, a
   sequence for scripts, the two-axis map for map tools. Each node opens a chapter; each treatment sits on the link
   it acts on.
2. **The patient's values on the nodes** (`K 7.2`, `Wide QRS`), from the tool's first tab; the map says
   `Example` while the page is on its example.
3. **Predict, then see.** A chapter opens with one question built from the tool's own Why, figure and data text,
   with a `Skip`. The answer marks right or not in words and colour and shows the one-line why; then the chapter's
   figure opens at the patient's state and `Go deeper` appears. No dose questions.
4. **Progress for this visit only**: a strip of marks that clears when the page closes. Nothing is stored.
5. **Trials as a timeline**: one line per trial, oldest first, the full card one tap away.
6. **The last node links to Practice.**

## Journal voice on reading surfaces [now]

Reading and doing look different on purpose. Learn chapters, Go deeper and trial cards are set like a review article;
Treat, inputs, result cards and code mode stay in Atkinson for scanning. Reference: `hyperkalemia` Learn.

- Chapter headings, body text, questions, answer lines, Go deeper and trial text in `var(--serif)` (Source Serif 4,
  from `theme.js`), about 16.5 px, line height 1.6. Labels, numbers, figure text and controls stay `--mono` / `--sans`.
- Figures are numbered by chapter (`Figure 3.`) with their existing line as the caption.
- Each chapter may carry a short numbered source list: a margin column at 1000 px and wider, a `Sources` button on
  phones. Notes restate a grade or source the tool already shows elsewhere (cards, More, footer); no new claim, and
  no note where there is no real source. Hidden until the chapter's question is answered.
- No cream backgrounds, terracotta accents or decorative rules: the journal voice is type and structure only.

## Example state [now]

A tool opens on a worked example tagged `Example`, filled into its inputs so every card and figure shows. The
first change of any kind (typing, ticking, a choice, Import labs, loading a practice case) clears every example
value before the change applies, so example and real values never mix. Code mode and the Learn map say
`example` while it is on.

## Hero archetypes [now]

| Archetype | Use when | Example |
|---|---|---|
| Mechanism slider | One continuous value drives the physiology | Potassium on the zone scale; preload on the Starling curve |
| Map | The patient is a point in a two-axis space | MCV × reticulocyte index; TSH × free T4 |
| Clock | Time is the axis | Treatment onset bars; anticoagulant hold calendar |
| Ladder | Care escalates in steps | ARDS support; ICP tiers; RASS |
| Body map | The question is *where* | Coronary territory; infection site |
| Equivalence | Converting one thing to another | Opioids; steroids; repletion |
| Script | The skill is a conversation or sequence | Family meeting: numbered steps, opening at the step most often done badly |
| Drill | Recognition under time | Strips, gases, trials |

Hero rules:
- Never tie together two values the evidence keeps apart (potassium and the ECG are separate inputs: at 6.5 or
  more the ECG is abnormal in only about two thirds).
- A hero built on a sign has a `Can hide it` row naming what masks or fakes it.
- Every hero row comes from the tool's engine and goes through the content audit; the hero states no number the
  engine does not hold.

## Components

- **Zone scale** (teaching.md "Sliders explain themselves"). Zones may name evidence instead of severity
  (`10 or less · LR 0.03`). A zone too narrow for its word gets a shorter word, never a clipped one. **[now]**
- **Guard.** `--warnbg` box with a mono uppercase word in `--warn` (`Check`, `Trap`, `Adjust`). The coloured
  left rule on a rounded box is retired for new work. **[now]**
- **Exam link.** Any exam finding named in a tool links to the figure that teaches it: dotted accent underline
  plus a small stethoscope icon, `href="/exam-<system>/#fig-<id>"`. theme.js opens the figure from the hash.
  Existing figure ids: cardiac `pulsus` `jvpwave` `moves`; pulmonary `club`; abdomen `shift` `castell`
  `aorta`; neuro `drift` `fields` `hit` `roots` `cord` `derm`. A finding with no figure yet links to its
  exam step (`/exam-cardiac/#jvp`). When the finding is also an input (pulsus from two cuff readings), put the
  link on the input label. **[now]**
- **Code mode.** A dark view of the same engine for resuscitation: the critical value large, a clock whose
  anchor the engine names (`Since calcium`), actions by time with `now` and `add-on` tags. It replaces the hero,
  inputs and cards under the title until the same button returns the full page. Only on tools marked *Code* in
  the tool map. A block with class `bt-dark` reads dark in either theme (`theme.js`). **[now]**
- **Lab import.** Paste results from the chart; values are read on the device, shown for confirmation, then
  filled into the tool's inputs. Names and numbers are discarded; nothing is stored or sent; no photos.
  A tool adds `data-lab-import` to the block that gets the button and `data-lab="<key>"` to each input
  (`data-lab="<key>@prev"` for a "last value" field). `theme.js` loads `/labs.js` on such pages; the keys and
  unit conversions are listed at the top of `labs.js`. Add it to every tool marked *Labs* in the tool map. **[now]**
- **Rounds list.** Design only. Not to be built until the owner has confirmed the institution's rules on
  patient data on personal devices and approved new privacy wording.

## Never

- An empty form as the first screen.
- Tabs styled as pills, or tabs at the bottom.
- A hero that could be swapped between two tools.
- Colour as decoration, or a state shown by colour alone.
- A paragraph where a figure with states would teach it.
- More than one disclosure per card.
- A dose restated from another tool instead of linked.
- Emoji, gradients, shadows, a second accent hue.
