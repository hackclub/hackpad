---
name: Hackpad
description: A maker's notebook for teens designing their first macropad.
colors:
  highlighter-green: "#4ade80"
  highlighter-green-deep: "#22c55e"
  highlighter-green-soft: "#bbf7d0"
  marker-red: "#ef4444"
  marker-red-deep: "#dc2626"
  ink-link: "#155e75"
  ink-link-bright: "#0891b2"
  outline-black: "#000000"
  ink: "#020617"
  pencil: "#475569"
  graphite: "#64748b"
  faint-rule: "#cbd5e1"
  paper: "#ffffff"
  paper-gray: "#f1f5f9"
  paper-light: "#f8fafc"
  night-desk: "#0f172a"
typography:
  display:
    fontFamily: "Ubuntu Mono, monospace"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
  headline:
    fontFamily: "Ubuntu Mono, monospace"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
  title:
    fontFamily: "Ubuntu Mono, monospace"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Poppins, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Poppins, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  sm: "2px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  grid: "75px"
components:
  button-primary:
    backgroundColor: "{colors.marker-red}"
    textColor: "{colors.paper-light}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  button-primary-hover:
    backgroundColor: "{colors.marker-red-deep}"
  button-action:
    backgroundColor: "{colors.highlighter-green}"
    textColor: "{colors.outline-black}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  button-action-hover:
    backgroundColor: "{colors.highlighter-green-deep}"
  wordmark-badge:
    backgroundColor: "{colors.highlighter-green}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  sticker:
    backgroundColor: "{colors.highlighter-green-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 8px"
  input-text:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  card-gallery:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "16px"
  nav-link:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  nav-link-hover:
    backgroundColor: "#e2e8f0"
    textColor: "{colors.ink-link}"
---

# Design System: Hackpad

## Overview

**Creative North Star: "The Maker's Notebook"**

Hackpad looks like a teen's hardware sketchbook left open on a workbench. Pages sit on graph paper (a faint 75px grid). Things are boxed in with thick pen strokes, process photos are taped in behind dashed outlines, and a "v6!" sticker is slapped on at an angle. It should feel made by people like the visitor, not presented to them. Every surface says "you can make this too."

The system has two volumes. **Landing and marketing pages are loud**: chunky 4px black outlines, flat highlighter fills, big monospace type, stickers. **Reading pages (docs, guides, gallery chrome) are quiet**: thin, soft gray rules and readable Poppins prose, so the instructions lead and the notebook character stays in the details (the green wordmark badge, dashed dividers, the flag).

Components are chunky and tactile, like keycaps or stickers you could peel off: heavy outlines, flat bright fills, square-ish corners and no soft shadows. The site must never drift into corporate polish (anything that reads like a company site rather than something teens made) or a dark "gamer" RGB look (neon on black).

**Key Characteristics:**
- Graph-paper background on white; no dark mode.
- Thick black outlines (4px) as the primary structural device on loud surfaces; dashed variants for "taped-in" content.
- Two highlighter accents: green for the brand and actions, red for the single most important call to action.
- Monospace (Ubuntu Mono) for display and landing copy; Poppins for long-form reading.
- Flat: depth comes from outlines and fills, not shadows.
- Casual imperfection allowed: a rotated sticker, a waving flag, struck-through old version notes.

## Colors

Two highlighter colors on graph paper, with slate pencil tones doing all the neutral work.

### Primary
- **Highlighter Green** (`highlighter-green`): the brand. Used for the HACKPAD wordmark badge (on landing and in every docs header) and the email-signup submit button. Deepens to **Highlighter Green Deep** (`highlighter-green-deep`) on hover.
- **Highlighter Green Soft** (`highlighter-green-soft`): sticker fill only (the tilted "v6!" badge). Never a large surface.

### Secondary
- **Marker Red** (`marker-red`): the one primary call to action per page ("Learn how to make a hackpad ➜"), with near-white text and a black outline. Deepens to **Marker Red Deep** (`marker-red-deep`) on hover.

### Tertiary
- **Ink Link** (`ink-link`): all inline links, prose links and nav hover text. Links are bold and not underlined in prose.
- **Ink Link Bright** (`ink-link-bright`): links on the dark footer only, where Ink Link would be too dark.

