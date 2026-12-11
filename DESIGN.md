---
name: Febriel Mezia Dinaldi Portfolio
description: One total solar eclipse, read from darkness into returning light.
colors:
  void: "#000000"
  light: "#f6f3ec"
typography:
  display:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "clamp(3.5rem, 8.6vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.25
  lede:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Bodoni Moda, ui-serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.1em"
    fontFeature: "font-variant-caps: all-small-caps"
  measure:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.16em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  gutter-lg: "64px"
  head-gap: "64px"
  section-sm: "112px"
  section-md: "160px"
  container: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.light}"
    textColor: "{colors.void}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  button-primary-light-side:
    backgroundColor: "{colors.void}"
    textColor: "{colors.light}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.light}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  link-underline:
    textColor: "{colors.light}"
    typography: "{typography.label}"
    padding: "0 0 4px 0"
  nav-phase-link:
    textColor: "{colors.light}"
    typography: "{typography.label}"
    height: "44px"
---

# Design System: Febriel Mezia Dinaldi Portfolio

## Overview

**Creative North Star: "Gerhana Total"**

The page is one total solar eclipse, read as an observatory log. It opens in black with a moon disc ringed by a canvas-drawn corona, reaches totality at the works section, and then light returns: a circle of white wipes outward from the diamond-ring bead until the whole page has inverted. Everything after that point is set on the light side.

The system has two tones and no hue. Depth, hierarchy and state come from opacity, from hairline rules, and from the thin and heavy strokes of a high-contrast Didone face. Content is laid out as numbered plates and contact stamps (K1 to K4, Totalitas, Terang), with captions set in a small monospace like instrument readings. Density is low. Sections breathe on 112 to 160px of vertical space, and a single hairline under each heading is the main structural device.

The build rejects the dark developer-portfolio template: neon accent, particles, grotesk name, marquee.

**Key Characteristics:**
- Two tones, `void` and `light`, with one full-frame inversion at third contact.
- Bodoni Moda carries display, reading text and control labels. JetBrains Mono is used only for measurements.
- Moon-phase glyphs are the only marks of position and state.
- Square corners and 1px hairlines. The only circles are celestial bodies and the lightbox controls.
- Every raster is greyscale.

## Colors

The palette is pure black and a warm paper white, with nothing in between except opacity.

