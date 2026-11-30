---
name: Mohammed Sarim
description: A portfolio drawn as a scientific figure; papers and systems plotted in one space.
colors:
  paper: "#fbfbf9"
  panel-white: "#ffffff"
  ink: "#14131a"
  ink-secondary: "#4f4d58"
  ink-tertiary: "#67656f"
  rule: "#dcdad3"
  grid: "#ebe9e3"
  hover-wash: "#f2f1ec"
  viridis-research: "#440154"
  viridis-mid: "#31688e"
  viridis-system: "#35b779"
  viridis-lime: "#b5de2b"
  error: "#9b1c2c"
  paper-dark: "#0f0e13"
  panel-dark: "#17161c"
  ink-dark: "#ecebe6"
  ink-secondary-dark: "#b3b1ba"
  ink-tertiary-dark: "#908e98"
  rule-dark: "#2a2931"
  grid-dark: "#1d1c23"
  hover-wash-dark: "#18171e"
  research-dark: "#b49bea"
  mid-dark: "#5fb0d0"
  error-dark: "#ff8f8f"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8.2vw, 7.25rem)"
    fontWeight: 650
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 2.2vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  paper-title:
    fontFamily: "STIX Two Text, Times New Roman, serif"
    fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "ss01"
  label:
    fontFamily: "Fragment Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  hairline: "2px"
  round: "50%"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(5rem, 11vw, 9.5rem)"
  row: "clamp(1.5rem, 3vw, 2.25rem)"
  max-width: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.hairline}"
    padding: "0.95rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.viridis-research}"
    textColor: "{colors.paper}"
  nav-cv:
    textColor: "{colors.ink}"
    rounded: "{rounded.hairline}"
    padding: "0.3rem 0.7rem"
  nav-cv-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  subfigure-toggle:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "0.35rem 0.3rem"
  subfigure-toggle-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  theme-toggle:
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "2.1rem"
  input-field:
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "0.55rem 0"
  index-row-hover:
    backgroundColor: "{colors.hover-wash}"
    textColor: "{colors.ink}"
---

# Design System: Mohammed Sarim

## Overview

**Creative North Star: "Fig. 1"**

The whole site is a figure in a paper. White figure ground, ink text, hairline axes and rules that double as the page grid, and exactly one colour scale: viridis, which encodes where a thing sits between research and shipped systems. Nothing on the page is decorated; everything is labelled. Screenshots are numbered figures, papers are a numbered reference list, years and stacks are set in mono like tick labels.

Density is that of a well-set journal page: generous section spacing, narrow reading measures, long horizontal hairlines separating rows instead of boxes containing them. Hierarchy comes from scale and weight of one grotesk, with a serif reserved for paper titles so they read in a journal's voice. Dark mode is the same figure printed for a screen at night: paper and ink swap, viridis stays.

**Key Characteristics:**
- One plotted hero: a scatter of works on two labelled topic axes, with a caption bar that is the primary action surface.
- Viridis is the only colour, and it carries meaning (violet = research, green = systems).
- Hairline rules (1px) divide; nothing is carded or shadowed.
- Every image is a numbered figure with a "Fig. n." bold-labelled caption.
- Mono is for data only: ticks, years, venues, stacks, counts.

## Colors

A neutral ink-on-paper ground with a single scientific colour scale that encodes meaning rather than decorating.

### Primary
- **Research Violet** (viridis-research): the research end of the scale. Link hover, paper reference numbers `[n]` and venues, primary-button hover, the deepest plot points. In dark mode it lifts to **Lavender Research** (research-dark) to stay legible.
- **Signal Teal-Blue** (viridis-mid): the middle of the scale. Link underline colour, focus outlines, focused input underline. Lifts to **Sky Teal** (mid-dark) in dark mode.

### Secondary
- **Systems Green** (viridis-system): the shipped-systems end. Used only as the small filled dot that marks a live state: before each featured system title, the "Now" row in About, and the current step in Path.
- **Viridis Lime** (viridis-lime): the far end of the scale; text selection background and the greenest plot points. Never used for text.

