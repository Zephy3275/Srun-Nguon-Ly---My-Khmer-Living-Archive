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

## Phase B: the hero slideshow (2026-12-04)

**What a visitor sees (luxury mode only; with it off the home page is unchanged):**
- The home banner becomes 16:9, like the paintings, at every width and zoom (at least 340 px tall; a phone crops the sides).
- It shows three living paintings: the animated hero, the river painting's moon (with a soft glow that breathes every 5 s) and Inspiration 7. They crossfade over 1.2 s.
- Faint round arrows sit at both sides and brighten when the mouse is on the banner. Dots under the title (the filled one is on screen) jump to a painting.
- The show moves on by itself once a minute, but not while the tab is hidden. Any arrow or dot starts the minute again. Two small buttons next to the dots, **PLAY | PAUSE**, start and stop it; the chosen one is lit in gold (gold letters on a gold fill).
- The browser remembers the last painting and the PAUSE choice (localStorage keys `lux-slide` and `lux-auto`), as in the prototype.
- The title is pulled up over the banner by 15% of its height (`max(110px, 8.4vw)`), with a softer start to its shading, so it covers the same share of the painting at any zoom (the prototype's fix for Inspiration 7's lantern).
- **Reduced motion:** no video is downloaded at all. Each painting shows its still first frame (the poster), with no auto-advance (PLAY | PAUSE is hidden), no crossfade and no moon pulse. The arrows and dots still work.

**How it works:**
- `components/HeroSlideshow.js` (new, client): the slides, arrows, dots and PAUSE / PLAY.
  - A video gets its `src` only when its painting is first shown, and only the painting on screen plays.
  - It waits for the saved painting to be read before loading anything, so a returning visitor does not download one they skip.
  - The moon painting is sized by the prototype's maths: the top 45% of the tall river picture, the moon centred 45% down the banner, covering it with no side gap. A ResizeObserver re-places it when the banner changes size.
  - It sets `body.moon-on` while the moon is showing, for phase C.
  - Labels: LX4 to LX10, so the arrows, dots and button are read in the visitor's language.
- `components/HeroBanner.js`: with `lux` on it returns the slideshow, otherwise exactly what it drew before.
- `app/page.js`: reads `getLux()` and passes `lux` and `lang` to HeroBanner.
- `app/globals.css`: five colour tokens (`--lux-arrow-bg`, `--lux-title-shade`, `--moon-glow-core/mid/edge`) and the "Luxury hero slideshow" section. The reduced-motion block now covers the slideshow too.
- **Left for phase C:** the moon painting does not yet continue into the river; for now every painting fades into the navy page, like the normal hero.

**AI check (2026-12-04):** throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free. Headless Edge was driven over DevTools: cookies set, size, zoom and reduced motion emulated, positions measured with `getBoundingClientRect`.
- **Luxury off:** no slideshow; the page is as before.
- **1536x730 laptop, each painting:** the banner is 1536x864 (16:9). Only the painting on screen has a video source, and it is playing. The moon painting covers the whole banner, with the moon's centre 45% down. The title covers 14.9% of the banner. No sideways scroll.
- **50% zoom:** the banner is 3072x1728 (still 16:9), and the moon still covers it, centred.
- **390x844 phone:** the banner is 390x340 (the minimum, sides cropped). The moon covers it, and the title covers 32% (the 110 px minimum, as in the prototype).
- **Khmer mode:** the labels are ចាក់ (PLAY) and ផ្អាក (PAUSE). The dots read គំនូរទី 1 to 3 and the arrows គំនូរមុន / គំនូរបន្ទាប់.
- **Reduced motion:** no video has a source (stills only), and PLAY | PAUSE is hidden.
- **The next arrow:** it moved to painting 2, paused the hero video and started the moon video.
- No console errors or warnings, and a clean server log. The screenshots match the prototype.
- **Not checked by the AI:** the crossfade and the 60 s auto-advance by eye, the hover on the arrows, a real phone.

**Student test: PASSED (2026-12-04, localhost):** everything works as intended, switching luxury off goes back to normal, it adapts at every zoom, and the paintings show as in the prototype.

