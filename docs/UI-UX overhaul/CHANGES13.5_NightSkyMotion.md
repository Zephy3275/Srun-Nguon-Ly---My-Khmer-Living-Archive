# CHANGES13.5 - the night sky and gentle motion (UI/UX overhaul, Part 1, step 4)

Date: 2026-11-29. Branch `experiment`. No database change, no new package, no new string.

**The problem (the student's feedback, 2026-10-20):** the page background got dimmer, darker and plainer as you scrolled ("cheap and voided" lower down).
**The cause:** the sky was the body's own background, and it only covered the top of the page: the stars the top 560px, the glows about 760px, the gradient 1600px. Everything below was flat midnight blue.
**The student's choice (2026-11-29), from the AI's options:** A1 (a sky pinned to the window), B1 (twinkling stars) and D (hover glows and the footer emblem). C (scroll fade-ins) was skipped for now and stays optional. B2 (drifting mist) and A2 (extending the sky down the page) were not chosen.

## What changed

| File | Change |
|---|---|
| `components/NightSky.js` (new) | An empty layer (`.night-sky`) holding two twinkle layers. Decoration only: hidden from screen readers, and it never catches a click. |
| `app/layout.js` | `<NightSky />` once, before the header, so it is behind every page. |
| `app/globals.css` | **A1:** the old `body` sky block is gone. `.night-sky` is `position: fixed` over the whole window at `z-index: -1`, so the page scrolls over it. Its stars are placed by % of the window, so they spread over all of it: the 16 old stars plus 10 new ones lower down. The cobalt and teal glows are kept, and a new faint teal mist (`--mist`) runs along the bottom of the window. **B1:** two sets of 6 stars (`.twinkle-a`, `.twinkle-b`) fade between dim and bright. They run at 5s and 7s, and set B starts 3s in, so the sets never pulse together. With "reduce motion" switched on, they stand still. **D:** header links get gold letters with a soft glow on hover. A filled button gets a red glow and an outline button a gold glow, wherever those classes are used, so the form buttons get them too. The changes fade in over 0.2s. |
| `app/page.js` | The home footer has the mooncake emblem (32px) beside its sentence. |

## How it was checked (by the AI)

- A throwaway dev server on port 3100 (port 3000 was free), stopped afterwards, `.next` deleted. Home returned 200, with no errors in the log.
- **Before and after at the same scroll depth.** A temporary `public/_scroll.html` (deleted, not in the repo) loaded the home page in a 1440 x 900 frame and scrolled it to 1400px, 2600px and the bottom. Before, it was flat dark blue with no stars. After, there are stars, the blue glow at the top and the mist at the bottom at every depth. The top of the home page (the hero) looks as before.
- The footer emblem shows at the bottom. The phone view at 390px in ខ្មែរ is fine.
- **Not checkable from outside:** the twinkle (a screenshot is a still), the hover glows, and smoothness while scrolling on a real phone. The student checks these.

## Student test, round 1 (2026-11-29, localhost)

The student saw every change, but **the twinkle was almost unnoticeable**. They also asked to add **B2 (drifting mist)**, and asked what A2 would be. The AI explained it: A2 on its own makes the sky scroll with the page, so it changes as you go down, which is the original complaint again, and it fits pages of different lengths badly. The AI proposed a **two-layer version (A1 + A2)**, and the student approved it.

## Round 2 (2026-11-29)

| File | Change |
|---|---|
| `app/globals.css` | **Twinkle, easier to see:** each set now has 8 stars (was 6). Each star has a bright core and a soft halo (`--star-glow`). They fade from 8% to full brightness (was 25%) every 3.5s and 4.5s (was 5s and 7s). **B2, drifting mist (`.mist-drift`):** a pale mist band (`--mist-drift`) along the bottom 38% of the window, twice the window's width and made of two identical halves. It slides left by exactly half in 80s, then repeats, so the loop has no jump. The pinned layer now has `overflow: hidden`, so the wider band can never cause sideways scrolling. **The near layer (`.night-near`, A2):** a see-through sheet as tall as the page (`body` is now `position: relative`), just in front of the pinned sky and behind the content. It holds soft cobalt and teal nebula clouds (`--nebula`, `--nebula-teal`) in a 1300px tile and 5 brighter haloed stars in a 900px tile, both repeating down the page. It scrolls with the page while the far sky stays still, which gives a sense of depth (parallax) with no JavaScript. With "reduce motion" switched on, the twinkle and the mist both stand still. |
| `components/NightSky.js` | Now renders the far layer (with the mist span added) and the near layer, and its comment explains both. |

**Checked by the AI:** the student's own dev server was running on port 3000, so no second server was started (two servers would both write `.next`). The screenshots were taken from the student's server, which had already reloaded the change. The same temporary `_scroll.html` helper was used and deleted. Side-by-side crops at 1400px and 2600px scroll showed the haloed stars, a nebula patch and the mist, but all still faint. **So the clouds and the mist were made one step stronger** (nebula 0.22 to 0.32, teal 0.18 to 0.26, mist 0.13 to 0.18, halo 0.28 to 0.32). Not checked again after that last tweak: the student's eyes decide.

**Note for Part 2:** the student's parked wish list has a "river-moon 2.5D mouse parallax" background. This two-layer sky is a small, scroll-only step in that direction (no mouse, no painting). It does not use up that idea, and Part 2 can build on it.

## Student test, round 2 (2026-11-29, localhost)

Everything worked, but: **the clouds were still too faint**, and **a straight horizontal line showed across the middle of the screen** (the student's screenshot, /browse).

**The line was a bug.** The near layer's third cloud sat at 96% of its 1300px tile, and its fade reached past the tile's bottom edge (96% + 70% of 14% = about 106%). The browser cuts a background off at its tile's edge and starts the next tile, which left a hard line every 1300px. The drifting mist had the same risk at its left edge (22% - 70% of 34% = below 0%), which would have made a vertical seam.

## Round 3 (2026-11-29)

| File | Change |
|---|---|
| `app/globals.css` | **The line fixed:** every cloud and mist patch now fades out inside its tile (centre ± 70% of its size between 0% and 100%), with a comment saying why. **Clouds stronger:** four clouds per tile (was three), larger, and stronger colours (`--nebula` 0.32 to 0.45, `--nebula-teal` 0.26 to 0.36). |

**Checked by the AI** (from the student's running server; no second server): a full-length /browse screenshot at 1440 x 4400. Its empty right margin was scanned row by row for sudden brightness jumps. The only jumps were in pairs, the top and bottom of single stars, plus the banner's edge. There was none at the tile edges (1300px, 2600px, 3900px), so the line is gone.

## Student test, round 3: PASSED (2026-11-29, localhost)

The student re-checked: the line is gone and the clouds are visible. Step 4 is DONE.
