# CHANGES13.5 - P4c cards and entry page (UI/UX overhaul, Part 1, step 2)

Date: 2026-11-29. Branch `experiment`. No database change, no new package, no new interface string (the
emblem sits above the existing "IMAGE PENDING" text, ID P5).

## What changed

| File | Change |
|---|---|
| `components/EntryCard.js` | The photo sits in a moon-gate arch inside the card: a 10px gap, a thin gold line and a rounded top. The top is an ellipse (50% across, 34% down), flatter than a half circle, so the wide photos keep more of their corners. The photo area went from 200px to 230px. A card with no photo shows the mooncake emblem above "IMAGE PENDING", in the same arch. The card's border and background moved into the `.entry-card` class (see below). |
| `app/globals.css` | `.entry-card` and `.entry-card-link`. On hover, or with keyboard focus on the card's link, the card lifts 4px, its border turns gold and a soft gold glow appears under it. The keyboard focus ring is drawn on the rounded card. With "reduce motion" switched on, the card still turns gold but does not move. |
| `components/MooncakeEmblem.js` (new) | An SVG emblem like the pressed top of a mooncake mould: a scalloped rim (16 bumps), two rings, 12 petals and a small 8-petal flower. It takes the gold from `var(--accent)`, is hidden from screen readers and has no text. It takes a `size` prop, so P4d (404) and step 5 (the review card) can reuse it. |
| `app/entries/[id]/page.js` | The photo has a double gold frame: an outer gold line, a 5px gap, a gold line on the photo, and a soft glow. It is not an arch, because this photo is wide (up to 720 x 420) and an arch would cut most of it. In EN + ខ្មែរ mode, the moon-phase row (`MoonPhases`, as on the home page) replaced the plain line between the English and Khmer descriptions. The EN and ខ្មែរ modes show one description, so they have no divider. |

**Not changed here (on purpose):** the EDIT / DELETE row and the reviewer's take-down box on the entry page. They belong to step 5, "the pages added since Week 8". The review card's "IMAGE PENDING" is also left for step 5.

**The emblem: Gemini first, then SVG (the student's choice).** Gemini Brief 2 was refined (`GEMINI_BRIEFS.md`) and run in a new Antigravity chat. The quota allowed two images, `Week8/Gemini_images_from_antigravity/Brief 2/emblem_1.png` and `emblem_2.png` (outside the repo, clean, no letters). The student did not like them: they read more like a generic mandala than a mooncake mould. So the AI drew the SVG one. The student may still swap it later.

## How it was checked (by the AI)

- A throwaway dev server on port 3100 (port 3000 was free), stopped afterwards, `.next` deleted.
- Home, /browse, an entry page (Mooncake Ngoyen Egg 2) and the preview page all returned 200 in all three language modes.
- Every published entry has a photo, so a throwaway page (`app/p4c-preview/`, deleted afterwards, not in the repo) showed three cards with no photo and the emblem at 240, 76 and 40px.
- Headless Edge screenshots:
  - /browse at 1440px: the nine photos and the test entry in arches. The Khmer captions printed at the bottom of the photos stay visible. The left and right ends of the longer captions were already cut off by the old crop.
  - The entry page at 1440px in EN + ខ្មែរ: the gold frame, and the moon-phase row between the English and the Khmer.
  - /browse and the entry page at 500px in ខ្មែរ: one column, the arches fit, no sideways scroll.
- **Not checkable from outside:** the hover lift and the keyboard focus (a screenshot cannot hover). The student checks these.

## Student test: PASSED (2026-11-29, localhost)

The student checked the arches, the hover, the entry page frame and divider, and the phone width: everything works. The student saw the emblem in the preview screenshot and is keeping the SVG version as it is (it looks like the Gemini ones, so no swap is needed).

**Why the emblem rarely shows:** the form requires a photo (`utils/entryFields.js`), but `photo_url` is nullable in the database. So an entry made outside the form (the SQL Editor, the console, or an old test entry) can have no photo. The emblem is the safety net for that case, as the "IMAGE PENDING" text was before. It will also be reused on the 404 page (P4d) and the review card (step 5).