**Change after the test (the student, 2026-12-04):** the one PAUSE / PLAY button, whose word flipped when clicked, was confusing. It is now **two buttons side by side, PLAY | PAUSE**, like the language switch. The chosen one is lit (`aria-pressed`, gold letters on `--lux-track`), and each is read aloud as LX7 / LX6. No new strings. AI check (CDP, 1280x800, both and Khmer modes): PLAY is lit by default; clicking PAUSE lights PAUSE and saves `lux-auto = 0`; Khmer shows ចាក់ | ផ្អាក; no console errors. Close-up screenshots look right.

## Phase C: the river background (2026-12-04)

**What a visitor sees (luxury mode, home page only; with it off the home page is unchanged):**
- Everything below the banner scrolls over the living river painting (the looped, upscaled Gemini Flow video).
- The river starts where the banner begins to fade, and **continues the moon painting exactly** (one picture, no seam, no repeat). With the hero or Inspiration 7 on screen, a navy cover hides the river behind the banner, so those two fade into navy as before. The cover fades away (1.2 s) only while the moon is showing.
- The river is pinned to the window and **glides**: as the page scrolls, the picture slides from the top of the river down to the dancers and the bonfire at the footer. On a phone the picture is about as tall as the screen, so it barely glides; it just fills the screen.
- A light sheen flows down the water, and 26 small glints flash on it, both kept to the river's shape by the mask.
- Over the river, the CURATED BY box, "What is a mooncake?" and the entry cards become see-through glass with a gold edge (as in the prototype).
- **Two readability fixes, found in the AI check (not in the prototype, which had sample text):** the entry count ("entries in the archive: 10") and the footer sentence sat straight on the bright water and the bonfire and could hardly be read. In luxury mode each now sits on the same glass (a small pill for the count, a glass strip for the footer).
- **Reduced motion (the student agreed):** no video, sheen, glints or glide. The river's still picture stays in place behind the page, and the cover changes at once.

**How it works:**
- `utils/luxPicture.js` (new): `pictureLayout(bannerWidth, bannerHeight, windowHeight)`, the prototype's maths in one place. It gives the picture's width, height and left edge, the moon video's top, and `cut` (where the river begins). Both `HeroSlideshow` (the moon painting) and `RiverBackground` call it with the same numbers, so they always agree without talking to each other. The picture is wide enough that the moon covers the banner AND the river below the cut fills a whole window.
- `components/RiverBackground.js` (new, client): the zone around the home page's `<main>`.
  - It pulls the zone up to the banner's 70% line and pushes its content down by the same amount, so nothing on the page moves.
  - It sets the cover's height and fade, and moves the picture on scroll (at most once per screen refresh). It re-measures when the banner, the content or the window changes size.
  - The video waits 0.8 s, so the banner's own video loads first. A screen wider than 800 px whose real pixel width is over 1440 gets `river_3k.mp4`; everything else, every phone included, gets `river_1440.mp4`.
  - It finds the banner by its class names (`.lux-hero`, `.lux-hero-frame`).