### Neutral
- **Figure Paper** (paper) / **Night Paper** (paper-dark): page ground.
- **Panel White** (panel-white) / **Night Panel** (panel-dark): screenshot frames only, so captures sit on a plate slightly lifted from the paper.
- **Ink** (ink) / **Night Ink** (ink-dark): headings, emphasised text, axes, the heavy rule under section heads, primary button fill.
- **Ink Secondary** (ink-secondary): body prose, captions, nav links.
- **Ink Tertiary** (ink-tertiary): mono metadata, ticks, footer, input underline at rest.
- **Rule** (rule): row dividers, frame borders, theme-toggle ring.
- **Grid** (grid): plot gridlines only.
- **Hover Wash** (hover-wash): row background on index-list hover.
- **Error Red** (error / error-dark): invalid fields and form error status only.

### Named Rules
**The Colour Is Data Rule.** Viridis is the only hue on the page and each stop means a position on the research-to-systems axis. Violet marks research objects, green marks live or shipped things. Never use a viridis stop as decoration, and never introduce a second hue family.

**The Same Figure At Night Rule.** Dark mode swaps the neutral tokens and lifts violet and teal for contrast; the scale's meaning does not change. Every surface is themed through the custom properties, never with per-component dark overrides.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Schibsted Grotesk, stylistic set ss01
**Paper Font:** STIX Two Text (with Times New Roman)
**Label/Mono Font:** Fragment Mono (with ui-monospace, Consolas)

**Character:** A tight, confident grotesk does all the talking, set with strong negative tracking at large sizes like a figure title. The serif appears only where a journal would use it, and mono appears only where a plot would.

### Hierarchy
- **Display** (650, clamp 2.75 to 7.25rem, line-height 0.9, -0.045em): the name as figure title. One per page.
- **Headline** (600, clamp 2 to 3.5rem, 1.02, -0.035em): section heads, sitting on a heavy ink rule.
- **Title** (600, clamp 1.3 to 1.9rem, about 1.15 to 1.2): featured system names, Path roles, Toolbox terms, the "Everything else" sub-head.
- **Paper Title** (STIX Two Text 500, clamp 1.3 to 1.75rem, 1.25, max 40ch): paper titles in the reference list and in the plot caption when a paper is focused.
- **Body** (400, 1.0625rem, 1.6): prose in Ink Secondary, measure 60 to 65ch.
- **Label** (Fragment Mono 400, 0.78 to 0.95rem): ticks, axis labels, years, venues, tech stacks, counts, the iteration counter. Tabular numerals wherever numbers align.

### Named Rules
**The Journal Voice Rule.** The serif is reserved for the titles of published papers. Systems, roles and sections never use it.

**The Mono Is A Measurement Rule.** Mono sets data (dates, venues, stacks, coordinates, counts), never sentences, headings or labels-above-headings.

## Layout

A single column of full-width sections inside a 1320px container with a fluid side gutter (clamp 16 to 48px). Sections are spaced by a large fluid step (clamp 5 to 9.5rem). Each section opens with a head row: headline left, a one-line ink-secondary summary right, baseline-aligned, with a 1px ink rule beneath.

Content inside sections is a two-column 4:8 or 7:5 grid of rows divided by 1px rules: About (heading / prose), Toolbox (term / list), Path (year / role), featured systems (figure / text, alternating sides), contact (5:7 intro / form). The papers list uses a 4.5rem number column. The "Everything else" index is a three-column row (name / description / stack, right-aligned mono).

The hero fills the first viewport: name and lede top-left, the portrait as Fig. 0 top-right, then the plot stretching to fill the remaining height, then the caption bar.

Responsive: at 900px every two-column grid stacks to one column and the alternating figure order resets. At 640px the nav wraps below the mark and scrolls horizontally, the portrait shrinks to 104px beside the lede, and the reference number sits above its paper. On narrow plots work labels hide until a point is focused.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is conveyed by tone and line: screenshots sit on a Panel White plate inside a 1px rule; the sticky header separates with a 94% paper tint and a bottom rule; focus and selection are carried by outline, scale and dimming. In the plot, a selected point scales 1.4x and the rest fade to 30% opacity, with dashed ink edges to its nearest neighbours.

### Named Rules
**The Hairline Not Box Rule.** Structure is drawn with 1px horizontal rules: ink under section heads and above the caption and index, Rule grey between rows. Never wrap content in shadowed or filled cards.