### Neutral
- **Outline Black** (`outline-black`): the pen stroke. Borders on loud surfaces, button and input outlines, and the wordmark text.
- **Ink** (`ink`): headings and primary text.
- **Pencil** (`pencil`): secondary text, image-frame dashes on the landing page, and the gallery card border family.
- **Graphite** (`graphite`): meta text and captions; at 50% opacity, the thin rules on quiet surfaces (docs header, sidebar edge).
- **Faint Rule** (`faint-rule`): dashed dividers inside cards and the table-of-contents track.
- **Paper** (`paper`): page and card background under the grid.
- **Paper Gray** (`paper-gray`): docs header, sidebar and image placeholder surfaces.
- **Paper Light** (`paper-light`): input fields and text on red.
- **Night Desk** (`night-desk`): the footer. It's the only dark surface.

### Named Rules
**The Two Highlighters Rule.** Green is the brand and the everyday action. Red is reserved for the single most important next step on a page. Never put two red buttons on one screen.

**The Graph Paper Rule.** The background is always the light grid (`/bg-light.svg`, 1px lines at 10% black every 75px, fixed and cover). Content sits on it directly or on white/paper-gray panels. No dark page backgrounds.

## Typography

**Display Font:** Ubuntu Mono (with monospace)
**Body Font:** Poppins (with sans-serif)

**Character:** Ubuntu Mono gives the landing page a terminal, notebook-margin voice that feels typed by a maker. Poppins is friendly and round, and does the reading work in docs.

### Hierarchy
- **Display** (700, 3rem mobile → 3.75rem, line-height 1): the HACKPAD wordmark only, always inside the green badge.
- **Headline** (600, 1.5rem): landing section headings ("What exactly is this?").
- **Title** (600, 1.25rem): landing sub-sections and step labels under the process images (1.5rem on larger screens).
- **Body** (400, 0.875rem → 1rem at xl, line-height ~1.75): docs prose via Tailwind Typography, with semibold headings and tight heading margins. Prose column caps at 48rem (`max-w-3xl`).
- **Label** (500, 0.875rem): table of contents, gallery meta, captions.

### Named Rules
**The Mono Means Voice Rule.** Monospace carries personality: wordmarks, landing copy, headers, the footer. Long instructional text is always Poppins. Don't set a multi-paragraph guide in mono.

## Layout

- **Landing:** a single centered column (max 72rem, `max-w-6xl`), center-aligned text, 64px top margin. The flag hangs from the top-left edge, and the nav tab hangs from the top-right as a fixed element. The process row (Design a PCB / Build a case / Code firmware) is three images in a row at every size, shrinking from 14rem to 24rem max height.
- **Docs:** a fixed header (~56px), a fixed 12rem left sidebar from `sm` up, a centered prose column with 14rem side margins, and a fixed 14rem right table of contents from `md` up. Below `md`, a floating hamburger opens a drawer over a 50% black scrim.
- **Gallery:** the same header and sidebar as docs, with a card grid of 1 → 2 → 3 → 4 columns (sm / lg / xl) and 24px gaps.
- **Rhythm:** Tailwind's 4px scale. 8px and 16px are the workhorses inside components, and 32px pads page content.
- **Breakpoints:** Tailwind defaults: sm 640, md 768, lg 1024, xl 1280.

## Elevation & Depth

The system is flat. Depth comes from outline weight and fill contrast, never ambient shadow. Two exceptions exist: images inside docs prose get a soft lift (`shadow-lg`, a 1px slate ring, 6px radius) so screenshots read as taped-in prints, and the floating mobile menu button uses `shadow-lg` so it separates from scrolling content.

### Named Rules
**The Pen, Not Light Rule.** If something needs to stand forward, give it a thicker or darker outline or a bolder fill, not a shadow. Shadows are limited to docs screenshots and the floating mobile control.

## Shapes

