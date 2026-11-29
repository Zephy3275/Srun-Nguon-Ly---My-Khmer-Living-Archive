# CHANGES13.5 - P6 phone and contrast pass, P7 docs (UI/UX overhaul, Part 1, step 6, the last)

Date: 2026-11-29. Branch `experiment`. No database change, no new package, no new string.

## What changed

| File | Change |
|---|---|
| `app/globals.css` | **The EDIT flicker (left over from step 5):** `.btn-outline` and `.btn-filled` now have their own short fade (0.2s), so a button without `.nav-btn` (EDIT on MY ENTRIES) eases its glow out instead of snapping. **The reading shade (contrast fix, below):** new `.reading-shade` and the variable `--reading-shade` (midnight at 45%). |
| `components/NightSky.js` | Renders the reading shade after the near layer, and its comment describes it as the third layer. |
| `README.md` | Section 2: a line on contrast and reduced motion, and the banners in two sizes. Section 5: a row for this overhaul (Claude Code, Opus 5.5), a row for the dropped Gemini emblems, the Week 8 Gemini row widened (three paintings plus the mooncake picture, and where each is now), and two new "where the AI got it wrong" items (the cloud line, the contrast drop). Section 6: the two banners and `about-mooncake.webp` credited as Gemini (Antigravity) images cropped by Claude Code, and a line saying the emblem, the key-fret border, the moon phases and the night sky are drawn in code. |

## P6, contrast (calculated with a script, WCAG formula)

- **On cards, inputs, the header and the glass panels,** every text colour passes 4.5:1 everywhere, even with a glass panel over the brightest possible sky (4.68 to 7.56; only `--faint` placeholder text reaches 4.23 in that worst case).
- **Text that sits straight on the sky** (page headings' gold labels and grey descriptions, counts, the footer) was the problem. The new sky is pinned to the window and has drifting clouds. A nebula cloud over the cobalt glow dropped it to about 3.4:1 for the gold (`--accent`) and 3.7:1 for the grey (`--muted`). Before step 4 the cobalt glow alone already gave `--muted-dim` 4.22 and `--faint` 3.58, but only at the very top of a page.
- **The fix:** `.reading-shade`, a band pinned to the window, in front of the sky and the clouds but behind the content. It is 45% midnight across the 1080px content column and fades out over 120px on each side, so the side margins keep the vivid sky. Strengths from 30% to 50% were calculated; 45% is the lowest at which the worst realistic spot (cobalt + a cloud) gives every text colour at least 4.79:1 (text 8.55, muted 6.66, accent 6.23). In a rare stack of all four sky layers (cobalt + cloud + teal glow + mist), everything still passes except `--faint` (the footer line), at 3.85. README section 2 says this.
- The button text on the cinnabar button is 5.13:1.

## P6, phone width (measured)

A temporary helper page (`public/_phone.html`, deleted, not in the repo) loaded each logged-out page in a 390px frame from the student's running dev server and compared the page's scroll width with the screen width. That makes **27 checks:** home, /browse, an entry page, /login, /signup, /contribute, /review, /my-entries and the 404 page, in all three language modes. **All passed:** nothing is wider than the screen. Some read 375 instead of 390 only because of the vertical scrollbar. The logged-in views are for the student to check.

A screenshot of /browse scrolled at 1440px shows the shade: the column behind the cards is calmer and the side margins keep the bright sky.

(The shade described above was later rejected and replaced: see round 2 below.)

## After this: the merge (the student does it)

Part 1 of the overhaul is finished when the student's test passes. Then, in order: commit, merge `experiment` into `main`, push, check the live site (Vercel deploys `main`).

## Student test, round 1 (2026-11-29): the shade REJECTED

The student did not like the reading shade: "dark and gloomy". The brighter sky was better, and the twinkle, clouds and mist lost their effect on the darker background. They asked for a toggle between the two. The AI offered three options: (A) the toggle (a new control and new strings, and most visitors would never find it), (B) the bright sky back with a soft dark halo around the letters only, (C) the bright sky back with no fix. **The student chose B, with A possible later.**

## Round 2 (2026-11-29): a text halo instead of the shade

| File | Change |
|---|---|
| `app/globals.css` | `.reading-shade` and `--reading-shade` **removed**. New: `body { text-shadow: 0 0 2px var(--text-halo), 0 0 10px var(--text-halo) }` with `--text-halo` = midnight at 85%. text-shadow is inherited, so every page's text gets a soft dark glow around its letters: invisible on dark cards and panels, and it sets the letters apart from a bright cloud. Buttons and form fields (`button`, `input`, `textarea`, `select`, `.btn-filled`, `.btn-outline`, `.btn-danger`, `.nav-btn`) are reset to no shadow, so they look exactly as before. |
| `components/NightSky.js` | The shade layer and its comment removed. The comment now points to the halo. |
| `README.md` | Section 2's contrast line rewritten: panels and cards pass by the numbers, text on the sky has the halo, checked by eye (a glow cannot be measured by the formula), and the darker band was rejected. Section 5's "Pretty, but harder to read" item now tells both fixes. |

**Checked by the AI** (from the student's running server): crops of the /browse heading (gold labels and the title over the brightest top of the sky) and of an entry page's English and Khmer description show the bright sky as before. The text is clearly set apart from it, and the Khmer is fine.

**Honest limit:** the WCAG formula cannot score a text-shadow, so "readable over the clouds" here is a judgement by eye, not a number. Inside cards, panels and the header, the numbers above still hold.

## Student test, round 2: PASSED (2026-11-29)

"Everything seems back to the way it was": the bright sky is back, and the text reads naturally. The toggle (option A) is skipped for now. Step 6 is DONE, and so is Part 1.
