# CHANGES14.5 - Luxury mode (UI/UX overhaul Part 2)

Luxury mode is an opt-in look built from the approved prototype (`../Week14/UX_UI_Part2.md/Prototype/luxury.html`, outside the repo). It is **off by default**: with it off, the site is exactly what Part 1 left. Built in phases, one commit each; the plan is `OVERHAUL_NOTES_2.md` section 6. This file grows one section per phase.

## Phase A: the switch and the media (2026-12-04)

**What a visitor sees:** a LUXURY switch at the right end of the header, after the language switch. It is a gold outlined pill with a small knob. Off, the knob is grey and on the left. On, the knob slides right and turns gold, and the pill glows softly. In this phase, turning it on changes nothing else on the page. The later phases hang their looks on it.

**How it works:**
- `utils/lux.js` (new): `getLux()` reads the `lux` cookie on the server. `"1"` means on; no cookie or any other value means off.
- `components/LuxurySwitch.js` (new, client): a `<button role="switch" aria-checked>`. Pressing it writes `lux=1` or `lux=0` (one year, `path=/`, `samesite=lax`) and calls `router.refresh()`, the same pattern as `LangSwitch.js`. Because the server reads the cookie, the page arrives already in the right mode, with no flash of the other one. Screen readers hear LX2 ("Luxury mode: moving paintings and effects").
- `app/layout.js`: reads `getLux()`, gives `<body>` the class `lux` when it is on, and passes `lux` to the header.
- `components/SiteHeader.js`: shows `<LuxurySwitch>` after `<LangSwitch>`.
- `app/globals.css`: four colour tokens in `:root` (`--lux-track`, `--lux-track-on`, `--lux-wash`, `--lux-glow`) and a new "Luxury mode" section at the end (`.lux-switch`, `.lux-knob`). Under reduced motion the knob jumps instead of sliding.
- The cookie holds only "on" or "off", nothing about the visitor.

**Strings:** LX1 to LX16 and L4 ("Language") now have Khmer. It is Gemini's draft, which the student provided in `../Week14/UX_UI_Part2.md/Luxury_mode_strings_khmer_GeminiTranslated.md`. A one-off script copied it byte for byte into `../Week13/Language_Toggle_Files/gen_strings.js` (the AI typed no Khmer), and the generator was re-run. The diff of `utils/strings.js` only adds those lines and fills L4. Before the change, the generator was checked to reproduce the old file exactly. Only LX1, LX2 and L4 are used so far; the rest wait for their phases.

**Media, in `public/lux/` (about 26 MB), copied from the prototype folder:**

| Folder | Files | Used in |
|---|---|---|
| `hero/` | `hero_loop.mp4` (1.1 MB), `moon_band.mp4` (3.4 MB), `insp7_loop.mp4` (2.2 MB), and a poster `.jpg` for each | phase B, the slideshow |
| `river/` | `river_1440.mp4` (4.5 MB), `river_3k.mp4` (8.0 MB), `river_poster.jpg`, `river_mask.png` (360x640, the river's shape, taken out of the prototype's `river-mask.js` data URI) | phase C, the river |
| `gate/` | `gate_intro_4s.mp4` (3.6 MB), `gate_still.jpg` | phases D and E |
| `zodiac/` | `zodiac_base.webp` (**shrunk from 2752 px / 1.4 MB to 2000 px / 408 KB**; same shape, so the ring positions in % still match), `zodiac_ring_inner/mid/outer.webp` (1494 px, unchanged) | phase F |

Nothing in phase A loads these files yet. The largest is 8 MB, far under GitHub's limits (a warning at 50 MiB a file, a block at 100 MiB).

**AI check (2026-12-04; throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free):**
- Home with no cookie, `lux=0` and `lux=yes`: switch `aria-checked="false"`, no body class. With `lux=1`: `aria-checked="true"`, `<body class="lux">`. With `lang=km`: label ប្រណីត and the Khmer read-aloud text. The language switch's read-aloud label is now ភាសា.
- `/`, `/browse`, `/contribute`, `/login`, `/signup`, `/my-entries` and `/review` gave 200 with luxury on, in both and Khmer modes; an unknown page gave 404. All nine media files are served with the right type. No errors or warnings in the server log.
- Screenshots (headless Edge; a temporary `public/_setlux.html` set the cookies, then it was deleted): off, on and Khmer at 1280 px, all on one row; at 390 px the switch wraps onto its own row under LOG IN / SIGN UP / language.
- **Not checked by the AI:** clicking the switch in a real browser (the refresh), the hover glow, a logged-in header (a reviewer's header is the widest), and the console.

**Student test: PASSED (2026-12-04, localhost).** The switch turns on and off, stays on across pages and refreshes, and shows ប្រណីត in Khmer. Logged in as the reviewer, the header's extra links wrap down a little; the student finds that normal.