- **Corners are nearly square.** 2px (`rounded-sm`) on buttons, badges, stickers, cards and image frames. It reads as cut paper, not as a pill or a bubble.
- **Exceptions:** docs images get 6px, the nav tab's bottom corners and the mobile button get 8px, and avatars are full circles.
- **Borders:** 4px black solid on loud interactive elements (buttons, the signup field, the nav tab). 4px dashed on taped-in content (process images, stickers, empty and error states). 2px dashed for dividers inside cards. 1–2px soft gray (graphite at 50%) for quiet structural lines on reading pages.
- **Rotation:** one sticker per surface may tilt (about −12°). Structural elements never rotate.

## Components

### Buttons
Chunky and tactile, like a keycap: a heavy outline, a flat bright fill and no shadow.
- **Shape:** nearly square (2px), with a 4px black outline.
- **Primary (Marker Red):** red fill, near-white semibold text, 1.25–1.5rem, 8px × 12px padding. One per page.
- **Action (Highlighter Green):** green fill, black text. In the signup form it is fused to the input with a shared outline and a 4px black divider.
- **Hover / Focus:** the fill steps one shade deeper, with no movement or shadow. Disabled drops to 60% opacity.

### Inputs / Fields
- **Style:** Paper Light fill, Ink text, slate-400 placeholder, sitting inside the shared 4px black outline with its button.
- **Focus:** the browser outline is removed; the heavy black frame is the affordance. (A visible focus ring is an open gap. See Do's and Don'ts.)
- **Status:** the success or error message sits below the field.

### Cards / Containers
- **Gallery card:** white, with a 4px solid slate-700 outline, 2px corners and no shadow. A square image well on Paper Gray, 16px internal padding, and a 2px dashed Faint Rule divider above the meta row.
- **State boxes:** empty and error states use 4px dashed borders (graphite for empty, red-400 on red-50 for errors). Loading uses pulsing Paper Gray squares with a slate-300 outline.

### Navigation
- **Landing nav tab:** a white tab hanging from the top-right edge, with a 4px black outline on three sides and 8px bottom corners, holding icon links separated by a 4px black rule. Icons are Ink and turn Ink Link on hover.
- **Docs header:** Paper Gray, fixed, with a thin soft bottom rule. The green HACKPAD badge on the left (it scales down to 1.5rem) and the GitHub icon on the right.
- **Sidebar / mobile drawer links:** Ink text, 8px × 16px padding, a slate-200 fill and Ink Link text on hover.
- **Table of contents:** a 2px slate-200 left track. The active item turns Ink Link and semibold.

### HACKPAD Wordmark Badge (signature)
The brand mark: "HACKPAD" in bold Ubuntu Mono on a Highlighter Green block with 2px corners. It's huge on landing and small in every header, where it also works as the home link. It is never redrawn in another color.

### Hack Club Flag (signature)
The official flag (`assets.hackclub.com/flag-orpheus-top.svg`) hangs from the top edge and links to hackclub.com. On hover or focus it waves by rotating 0 → −5° from its top-left corner (0.5s, alternating), and it stays still under reduced motion. It sits top-left on landing and 404 pages, and top-right in the docs and gallery headers.

### Sticker
A small label in Highlighter Green Soft with a 4px dashed black border, 2px corners and about −12° rotation, set in large mono. Use it for version callouts or "new!" moments, no more than one per surface.

## Do's and Don'ts

### Do:
- **Do** sit every page on the graph-paper grid background.
- **Do** use 4px black outlines and flat highlighter fills on landing and marketing surfaces.
- **Do** keep reading pages quiet: thin graphite rules, Poppins prose, and the green wordmark as the main accent.
- **Do** frame process images and taped-in content with 4px dashed outlines.
- **Do** show real teen-made builds and screenshots as the imagery.
- **Do** keep corners at 2px unless the component is listed as an exception.

### Don't:
- **Don't** drift into corporate polish: no gradients, glassmorphism, soft drop-shadow cards, large rounded corners or stock illustrations. If it could be a company's site, it's wrong.
- **Don't** go dark "gamer" RGB: no neon-on-black, glow effects or dark page backgrounds. The footer is the only dark surface.
- **Don't** use shadows for emphasis. Use a heavier outline or a bolder fill.
- **Don't** use more than one Marker Red call to action per screen, or more than one rotated sticker.
- **Don't** set long instructional text in monospace.
- **Don't** remove focus visibility without replacing it. Inputs currently rely on the black frame alone, and new interactive elements should get a visible focus state.
