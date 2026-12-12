# Total Eclipse — Portfolio of Febriel Mezia Dinaldi

A personal portfolio built as a single total solar eclipse. Visitors enter in darkness, reach totality at the Projects section, then the light returns and the rest of the page turns bright.

## Where the theme comes from

The theme comes from an original character I have imagined for a long time: **half demon, half angel**, wielding the powers of darkness and light. A total eclipse is the one moment when dark and light truly meet in the sky, so the eclipse serves as that character's form, not as decoration.

## Page flow

Each section is one phase of the eclipse. The terms come from astronomy: C1–C4 are the four *contacts* of a total eclipse.

| Section | Phase | Meaning |
|---|---|---|
| Opening | — | The new moon covers part of the sun |
| About | C1 | First contact: the moon touches the edge of the sun |
| Experience | C2 | Second contact: totality begins |
| Projects | Totality | The sun is fully covered; only the corona is visible |
| Gallery | C3 | Third contact: the light reappears |
| Certificates | C4 | Fourth contact: the moon leaves the sun |
| Contact | Daylight | Day returns |

The small moon icons in the top menu and the line on the right edge of the screen change with the phase of the section being read.

## Key moments

- **The eclipse on the first screen.** The moon follows the cursor, so the solar crescent and the bright point of light (the "diamond ring") move to the exposed side. As the page scrolls, the moon covers the sun completely.
- **A living corona.** The light around the moon is drawn on a canvas from about 900 strands of light. Two corona layers rotate slowly in opposite directions, and one layer brightens and dims as if breathing.
- **Third contact.** After Projects, a point of light flares and a white circle expands until the whole page flips to light: *"Then the light returns."*
- **Gallery.** Pencil drawings are displayed as numbered *plates* (Plate I, II, …), like artwork labels in an exhibition.

## Visual language

- **Only two colors:** black `#000000` and warm white `#f6f3ec`. No other colors; depth comes from opacity and thin rules.
- **Type:** Bodoni Moda, a Didone face with hairline and heavy strokes, light and dark in a single letter. JetBrains Mono only for measurements and dates, like notes from an observing instrument.
- **No template effects:** no neon colors, particles, or marquee text.
- **Motion can be turned off:** if the device is set to reduce motion, all movement stops and the shift to light becomes a hard edge.

The full design system is documented in [`DESIGN.md`](DESIGN.md).

## Tech

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, also runs the type check
npm run lint
```

## Editing content

All content lives in [`lib/data.ts`](lib/data.ts): profile, experience, projects, drawings, and certificates.

- **New drawing:** put the file in `public/gambar/`, then add `{ src, title, medium, year, width, height }` to `drawings`. The plate number fills in automatically.
- **Projects:** projects with an `image` (a 1920×1200 screenshot in `public/karya/`) are shown large at the top; the rest go under "Other projects".