### Neutral
- **Void** (#000000): The dark side. It is the page ground from the hero through Karya and the third-contact sticky stage, the moon disc, the text colour on the light side, and the primary button fill there.
- **Warm Light** (#f6f3ec): The sun and the returning light. It is text on the dark side, the sun disc, corona strands and glow (`rgba(246,243,236,a)`), the diamond-ring bead, the primary button fill on the dark side, and the ground of `.side-light` (Galeri, Sertifikat, Kontak).

### Named Rules
**The Two Tones Rule.** No third colour, and no grey fill. Secondary text, rules and borders are `void` or `light` at reduced opacity (text 55 to 85%, hairlines 15 to 20%, outline borders 45 to 60%), never a mixed hex.

**The Third Contact Rule.** The page inverts once, after Karya, by wrapping the remaining sections in `.side-light`, which swaps ground and ink and sets `color-scheme: light`. Components must work in both polarities: use `currentColor` or the opposite tone, never a hard-coded `light` on the light side. Fixed chrome (header, right rail) uses `mix-blend-mode: difference` so it inverts with the page.

## Typography

**Display Font:** Bodoni Moda with the `opsz` axis, roman and italic (fallback ui-serif, Georgia)
**Body Font:** Bodoni Moda (same family)
**Label/Mono Font:** JetBrains Mono 400/500 (fallback ui-monospace)

**Character:** The hairline-versus-heavy stroke of the Didone is the light-versus-dark theme set in type. The optical-size axis keeps it legible at reading sizes. Mono appears only as small, wide-tracked instrument readings.

### Hierarchy
- **Display** (400, clamp(3.5rem, 8.6vw, 8rem), 0.86, -0.02em): The name in the hero only. One word is set in italic. The contact closer ("Punya lowongan yang cocok?") uses the same treatment at clamp(3rem, 7vw, 6.5rem) with 0.95 leading.
- **Headline** (400, 3rem rising to 4.5rem at md, line-height 1, -0.02em): Section titles, sitting on a hairline. The third-contact lines ("Lalu cahaya kembali.") also use this size at 1.05 leading.
- **Title** (400, 1.875rem to 2.25rem, 1.25): Experience, project, gallery and certificate item names. Italic for drawing titles and the lightbox caption.
- **Lede** (400, 1.75rem, 1.45): The About bio, capped at 38ch. The hero lede is a smaller version (1.25rem rising to 1.5rem, leading-snug, 30ch, 85% opacity).
- **Body** (400, 1.125rem, 1.625): Descriptions, capped at 48 to 60ch, at 70 to 80% opacity.
- **Label** (600, 1.125rem, all-small-caps, 0.1em): Every control and small heading: buttons, nav links, link-outs, list headings, footer.
- **Measure** (JetBrains Mono 400, 0.6875rem, uppercase, 0.16em, tabular numerals): Dates, plate captions, contact stamps, the email address, the lightbox counter.

### Named Rules
**The Instrument Rule.** Mono is for measurements only: times, dates, counts, plate numbers, contact stamps. It is never used for a control or a heading.

**The Italic Accent Rule.** Emphasis is a Bodoni italic word inside a roman line (*Mezia*, *cocok*, *kembali*). It is never colour, weight or underline.

## Layout

The page is a single centred column, max 1440px, with horizontal gutters of 20px, then 40px at md, then 64px left and 96px right at lg. The extra right gutter at lg leaves room for the fixed contact rail. Sections use 112px of vertical padding, rising to 160px at md. Each section opens with a heading row: a headline left and a phase stamp right on a shared baseline, over a 20%-opacity hairline, with 48 to 64px below.

Grids are asymmetric two-column at lg: text left, with a fixed 18 to 34rem column for a figure (hero eclipse, the contact page's "Di tempat lain" link list). The site shows no photo of the owner. Lists are hairline-separated rows rather than cards. The experience row is a 9rem date column, a title and a description. Certificates use the same pattern with a 7rem date column. Projects use a two-column hairline grid. The gallery uses CSS columns (2 at sm, 3 at lg), or a single-plate layout when there is only one drawing.

The header is fixed, 64px tall, and blended by difference. The contact rail, a fixed 1px vertical line 28px from the right edge with section ticks and a diamond marker that follows scroll, appears **at lg and above only**. Below lg, nav labels collapse to phase glyphs in 44px touch targets.

## Elevation & Depth

The system is flat. There are no shadows on surfaces, cards or buttons. Depth comes from light itself: the corona drawn on canvas with additive blending, and the diamond-ring bead's glow. The only `box-shadow` values in the build are those glows, plus a 1px `light` ring that outlines the moon disc on the third-contact stage.

### Shadow Vocabulary
- **Diamond-ring glow** (`box-shadow: 0 0 24px 10px rgba(246,243,236,0.9), 0 0 80px 28px rgba(246,243,236,0.45)`): The hero bead only. The third-contact bead is a larger version (`0 0 30px 14px … 0.95, 0 0 120px 40px … 0.5`).
- **Limb ring** (`box-shadow: 0 0 0 1px rgba(246,243,236,0.9)`): Outlines the black moon against the corona.

### Named Rules
**The Only Light Is Sunlight Rule.** Glow belongs to the sun: the corona and the bead. UI elements never glow, lift or cast shadows.

## Shapes

Corners are square (0) on buttons, images, borders and rows. Circles appear for the sun, the moon, the bead, the phase glyphs and the lightbox's round controls. The diamond (a 9px square rotated 45°) marks the current position on the contact rail. Lines are 1px hairlines everywhere. Images are clipped to a 4:5 frame (portraits) or shown at their natural ratio inside a hairline border (drawings).

## Components

### Buttons
Rectangular plates of solid tone, set in small caps.
- **Shape:** Square corners (0).
- **Primary:** Solid in the opposite tone: `light` on `void` on the dark side, `void` on `light` after inversion. Padding 16px 24px, label type, gap 12px to the icon.
- **Hover / Focus:** The icon gap widens from 12 to 16px over 300ms on `ease-out-expo` (cubic-bezier(0.16, 1, 0.3, 1)). Focus-visible is a 1px `currentColor` outline offset by 4px, used site-wide.
- **Outline:** Transparent fill with a 1px border at 50 to 60% of the ink tone, which goes to 100% on hover. Same padding and type. Used for "Kirim email" in the hero and for copy, WhatsApp and GitHub in the contact section.

### Link-outs
- **Style:** Label type with a 1px bottom border at 50%, 4px below, and a 14px up-right arrow that nudges 2px diagonally on hover. The border goes to 100% on hover. A missing link shows as a muted label ("Belum dipublikasikan") rather than a disabled control.

### Featured Works
- **Style:** Projects with a screenshot (`image` in `projects`) lead the Karya section as large rows: a 16:10 screenshot (grayscale, 85% opacity, a 15% hairline frame, rising to 100% and scaling 1.5% on hover) beside a measure-type meta line ("Dibuat sendiri · platform"), a 36–60px title, the description and a link-out. Image and text swap sides on every other row at lg. Screenshots live in `public/karya/` at 1920x1200 and show the real product as it looks, light pages included. Projects without a screenshot follow under a "Karya lain" label as plain rows: title, description, then the date and status in measure type.

### Lists / Rows
- **Style:** No cards. Items are rows separated by hairlines at 15 to 20% of the ink tone, with 24 to 40px vertical padding. A measure-type date column sits on the left.

### Navigation
- **Style:** A fixed 64px header blended by difference. The short name sits left in label type. Six phase-glyph links sit right: 13px glyph at rest, 16px when current, label text shown at lg only. Inactive links are at 55% opacity, active ones at 100% with `aria-current="location"`. The active section is set by an IntersectionObserver.
- **Contact rail (lg+):** A 1px rule at 45% opacity with an unlabeled tick per section at its measured scroll position. Only the rotated-square marker, which follows scroll through a spring, carries a label: a vertical measure-type caption ("K2 · Pengalaman") whose top is clamped at `max(progress%, 10rem)` so it never runs off the top of the rail.

### Phase Glyph (signature)
A 16-unit SVG sun disc masked by a moon whose offset equals `cover` (0 is full light, 1 is totality), inside a 0.8px ring that is solid only at totality. It is drawn in `currentColor`, so it inverts with the page. Each section carries a fixed `cover` value (0.35, 0.7, 1, 0.7, 0.35, 0), so the phases wax and wane symmetrically around Karya.

### Eclipse and Corona (signature)
A square stage holds the corona canvas, which spills 40% past the disc on every side, plus the `light` sun disc, the `void` moon disc and the bead. The corona is seeded and deterministic: about 900 tapered strands with additive blending and longer equatorial streamers. It is redrawn on resize at a device pixel ratio of at most 2. In the hero the moon is a plain `void` disc. With a fine pointer it drifts toward the cursor (spring, up to 5% offset; rests at 2.8%), and the bead sits on the rim where the most sun is exposed. Scrolling the first 520px slides the moon to centre, fades the bead and brings the corona to full strength. Two corona layers (different seeds) rotate slowly in opposite directions (240s and 300s) and the upper one breathes in opacity over 7s, so totality never sits still. Reduced motion freezes rotation, breathing and the moon offset, and hides the bead.

### Third Contact (signature)
A sticky stage 260vh tall. The bead flares, then a `clip-path: circle()` of the `.side-light` layer grows from the bead's position to 150vmax. Two italic lines cross-fade ("Totalitas." out, "Lalu cahaya kembali." in). With reduced motion, a static `.side-light` block with the closing line replaces the stage, giving a hard boundary.

### Lightbox
A full-screen `void` overlay at 97% opacity in both polarities, which fades in. It shows a measure-type counter, a 44px round close button, 48px round previous and next buttons with a 1px border at 30% (filled `light` on hover, md and up), swipe on touch, and an italic caption over a measure-type subline.

## Do's and Don'ts

### Do:
- **Do** use only `void` (#000000) and `light` (#f6f3ec), and make secondary text, rules and borders the same tone at reduced opacity.
- **Do** build every component for both polarities, with `currentColor` or the opposite tone, because everything after third contact sits inside `.side-light`.
- **Do** set controls in Bodoni label type (600, 1.125rem, all-small-caps, 0.1em) and readings in JetBrains Mono measure type (0.6875rem, uppercase, 0.16em, tabular numerals).
- **Do** mark position and state with the moon-phase glyph and phase stamps (K1 to K4, Totalitas, Terang).
- **Do** render every photo and drawing with `grayscale`. Drawings live only in the gallery plates; the hero moon stays a plain `void` disc.
- **Do** give every scroll-driven or transform animation a reduced-motion path: `motion-reduce:` overrides for the static state, `MotionConfig reducedMotion="user"`, and `scroll-behavior: auto`.
- **Do** separate content with 1px hairlines at 15 to 20% opacity instead of cards or fills.

### Don't:
- **Don't** introduce a hue, a neon accent, or a grey fill hex.
- **Don't** use mono for buttons, nav or headings.
- **Don't** add shadows or glows to UI. Glow belongs to the corona and the bead.
- **Don't** round corners on buttons, images or rows. Circles are kept for celestial bodies and the lightbox controls.
- **Don't** show the contact rail below lg.
- **Don't** add particles, marquees or a grotesk display face.
