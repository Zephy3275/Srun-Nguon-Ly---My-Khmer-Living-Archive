# CHANGES13.5 - P4d forms, 404 and banners (UI/UX overhaul, Part 1, step 3)

Date: 2026-11-29. Branch `experiment`. No database change, no new package. Two new interface strings (NF1, NF2), English only for now.

## What changed

| File | Change |
|---|---|
| `app/globals.css` | **Focus glow:** any text box, dropdown or text area gets a gold ring and a soft gold glow while you type in it, everywhere on the site (forms, the search box, the reviewer's note). It is a box-shadow, because the inline styles already set the border and turn the outline off. **Autofill:** the focus rule comes before the Week 8 autofill rules, so their dark paint still wins over the browser's pale colour. Two new blocks add the gold ring to a field that is both autofilled and focused. **Form panel:** new `.form-panel` class (dark see-through glass, a thin gold border, a soft glow, less padding on a phone). New variable `--panel`. |
| `components/LoginForm.js`, `components/SignupForm.js`, `components/ContributeForm.js` | `className="form-panel"` on the `<form>`, one line each. The add form and the edit form are the same component, so both get the panel. |
| `components/PageBanner.js` (new) | A slim painted strip across the top of a page. The height is 22% of the window width (150px to 300px). The bottom fades into the page, and the crop keeps the whole moon. A phone downloads the small copy. Decoration only (empty alt). |
| `app/browse/page.js`, `app/contribute/page.js` | The banner above the page. The page's top padding went from 48px to 8px, because the banner gives the space. The page body was re-indented inside a fragment; no other line changed. |
| `public/banner-browse-*.webp`, `public/banner-contribute-*.webp` (new) | From `Week8/Gemini_images_from_antigravity/Brief 1/`: `hero_A_1` (calm moon with rings) for Browse, `hero_A_2` (gold ribbons) for Contribute. Cropped to 2400 x 680 and saved at 2000px (20 / 30 KB) and 900px (8 / 12 KB) with a one-off `sharp` script. **The student kept the planned order for now and may swap them in Part 2.** |
| `app/not-found.js` (new) | The archive's own 404 page, replacing Next's plain default. It has the mooncake emblem (120px), a gold "404", the heading NF1, the sentence NF2, the moon-phase row, and two links that reuse existing labels: BACK TO HOMEPAGE (P1, filled button) and BROWSE (H2, outline). A wrong entry id still gets the entry page's own "Entry not found". |
| `utils/strings.js` (generated) | NF1 "This page is not in the archive" and NF2 "The link may be mistyped, or the page may have moved.", with the student's Khmer (added later the same day, see below). Added as lines in `../Week13/Language_Toggle_Files/gen_strings.js` (outside the repo) and re-generated. The diff of `strings.js` is only those lines. |

**Not changed here:** the review queue, /my-entries, the badges, the notices and the take-down box. They are step 5.

## How it was checked (by the AI)

- A throwaway dev server on port 3100 (port 3000 was free), stopped afterwards, `.next` deleted.
- In all three language modes, home, /browse, /contribute, /login, /signup and an edit page returned 200, and a wrong address (`/no-such-page`) returned **404** with the new page.
- Headless Edge screenshots:
  - /browse and /contribute at 1440px with the banners.
  - /signup at 1440px with the panel.
  - The 404 page at 1440px.
  - The 404 page and /login at 500px in ខ្មែរ.
  - One fix came from them: the banner's fade began at 55% and washed out the lower half of the moon. It now begins at 72%, and the crop sits higher (`objectPosition 50% 22%`).
- **Not checkable from outside:** the focus glow (it needs a click), autofill, and the add form's panel when logged in. The student checks these.

## Student test: PASSED (2026-11-29, localhost)

The student tested every step (banners, panels, focus glow, autofill, add and edit forms, the 404 page, phone width): everything works.

## Khmer for the 404 page (2026-11-29)

The student gave the Khmer for NF1 and NF2. It was put into `gen_strings.js` exactly as written (nothing changed, including "(លីង)" with no space before it) and `utils/strings.js` was re-generated. Check: NF1 is Khmer letters only; NF2 has only the brackets and one space besides the Khmer.

## Open

- ~~Khmer for NF1 and NF2~~ DONE 2026-11-29 (the student's own).
- README section 6 (in P7): the two banners are Gemini images (Brief 1), cropped by Claude Code.
