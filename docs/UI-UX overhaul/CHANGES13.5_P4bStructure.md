# CHANGES13.5 - P4b structure (UI/UX overhaul, Part 1, step 1)

Date: 2026-11-28. Branch `experiment`. The first step of the resumed overhaul (`OVERHAUL_NOTES.md` section 12).
No database change, no new package, no new interface string.

## What changed

| File | Change |
|---|---|
| `components/SiteHeader.js` | The bar spans the full window width (padding 32px, no max width), so the brand sits at the far left and the links at the far right on one row. The plain blue bottom border became a gold hairline that is brightest in the middle and fades out at both ends. On a phone the links still wrap. |
| `app/page.js` | The home page is 1080px wide (was 720). The CURATED BY / CITY / SOURCE box keeps 720px, centred under the hero. The entry grid now uses `EntryList` instead of its own copy of the grid. Two gold lattice strips: one above the entries and one above the footer (it replaced the footer's border line). |
| `app/browse/page.js` | 1080px wide (was 720), so the results get three columns. |
| `components/EntryList.js` | The grid is a CSS grid: as many columns of at least 280px as fit, stretched evenly (three on a desktop, one on a phone). It replaces a wrapping row of fixed 300px cards, which left a ragged gap on the right of a wide page. |
| `components/EntryCard.js` | The fixed `width: 300` was removed; the grid sets the width now. |
| `components/ContextAbout.js` | "What is a mooncake?" has a picture in a moon-gate arch (top rounded to a half circle, two thin gold lines, a soft gold glow) beside the text. On a phone the picture wraps above the text, centred. |
| `components/LatticeStrip.js` (new) | A decorative gold band with the Chinese key-fret pattern (回): a 24 x 22 SVG tile used as a repeating CSS mask, coloured by `var(--accent)`, fading out at both ends. No image file, hidden from screen readers. |
| `public/about-mooncake.webp` (new) | 600 x 800, 48 KB. Cropped to portrait from `../Week8/Gemini_images_from_antigravity/mooncake.jpg` (Gemini, 2026-10-19) with a one-off `sharp` script (not a project dependency). |

**Why SVG for the lattice and not a Gemini image (agreed with the student):** a strict repeating pattern stays sharp at every width, repeats with no seam, takes the site's gold from the CSS variable and weighs about 1 KB. If it looks too plain, a Gemini tile (`GEMINI_BRIEFS.md` Brief 4) can replace it later.

**Brought forward from P4c:** the responsive card grid. Widening the page without it left three 300px cards and an empty strip on the right.

## How it was checked (by the AI)

- A throwaway dev server on port 3100 (port 3000 was free), stopped afterwards, `.next` deleted.
- Home and /browse return 200 in all three language modes (`lang` cookie both, en, km).
- Headless Edge screenshots, logged out:
  - Home at 1440px wide in EN + ខ្មែរ and ខ្មែរ. The header is one row in both. The arch, the lattice strips and the three-column grid all show.
  - Home at 500px in ខ្មែរ. The header wraps, the arch sits centred above the text, and the cards are one per row.
  - /browse at 1440px shows three columns.
- A bug found and fixed in the screenshots: the arch picture first came out 300 x 800, because the `height={800}` attribute beat the 3:4 shape. `height: "auto"` fixed it.
- To set the language cookie for the screenshots, a throwaway `public/_setlang.html` was added and then deleted. It is not in the repo.
- **Not checkable from outside:** logged in. With REVIEW, MY ENTRIES, the email and SIGN OUT, the header should still be one row from about 1300px wide. On a smaller laptop it may wrap to two rows, as before.

## Student test: PASSED (2026-11-29, localhost)

The student checked the home page and /browse: the bigger layout, the gold hairline, the lattice strips and the arch all show. They also checked phone width in DevTools (as expected) and saw no errors.

## For the README (later, in P7)

Section 6 (sources and credits) should list `public/about-mooncake.webp` as a Gemini-made illustration, cropped by Claude Code, next to the hero, the favicon and the loader.