## Shapes

Square by default. Interactive controls take a barely-there 2px corner; inputs are a single underline with no corners at all. The only round forms are data marks: plot points, the Systems Green status dots and the circular theme toggle. Images are square-cornered; the portrait is a 1:1 crop in a 1px ink frame, screenshots a 16:10 frame with contained images.

## Components

### Buttons
Plain, ink-filled, typographic.
- **Shape:** 2px corner (rounded.hairline).
- **Primary:** Ink fill, Paper text, Schibsted 600 at 1rem, 0.95rem by 1.6rem padding. Used for "Send message".
- **Hover / Focus:** fill shifts to Research Violet over 0.18s; focus shows the global 2px Signal Teal outline at 3px offset. Disabled drops to 55% opacity with a progress cursor.
- **Outline (CV link):** 1px ink border, ink text; inverts to ink fill on hover.

### Subfigure Toggles
Mono `(a) (b) (c)` labels inside a figure caption that switch the screenshot shown. Transparent at rest, a Rule border on hover, Ink fill with Paper text when pressed (aria-pressed).

### Figure Frames and Captions
Screenshots sit in a 16:10 Panel White frame with a 1px Rule border, image contained. The caption beneath starts with a bold "Fig. n." label in Ink, then Ink Secondary text at 0.9rem.

### Inputs / Fields
- **Style:** transparent background, no box, a single 1px Ink Tertiary bottom border, 0.55rem vertical padding, label above at 0.9rem weight 500.
- **Focus:** underline turns Signal Teal and thickens to 2px via a 1px box-shadow.
- **Error:** underline turns Error Red; status text below in Error Red.

### Navigation
Sticky header, mark left (weight 650, -0.02em), inline links right in Ink Secondary at 0.94rem, brightening to Ink on hover. The CV outline button and a round 2.1rem theme toggle (moon/sun line icons, Rule ring, Ink ring on hover) close the row. On phones the nav wraps under the mark and scrolls sideways.

### Reference List (Papers)
Numbered `[n]` in Research Violet mono beside each entry; serif title; mono meta line with the venue in Research Violet; summary in Ink Secondary; action links underneath. Pending papers show a mono "In press" note instead of a link.

### Work Index
Full-width rows between rules; bold name, description and right-aligned mono stack. The whole row is the link: hover washes the background and turns the name Research Violet.

### Fig. 1 Plot (signature)
An SVG scatter of the works on two labelled axes (mono ticks, z1 and z2 axis labels), gridlines in Grid, axes in Ink. Points are 9px circles filled by their x position on a nine-stop viridis ramp, with a 1px edge (Ink in light mode, Night Paper in dark). Focus, hover or tap lights one point, draws dashed ink edges to its nearest neighbours, dims the rest and writes the caption bar below (mono kind line, title, links). The caption bar sits on a 1px ink rule and reserves its height so it never shifts layout.

### Status Dot
A 0.5 to 0.55em Systems Green circle with a 1px edge, inline before a label, meaning "live" or "current": featured system titles, the About "Now" row, the current Path step.

## Do's and Don'ts

### Do:
- **Do** label every image as a numbered figure with a bold "Fig. n." caption, and keep figure numbering sequential down the page.
- **Do** let colour mean position on the research-to-systems scale: violet for papers and research actions, green dots for live or current things.
- **Do** divide content with 1px rules (ink under section heads, Rule grey between rows) and lay rows on the 4:8 or 7:5 two-column grid.
- **Do** set dates, venues, stacks and counts in Fragment Mono with tabular numerals.
- **Do** theme only through the custom properties, so dark mode stays a swap of paper and ink.
- **Do** keep prose to a 60 to 65ch measure in Ink Secondary.

### Don't:
- **Don't** introduce a second hue family, gradients, or viridis stops used as decoration.
- **Don't** use shadows or filled cards; depth is plate, rule and dimming only.
- **Don't** set a paper title in the grotesk, or anything other than a paper title in the serif.
- **Don't** set sentences or headings in mono, or put small mono labels above headings.
- **Don't** round corners beyond 2px on controls; circles are reserved for data marks and the theme toggle.