- `components/HeroSlideshow.js`: the moon placement now uses `pictureLayout()`, and also re-places on a window resize (the window's height now counts).
- `app/page.js`: in luxury mode `<main>` is wrapped in `<RiverBackground>`; glass styles for the info box (`cardLux`), the count (`countLux`) and the footer (`footerLux`). `components/ContextAbout.js`: a `lux` prop and its glass style (`sectionLux`).
- `app/globals.css`: four colour tokens (`--river-sheen`, `--river-sheen-cool`, `--glint-core`, `--glint-halo`) and the "Luxury river background" section. The layers: banner `z-index` 2 > content 1 > river 0 > night sky -1. Entry cards turn to glass only inside the river zone (`.lux-river-content .entry-card`), so /browse keeps its cards. The reduced-motion block covers the river.

**AI check (2026-12-04):** throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free. Headless Edge was driven over DevTools: cookies set, size, zoom and reduced motion emulated, positions measured.
- **Continuity:** at the banner's 70% line the moon video and the river show the same point of the picture, at the same width and left edge:

  | Size | Moon video | River |
  |---|---|---|
  | 1536x730 | 0.2691 | 0.269 |
  | 67% and 33% zoom | 0.2691 | 0.2691 |
  | 1920x950 (Khmer) | 0.2691 | 0.269 |
  | 390x844 phone | 0.2609 | 0.2607 |

- **Nothing moved:** the content starts exactly at the banner's bottom in every case (0 px difference).
- **The glide:** at the end of the page the river's bottom edge meets the window's bottom edge (0 px) at 1536x730. The river fills the window at every scroll position checked.
- **The cover:** opacity 1 on the hero slide, 0 on the moon. At 33% zoom it only fades once it scrolls into view (the browser skips off-screen fades); after an arrow round trip it is 0.
- **Video choice:** 3K at 1536 and 1920 wide, 1440 on the phone. With reduced motion there is no video, no sheen, and no glide at the bottom of the page.
- No sideways scroll anywhere, no console errors or warnings, and a clean server log.
- **Screenshots:** the moon flowing into the river behind the title; the glass boxes and cards over the river; the bonfire behind the last card; the count pill and the footer strip readable (after the fix).
- **Not checked by the AI:** smoothness of the glide on the student's laptop (3K video + glass blur is the heaviest part of the site; if it stutters, the first thing to try is the 1440 video everywhere), and a real phone.

**Student check (2026-12-04): looks good.** The 3K video is kept as it is (the student: it does not matter much). The two readability fixes were welcome.

## Phase D: the gate intro (2026-12-04)

**What a visitor sees:** the moment they turn LUXURY on, a 4-second clip covers the whole window, header included: the camera passes through a moon gate at night into a blossom garden (Gemini Flow, made from the night-gate painting, Inspiration 6, Adobe Stock; credit in phase G). It then fades away (0.9 s), and the page underneath is already in luxury mode. A SKIP button (LX3, រំលង in Khmer) sits in the bottom right corner; Escape also ends it.
- It plays ONLY when the switch is turned on: never on a normal visit, a refresh, another page, or when switching off.
- **Reduced motion:** it never plays; the switch simply turns luxury on.

**How it works:**
- **One change from the plan:** instead of a note read after the refresh, the switch sends a `lux-intro` signal the moment it is clicked on. The plan's way would have shown the page flash into luxury before the gate appeared.
- `components/GateIntro.js` (new, client): listens for that signal and plays `/lux/gate/gate_intro_4s.mp4`, with `gate_still.jpg` as its poster, so the first frame shows at once. It moves the keyboard focus to SKIP and ends on the clip's end, SKIP or Escape. If the clip cannot play, it simply ends.
- `app/layout.js`: renders `<GateIntro>` on every page. It draws nothing until the signal, and the layout keeps it mounted while the page redraws, so the gate stays on screen through the switch.
- `components/LuxurySwitch.js`: sends the signal when it is turned ON, before setting the cookie and refreshing.
- `app/globals.css`: a `--lux-skip-bg` token and the "Luxury gate intro" section (`.lux-intro`, `.fade`, `.lux-skip`).

**AI check (2026-12-04):** throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free. Headless Edge clicked the real switch.

| Case | Result |
|---|---|
| Home | The gate is on screen and playing 0.15 s after the click, with SKIP focused; luxury is not on yet. At 1.75 s the page under it is already in luxury mode (slideshow present). It ends by itself after the clip. |
| Browse, Khmer | SKIP reads រំលង; clicking it starts the fade at once. |
| Login | Escape starts the fade. |
| Every case | A reload with luxury on: no intro. Switching OFF: no intro. |
| Reduced motion | No intro at all; luxury still turns on. |

- No console errors or warnings, and a clean server log. The screenshot shows the garden mid-clip with SKIP in the corner.
- **Not checked by the AI:** how it feels by eye (the moment the page appears behind the fade).

**Student test: PASSED (2026-12-04, localhost):** the intro plays when luxury is turned on, the page loads under it, and SKIP works. The change from the plan (a signal instead of a note) was accepted.

## Phase E: login and sign-up (2026-12-04)

**What a visitor sees (luxury mode only; normal mode is unchanged):**
- **The backdrop:** on /login and /signup, the night-gate painting (the gate clip's first frame) fills the window behind the heading and the glass form, under a navy shading, with a very slow zoom (30 s in, 30 s out).
- **Passing through the gate:** after a SUCCESSFUL log in or sign up, the gate clip fades in over that same picture (0.6 s, same shading). It then plays, and the shading lifts as the camera passes through the gate into the garden. Meanwhile the site goes home underneath as it always did, and the home page appears when the clip fades. SKIP and Escape work as in the intro.
- **A failed log in or sign up:** the form's error, exactly as before, and no clip. (The forms return before the new line.)
- **Reduced motion:** the still stands without the zoom, and a successful log in goes straight home with no clip.

**How it works:**
- `components/GateBackdrop.js` (new, server): one decorative `<div>`, a fixed layer behind the page (above the night sky). The look is in `globals.css` (`.lux-gate-backdrop`: the still and the slow zoom in `::before`, the shading in `::after`).
- `app/login/page.js`, `app/signup/page.js`: read `getLux()` and show `<GateBackdrop />` in luxury mode.
- `components/GateIntro.js`:
  - A new exported helper, `passThroughGate()`, sends the gate signal with `pass: true`, but only when the page is in luxury mode (`<body class="lux">`).
  - The pass-through version fades in over the still with a matching shade (`.lux-intro.pass`, `.lux-intro-shade`). It starts the clip after 0.6 s and lifts the shade (`.bright`, 1.6 s).
  - The plain intro from phase D is unchanged.
- `components/LoginForm.js`, `components/SignupForm.js`: one import and one line each, `passThroughGate()`, placed after Supabase reports success and just before the existing `router.push("/")`. Nothing about how logging in or signing up works changed.
- `app/globals.css`: two shading tokens (`--gate-shade-top`, `--gate-shade-bottom`), the pass-through styles, the backdrop section and its reduced-motion rule.

**AI check (2026-12-04):** throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free. Headless Edge was used. **A real log in was NOT done by the AI** (it must not use the student's passwords), so the pass-through was started by sending the same signal the forms send on success.

| Case | Result |
|---|---|
| /login, luxury off | No backdrop. The page is not in luxury mode, so `passThroughGate()` does nothing. |
| /login, luxury on | The backdrop is shown and zooming. Signal: at 0.2 s the clip is fading in (opacity 0.47, shade 1); at 0.9 s it plays and the shade is lifting (0.91); at 2.2 s the shade is 0; then it ends and is removed. |
| /signup, Khmer | The backdrop is shown and the Khmer labels are readable. |
| /signup, 390 px | The backdrop is shown; no sideways scroll. |
| Reduced motion | The backdrop has no zoom, and the signal plays nothing. |

- No console errors or warnings, and a clean server log. Screenshots: the gate behind the login form; the garden after passing through, with SKIP; sign-up in Khmer and on a phone.
- **Not checked by the AI:** a real successful log in and sign up, and a failed one, in the browser.

**Student test: PASSED (2026-12-04, localhost):** the gate backdrop and the clip work as in the prototype; a wrong log in shows the normal error with no clip; a real log in plays the clip and lands home.

## Phase F: the zodiac banners (2026-12-04)

**What a visitor sees (luxury mode only; normal mode keeps the painted strips):**
- On Browse and Contribute, the banner becomes the tall Chinese zodiac wheel (40% of the window width, at least 220 px; the bottom fades into the page) and it slowly turns. The moon in the middle stays still with a soft pale pulse.
- Under the banner, at the right, are two small choices in the same pill style as PLAY | PAUSE:
  - **WHOLE WHEEL | RINGS ONLY:** all three rings turn together, or only the two rings of characters turn, in opposite directions, while the animals stay upright.
  - **SLOW | FAST:** one turn in 3 minutes or 1 minute.
  - The defaults are WHOLE WHEEL and SLOW. The browser remembers the choices (`lux-zw`, `lux-zs`), and they are the same on both pages.
- **Reduced motion:** the wheel and the moon stand still, and the choices are hidden.
- **Placement (the AI's choice, delegated by the student):** under the banner, at the right of the page's widest column. That is close to the wheel without covering the painting or its faded edge.

**How it works:**
- `components/ZodiacBanner.js` (new, client):
  - The still picture (`zodiac_base.webp`, shrunk in phase A), with the three ring layers on top in a square measured on the painting (centre 1376, 766; outer ring radius 747 px of 2752 x 1536).
  - The two choices are buttons with `aria-pressed`, grouped and labelled LX15 / LX16, with words LX11 to LX14.
  - The spin speed is a CSS variable (`--zspeed`).
- `components/PageBanner.js`: with `lux` on it returns the zodiac banner, otherwise exactly what it drew before. `app/browse/page.js`, `app/contribute/page.js`: read `getLux()` and pass `lux` and `lang`.
- `app/globals.css`: two glow tokens and the "Luxury zodiac banner" section.
  - The picture covers the banner with CSS alone: `width: max(100%, banner height x 2752 / 1536)`, centred.
  - The spin keyframes; the moon reuses the hero's `moon-breathe`.
  - The reduced-motion rules.
- **A bug found and fixed in the AI check:** the first reduced-motion rule used shorter selectors than the spin rules. A media query adds no weight, so the spin rules won and the wheel kept turning under reduced motion. The reduced-motion selectors now repeat the spin rules exactly. The earlier phases' reduced-motion rules were checked too: they already match.

**AI check (2026-12-04):** throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free. Headless Edge was used.

| Case | Result |
|---|---|
| Luxury off (Browse, Contribute) | The painted banners, unchanged. |
| 1536x730 | The banner is 1536x614 and the picture covers it. WHOLE WHEEL and SLOW are pressed by default. The wheel turned 6.0 degrees in 3 s (expected 6 at 180 s per turn). |
| RINGS ONLY + FAST, clicked | In 3 s the inner ring turned +18.1 degrees (expected 18), the outer ring -12.9 (expected -12.9 at 1.4 x 60 s), and the animals 0. Saved as `rings` / `fast`. A reload keeps both choices. |
| Contribute, Khmer | The choices read កង់ទាំងមូល \| រង្វង់ប៉ុណ្ណោះ and យឺត \| លឿន, with Khmer group labels. |
| 390 px phone | The banner is 390x220 and covered. The choices fit in one row; no sideways scroll. |
| Reduced motion (both spin styles, after the fix) | No animation on the wheel, the rings or the moon; no choices shown. |

- No console errors or warnings, and a clean server log. The screenshots show the wheel and the pills under it; in RINGS ONLY the character rings have moved and the animals are upright.
- **Not checked by the AI:** how the turning feels by eye at both speeds.

**Student test: PASSED (2026-12-05, localhost):** the zodiac spins as in the prototype, both choices work, and it shows only when luxury is on.

## Phase G: checks and docs (2026-12-05)

**Before starting:** the student's laptop ran out of battery and had to be restarted. Checked afterwards: the working tree is clean, `experiment` = `origin/experiment` (all six phase commits are pushed), `git fsck` found no damage, and all 16 files in `public/lux/` are there.

**The full pass (AI, throwaway `next dev -p 3100`, stopped afterwards, `.next` deleted; port 3000 was free):**
- **125 page loads.** Every logged-out page (`/`, `/browse`, an entry, its edit page, `/contribute`, `/my-entries`, `/review`, `/login`, `/signup`, an unknown page) in all three language modes, with luxury on and off, at 1280 and at 390 px wide, plus the reduced-motion pages.
- **On every load:** no sideways scroll, the right `lux` class and `<html lang>`, and no console errors, warnings or failed requests (the unknown page's 404 aside).
- **Reduced motion, luxury on** (home, Browse, Contribute, login, sign-up): no luxury video has a source, and the browser reports 0 running animations in the luxury parts. (A first scan listed the river glints as animated; they are `display: none`, so nothing runs: confirmed with `document.getAnimations()`.)
- **Not covered by the AI:** the logged-in pages with luxury on (MY ENTRIES, Review; they keep the normal look apart from the header switch), and a real phone.

**Secret scan:** every line added since `47c584b` (the Part 2 handoff), the media aside: no key, token, project URL or password pattern.

**README updated:**
- **Section 1:** visitors can turn on LUXURY mode.
- **Section 2:** a new "simple by default, richer by choice" item (what luxury mode adds, the `lux` cookie, still pictures under reduced motion). Also when its videos load and the smaller river video for phones, the 2026-12-05 phone check, and 185 interface strings (all with Khmer; was 167).
- **Section 3:** luxury mode is front end only, with `utils/lux.js`, `public/lux/` and this changelog.
- **Section 5:** four rows (Gemini remakes and the zodiac picture; Gemini Flow clips; Claude Code's prototype, loop, upscale, zodiac cut and the six-step build; Gemini 4 Neon's Khmer for the new strings, used as drafted). Two new "AI got it wrong" items: the zodiac kept turning under reduced motion, and the count and footer were unreadable on the river.
- **Section 6:** credits for every luxury picture and clip, with the student's sources (Adobe Stock for the night gate; AIMIRCG and Behance originals remade by Gemini; the zodiac made by Gemini) and the laptop tools (ffmpeg, Real-ESRGAN). **UNSURE:** the names of the original artists on AIMIRCG and Behance are not recorded.

**Luxury mode is DONE (phases A to G).** What is left is the student's call: the merge of `experiment` into `main` (Vercel deploys `main`, so none of Part 1 or Part 2 is live until then), and a look at the live site afterwards.
