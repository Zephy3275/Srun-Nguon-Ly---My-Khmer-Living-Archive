# UI/UX OVERHAUL - Living notes and handoff

> **How to use this file.** It is the living note for the UI/UX overhaul only. `docs/PROJECT_NOTES.md`
> is deliberately **not** mirrored for the overhaul's details (the student's decision); since 2026-10-23 it is
> current for Sprint 3 and only says that the overhaul is in progress but paused. In a new chat read, in this
> order: `AGENTS.md`, `docs/PROJECT_NOTES.md`, then this file. **Update this file in place as the overhaul
> progresses.**
>
> The longer reasoning, palette tables and mockup prompts live outside the repo, on disk, in
> `../Week8/UX_UI_Overhaul/` (relative to the repo folder): `01_Image_Generation_Options.md` and
> `02_Overhaul_Plan_and_Mockup_Briefs.md`. This file is the self-contained summary. The three mockup prompts are
> copied into the repo as `docs/UI-UX overhaul/MOCKUP_BRIEFS.md` so any chat can read them. Do not put keys,
> tokens or passwords in this file or anywhere in the repo (the repository is public).

> **STATUS (2026-11-29): PART 1 FINISHED (section 12 "PROGRESS"). PART 2 continues in `OVERHAUL_NOTES_2.md`: read that first.** Earlier status (2026-11-27): resumed after the final deadline, section 12. It says
> what changed in the site and the rules since the pause, and what comes next. Sections 1 to 11 are the history
> of Weeks 8 and 9; where they conflict with section 12, section 12 wins.
>
> **OLD STATUS (2026-10-23, history): IN PROGRESS, ON PAUSE (the student's choice).** Sprint 3 starts with Lab 10
> "The Gate" (every new entry waits for review), which takes priority. The overhaul was the student's own idea at
> the end of Sprint 2, outside the Sprint 2 scope, and it is still important; it resumes when the student says so.
> **Do not touch styling, colours, fonts or images while it is paused** unless the student asks.

Status as of 2026-10-23: **P1 (tokens), P2 (retheme), P3 (fonts) and P4a (night sky, moon phases, the Gemini-painted
home hero) are DONE, student-checked, committed and shipped** (merged into `main` at `97e1a73`; the live check of the
new site was "flawless"). Changelogs: `CHANGES7.5_CssVariables.md`, `CHANGES7.5_Retheme.md`, `CHANGES7.5_Fonts.md`,
`CHANGES7.5_HeroSky.md`, `CHANGES7.5_Atmosphere.md`, `CHANGES7.5_HeroPainting.md` (all in this folder). Palette and
fonts were decided by the AI ("you cook it") and are now in use everywhere through the CSS variables in
`app/globals.css`. **When it resumes, the next step is P4b** (see section 11). `docs/PROJECT_NOTES.md` carries a short
pointer to this file.

---

## 1. Where the project stands

- Sprint 2, Week 8 ("The Proof"). All items from the two outside testers are **done, tested by the
  student and committed** on branch `experiment`: group A (bugs: lock forms, autofill, hard-stop
  limits), group B (small UI polish), group C (sticky `SiteHeader`, shared `PageHeading`/`BackLink`,
  mooncake `Loader`), and the professor-required **contributor field** (SQL already run on the
  shared database). Changelogs: `docs/sprint 2/CHANGES7_*.md`. Dropped on purpose: making
  sweetness/saltiness required. Skipped on purpose: the English/Khmer language toggle.
- **(Update 2026-10-20: item 1 below, the merge, is DONE; items 2 and 3 are still to confirm. See section 11.)**
- **Postponed (the student chose the overhaul first):**
  1. Merge `experiment` into `main`, push, let Vercel deploy (the student does it).
  2. A final live pass on the Vercel URL with the regression list in `PROJECT_NOTES.md`.
  3. Test-data cleanup: 8 test entries are still on the live site (the student's and friends' tests,
     including a `<script>alert(1)</script>` title). Delete them **by listing their ids first and
     deleting by those exact ids**, not with a broad rule (a rule like "photo_url not like
     '/images/%'" would also match any real entry added later with an uploaded photo). Deleting a
     row does not delete its photo in Storage. Leftover test accounts can go too.
     **Step 1 (read-only, run in a fresh SQL Editor tab): list them.** It should show 8 rows, none of the
     9 real entries (those have `/images/...` photo paths):
     ```sql
     select id, title, contributor, photo_url
     from entries
     where photo_url is null or photo_url not like '/images/%'
     order by created_at;
     ```
     **Step 2:** the student pastes the result to the AI, which writes a `delete from entries where id in (...)`
     with exactly those ids. The student runs it by hand. Never delete with a broad rule.
     **Tagging the submitted state** (after merging to `main`): `git tag week8-submission` and
     `git push origin week8-submission`.
  4. "Ask the author" prep: the student said to ignore it.
- Branch: `experiment`. `main` is what Vercel deploys.

## 2. The overhaul brief

- **The professor said** (as relayed by the student, no exact wording): get off the **default
  design**, meaning the current dark gray + mint-green look. The student wants the **entire
  website** redesigned, with a theme that fits the archive: **Chinese-style mooncake**.
- **The professor's instruction is simply: get off the default design.** The student's reading is
  final and needs no exact wording or rubric text (student's decision, 2026-10-19): **do not ask for it
  again.** The student wants the whole site to look like THEIR archive: Chinese-style mooncake.
- **(Update 2026-10-20: the deadline has passed and the student merged and shipped; the bare-minimum list below is history.)**
- **Deadline (confirmed by the student): Monday 2026-10-19, 11:59 PM.** Plan, in the student's words: submit
  the **bare minimum first** to meet the deadline, then **keep working on the overhaul** until the UX/UI is done
  or satisfactory. So the overhaul does not have to be finished by the deadline; what must be safe by then is
  the finished Week 8 work.
- **Bare minimum before 11:59 PM (recommended; the student does the git and SQL steps):**
  1. Commit the docs, then merge `experiment` -> `main` and push; Vercel deploys. The live site has none of
     the Week 8 work yet (6 commits are only on `experiment`).
  2. Delete the 8 test entries (list their ids first, delete by those ids) so no placeholder entries show.
  3. A quick live pass on the Vercel URL (regression list in `PROJECT_NOTES.md`).
  4. Tag the submitted state (for example `git tag week8-submission` on `main`) so the project can always be
     returned to exactly what was submitted.
- **After submitting:** continue the overhaul on `experiment` with the phases below (P0 moodboard/mockups, P1
  tokens, P2 palette, and on), merging again when it is satisfactory. If a small piece (P1 + P2) is finished and
  tested before 11:59 PM, it may go in; otherwise do not risk the submission.
- The student already likes the artwork made with Gemini for the favicon and the loader: deep navy,
  warm gold, jade teal.

## 3. Facts measured in the repo (2026-10-19)

- 119 hard-coded colour uses, only **11 distinct colours**, in **24 files** (`#2E3644` 23x,
  `#2EE6A8` 22x, `#97A1B3` 17x, `#1C222C` 16x, `#E8EDF2` 13x, `#E86A5A` 10x, `#C7CFDB` 6x,
  `#7C8698` 6x, `#14181F` 3x, `#5A6373` 2x, `#F0998D` 1x) plus two `rgba()` uses.
- 25 uses of one font: `'Courier New', monospace` (the "typewriter" look is part of the default
  design). Body font is the system sans-serif set in `app/layout.js`.
- Shared pieces already in place (group C): `components/SiteHeader.js` (sticky bar), `AuthHeader.js`,
  `PageHeading.js`, `BackLink.js`, `Loader.js` (two looks: the rich two-layer picture for big sizes,
  the plain icon for buttons), and the classes in `app/globals.css` (`.nav-link`, `.nav-btn`,
  `.btn-filled`, `.btn-outline`, `.back-link`, `.loader-icon`, `.loader-rings`, the autofill and
  disabled rules, a focus ring). Images: `app/icon.png` (favicon), `public/loader-rings.png`,
  `public/loader-center.png`.
- Styling convention (AGENTS.md): inline style objects or a plain CSS file. No CSS frameworks, no
  component libraries.

## 4. Decisions (all OPEN until the student decides)

| # | Decision | Options | Recommendation |
|---|---|---|---|
| 1 | Palette | **A Midnight & Gold** (dark navy `#0A1630`, cards `#112347`, text cream `#F5ECD7`, gold `#E8B84B`, cinnabar button `#C8372D`); **B Cream & Cinnabar** (light: page `#FBF3E2`, text `#2A1A12`, red `#B3261E`, deep gold `#8A5A00`); **C Lacquer** (page `#190E0F`, cards `#2A1819`, gold `#E3B359`, cinnabar `#C8372D`). All pass WCAG contrast (calculated). | **A**: matches the favicon and loader, clearly off the green, lowest risk. Decide after seeing mockups. |
| 2 | Main button in A | cinnabar red + cream text (4.8:1) or gold + navy text (9.7:1) | pick when mockups are seen |
| 3 | Typography | system fonts only, or a serif for English headings + a Khmer font via `next/font/google` (part of Next.js, not a new dependency) | the serif + Khmer font; **check Khmer on real pages** |
| 4 | Ornament level | minimal (palette, type, few moon motifs) or rich (patterns, hero illustration, moon-gate photo frames) | start minimal, add ornament after the new colours are seen |
| 5 | Scope and order | whole site (the student's wish) | phases below; after phase 2 the site already looks new |

Chinese-style vocabulary to use (shapes only, never new words): full-moon circle, a row of moon
phases as a divider, circular "moon gate" photo frames, faint window-lattice or cloud-scroll
patterns, gold hairline frames, a blank red seal square, the carved mooncake-mould pattern. The
student's Khmer and Chinese text is theirs alone (AGENTS rule 6); never add or alter heritage text.

### Decision log (updated 2026-10-20; supersedes the OPEN table above)

| # | Decision | Result |
|---|---|---|
| 1 | Palette | **Decided by the AI ("you cook it"): "Midnight & Gold"**: midnight blues, moon cream and gold, cinnabar-red main button, then enriched with cobalt and teal glows and stars (see `CHANGES7.5_Retheme.md`, `CHANGES7.5_Atmosphere.md`). No A/B/C mockups were made. |
| 2 | Main button | cinnabar `#B8301F` with cream text (5.1:1; the first red `#C8372D` was only 4.42:1) |
| 3 | Typography | **Done (P3):** Cormorant Garamond headings, Jost body and labels, Noto Serif/Sans Khmer, via `next/font/google` (`CHANGES7.5_Fonts.md`). Student-checked, Khmer fine. |
| 4 | Ornament level | **Rich, built in steps.** The student wants it "majestic": a painted hero from Gemini is in; lattice, arch frames, gold hairlines, motion are next. Photo-style and CSS pieces only, no heritage text. |
| 5 | Order | P1, P2, P3 done; P4 split into P4a (sky, hero), P4b (structure), P4c (cards, entry page), P4d (forms, 404). |

## 5. Proposed phases (one commit each; student commits; plan before code)

| Phase | What | Visible change | Risk |
|---|---|---|---|
| P0 Design brief | a small **moodboard** (5-8 reference screenshots the student saves, e.g. in `../Week8/UX_UI_Overhaul/inspiration/`, with notes on what they like or dislike: colours, shapes, spacing, mood; searches such as "Chinese mid-autumn festival website design", "moon gate web design", "Chinese lattice pattern UI", "red and gold luxury website", "tea house website design"; ideas only, never copy their images into the repo) -> the AI extracts palette, patterns and type -> generate 2-3 homepage mockups -> pick one | none | low |
| P1 Tokens | move the 11 colours and the font into CSS variables in `app/globals.css`; replace hex values in the 24 files with `var(--...)`; **no visual change on purpose** | none | low (mechanical) |
| P2 Retheme | change the token values to the chosen palette; fix what breaks (error colour, borders, shadows) | new colours | low-medium |
| P3 Typography | new fonts incl. a Khmer font; check Khmer on every page | yes | medium |
| P4 Layout and ornament | header, homepage hero, entry cards, browse, entry page, forms, login/signup with the motifs; generated images and patterns | big | medium-high |
| P5 Motion and polish | hover/focus states, loader colours, reduced-motion care | yes | low |
| P6 Responsive and contrast pass | phone widths; recompute contrast; Khmer on every page | no | low |
| P7 Docs and regression | changelog, notes, must-not-regress checklist, then the postponed merge and live pass | no | low |

P4 pages: homepage (identity block, "About the mooncake" in `ContextAbout.js`, card grid), browse
and search, entry page, add/edit form with photo preview, login, signup, loading page, header, and
the default Next.js 404 page (not styled yet).

## 6. Rules for the overhaul

- All AGENTS.md hard rules stand: no new dependencies (only next, react, react-dom, the two
  Supabase packages; `next/font` is part of Next), do not touch `package.json`,
  `package-lock.json`, `next.config.mjs`, `.gitignore` unless the task names them, **no secrets in
  any file**, keep diffs scoped (say which file and why before editing beyond the ask), Khmer text
  first-class and never altered.
- **One agent edits the repo** (Claude Code). Antigravity/Gemini only generates images into
  `../Week8/Gemini_images_from_antigravity/`. Never let two agents edit the same files.
- **Khmer and English text stays live text on the page, never inside a generated image** (image
  models garble Khmer script).
- Image weight: crop and compress before anything enters the repo (targets: hero <= 250 KB, textures
  <= 100 KB, icons a few KB). The favicon went from 1.6 MB to 4 KB. A one-off script using the
  `sharp` already present in `node_modules` worked well; it is not a project dependency.
- Nothing in the 9 real entries changes, only how they look. Contrast stays at WCAG AA
  (recompute after P2 and at P6).
- Working agreement (same as Labs 6-7 and Week 8): propose a short plan, wait for approval, small
  scoped steps, show diffs. **The student commits and pushes**, in their style
  (`Sprint 2, week8: <what> (AI-assisted)`). SQL (if any ever) is run by the student by hand.
- Changelog files: put them in this folder. **Ask the student which prefix to use** (suggestion:
  `CHANGES8_<Name>.md`; Week 8 so far used `CHANGES7_*` in `docs/sprint 2/`).

## 7. Image generation (what was verified)

- **Works today, free of setup:** Antigravity's Gemini opens a built-in image sub-agent
  (`image-generator`) and saves the file straight into the workspace. Confirmed by a real test: a
  773 KB `mooncake.jpg` in `Week8/Gemini_images_from_antigravity/`. Quota is unknown (Google does
  not publish it).
- **Google AI Studio keys and images: tested, result HTTP 429.** The error says the free-tier quota for
  `gemini-3.1-flash-image` is `limit: 0` (requests and input tokens). Google's pricing page agrees: no free
  image output on any Gemini image model, though the key's model list shows them. So the key route is
  paid-only and was **dropped**. (An earlier attempt that returned 400 had only sent the placeholder text
  instead of the key.)
- FLUX through MCP (`claude mcp add --transport http FLUX https://mcp.bfl.ai`) is real and official but
  paid (OAuth login, credits). `ai-cli` needs a Vercel AI Gateway key and a global npm install. Both
  are optional extras. Details in `01_Image_Generation_Options.md`.
- `../Week8/Gemini_models_from_API_keys.md` is the student's saved model list. **It contains an API
  key. It must never be copied into the repo.**

## 7b. UI libraries and tools (decided 2026-10-19)

The student looked at Magic UI, React Bits and Motion. **None of them is used.**
- **No MCP is needed for any of them.** They install by copy-paste or a command-line tool; Magic UI has an
  optional MCP add-on for AI editors.
- **Magic UI:** built on shadcn/ui; needs Tailwind CSS plus the shadcn setup, which installs packages. Breaks
  AGENTS.md ("no CSS frameworks, no component libraries", and rule 1, no new dependencies).
- **Motion** (successor of Framer Motion): `npm install motion` is a new dependency. Breaks rule 1.
- **React Bits:** components are copied into the repo as source files; a plain-CSS variant (`JS-CSS`) exists
  with no Tailwind; some components may need extra packages (GSAP, Three.js), which was NOT checked per
  component. Whether copying a component counts as using a "component library" is a rule question only the
  professor can settle; the student chose not to ask and not to use it.
- The Sprint 2 amendment in AGENTS.md shows the only legitimate way to add a package: the instructor names
  the exact package. The AI must not amend AGENTS.md.
- **We do not need them.** Fades, hover effects, glowing borders, marquees and turning rings are plain CSS
  (`@keyframes`, `transition`), as the loader already proves. If the student likes an effect from one of
  those sites, rebuild its LOOK in plain CSS without installing anything. Restraint also suits a heritage
  archive, and phones load plain CSS faster.
- **CLI vs MCP vs skill, in one line each:** a CLI is a command you type; an MCP is a plug that gives an AI
  tool a new ability (generate images, drive a browser); a skill is a pack of instructions. None is required
  for this overhaul. The one optional setup worth considering later is a **browser tool** so the AI can open
  the running site and take screenshots itself (Claude in Chrome exists as an extension; it was NOT connected
  in this session and its install was not checked). The student's own screenshots already work well.

## 8. Practical lessons from Week 8 (keep following them)

- **Never run `next build` while the student's `npm run dev` is running**: both write `.next`, and a
  build once broke their session (CSS and JS stopped loading, login "stopped working"). Check
  port 3000 first (`Get-NetTCPConnection -State Listen -LocalPort 3000`). With a dev server up,
  verify by requesting pages from it instead. After a build, delete `.next`.
- To check rendered HTML without a browser: start a throwaway `next dev -p 3100`, `curl` the pages,
  stop it, delete `.next`.
- When several unrelated things break at once right after a change, suspect the environment
  (stale cache, two processes) before the code.
- The student's browser tests are the real visual check; say clearly what could not be checked
  from outside (looks, sticky behaviour, Khmer rendering, narrow windows).

## 9b. SHORT opening message for the next chat (use this one; section 9 below is the original, now outdated)

```
NOTE: this overhaul is PAUSED (since 2026-10-23) while I do Sprint 3 / Lab 10. Only continue it when I say so.
Continuing the UI/UX overhaul of my Khmer Living Archive (started in Sprint 2, Week 8, branch `experiment`).
Read, in this order: AGENTS.md, then docs/UI-UX overhaul/OVERHAUL_NOTES.md (start with the status line at
the top and section 11 "Where we stopped"). You do not need to re-read the whole of docs/PROJECT_NOTES.md.
Check `git status` and `git log -5` first: I may or may not have committed the last steps.
Working agreement: short plan first, small steps, I commit myself ("Sprint 2, week8/PartN: ... (AI-assisted)"),
never run `next build` while my dev server is running, no new dependencies, no secrets in files, Khmer text is
never altered, you edit the repo and Gemini only makes images (it is opened on a small image folder, never the
repo and never the Week8 root because of an API key file). You can take screenshots of the site yourself with
headless Edge (command in section 11). I direct the look, you cook it.
Next: P4b (see section 11).
```

## 9. Opening message to paste into the new chat (ORIGINAL, written before the overhaul started)

**Open the new chat with the workspace set to the `ICT340 Projects` folder (the PARENT of the repo folder)**, the way
the Week 8 chat was, so the `Week8` files (outside the repo) can be read. If the chat is opened in the repo folder
only, this file and `MOCKUP_BRIEFS.md` still carry everything needed.

```
Current: Sprint 2, Week 8. All tester fixes are done, tested and committed (groups A, B, C and the
contributor field). I am now starting the UI/UX OVERHAUL: the professor said to get off the default
design (the dark gray + mint-green look); I want the WHOLE site redesigned with a Chinese-style
mooncake theme. Planning only so far: no overhaul code has been written.

STEP 1 - Orient yourself (do not skip):
  - Read AGENTS.md (hard rules).
  - Read docs/PROJECT_NOTES.md (state up to the end of the tester fixes).
  - Read docs/UI-UX overhaul/OVERHAUL_NOTES.md (this overhaul's living note: facts, decisions, phases).
  - Read docs/UI-UX overhaul/MOCKUP_BRIEFS.md (the three mockup prompts).
  - Skim ../Week8/UX_UI_Overhaul/ (outside the repo): 01_Image_Generation_Options.md and
    02_Overhaul_Plan_and_Mockup_Briefs.md (palette tables, contrast numbers, mockup prompts).
  - Do NOT open ../Week8/Gemini_models_from_API_keys.md (it contains an API key).

Working agreement: plan first, small scoped steps, I review and commit myself (message style
"Sprint 2, week8: <what> (AI-assisted)"), say when you touch a file beyond the ask, never build
while my dev server runs, one agent edits the repo (Antigravity only makes images), Khmer text is
never altered or put inside generated images, no new dependencies, no secrets in files.

Settled: no UI libraries (Magic UI, React Bits, Motion: they break AGENTS.md; do every effect in plain
CSS); a Google AI Studio key has no free image quota, so images come from Antigravity's built-in
sub-agent; do NOT ask me for the professor's exact wording (he said: get off the default design, my
reading is final). Open decisions I will bring: palette (A Midnight & Gold recommended / B / C),
typography, how rich the ornament is. DEADLINE: Mon 2026-10-19, 11:59 PM. My plan: submit the bare minimum first
(commit docs, merge experiment -> main + deploy, clean the 8 test entries, quick live pass, tag the submitted
state), THEN keep working on the overhaul on experiment until it is satisfactory and merge again later.
```

## 10. Progress log

| Date | What |
|---|---|
| 2026-10-23 (PAUSED) | Student paused the overhaul: Sprint 3 starts with Lab 10 "The Gate" (entries wait for review), which takes priority. Overhaul status: in progress, on pause; P1 to P4a shipped on `main` (`97e1a73`), live check flawless; nothing after P4a built. `docs/PROJECT_NOTES.md` was updated for Sprint 3 and says the same. Still open for when it resumes: P4b to P4d, the "background dims and goes plain as you scroll" fix, the extra Gemini images on Browse (`hero_A_1`) and Contribute (`hero_A_2`), P5 motion, P6 phone/contrast pass. Note: the Lab 10 code changes touch `/contribute`, the home and browse queries and the header; if the overhaul resumes later, re-check those pages. |
| 2026-10-20 (3 AM wrap-up) | Student: hero "absolutely amazing". Open issue: the page background gets dimmer/darker and plain as you scroll (to fix later with effects and interactions). Extra Gemini images organised in `Week8/Gemini_images_from_antigravity/Brief 1/`; plan (not built): `hero_A_1` to Browse, `hero_A_2` to Contribute, none on login/signup. Everything recorded in section 11, `GEMINI_BRIEFS.md` and a short next-chat opening message (section 9b). |
| 2026-10-20 (P4a-3) | **Painted hero done.** Student ran Brief 1 (direction A) in Antigravity on the small reference folder only, got three versions, chose `hero_A_3.png` ("Gemini absolutely cooked"). Compressed to `public/hero-moon-2000.webp` (92 KB) and `-900.webp` (27 KB); new `components/HeroBanner.js`; `HeroMoon.js` and its CSS deleted; home hero is now the painting with the title over the mountains. AI screenshots at desktop and phone width. Changelog `CHANGES7.5_HeroPainting.md`. The image-making workflow (open only the small folder, 3 versions, AI processes) works and is documented in `GEMINI_BRIEFS.md`. Next: P4b. |
| 2026-10-20 (P4a-2) | Student's verdict on P4a: "huge moon, feels cheap, background voided; the inspirations' blues are majestic." **Answer:** richer atmosphere in CSS (cobalt + teal glows, stars, a tall mid-blue base, deeper "glass" cards, lighter secondary text; moon shrunk to 92px) and a plan for ONE painted hero image from Gemini (`GEMINI_BRIEFS.md`, Brief 1). The student's own `mooncake.jpg` (Gemini, 1200x896, warm photo with a carved top) is planned for an arch frame in the "What is a mooncake?" panel. Changelog `CHANGES7.5_Atmosphere.md`. Next: Gemini hero decision, then P4b. |
| 2026-10-20 (P4a) | P3 was checked by the student ("fonts amazingly clean, Khmer fine"). **P4a built (pending the student's visual check):** gradient night sky on every page, `HeroMoon` (CSS moon + breathing halo), `MoonPhases` divider, centred hero on the home page. The AI now takes **headless Edge screenshots** of a throwaway server (`msedge --headless --screenshot`) to see pages itself. Changelog `CHANGES7.5_HeroSky.md`. P4b to P4d planned (header/lattice/row of cards; cards/arch frames; forms). |
| 2026-10-20 (P3) | **P3 done (pending the student's visual check):** Cormorant Garamond (headings), Jost (body/labels), Noto Serif/Sans Khmer via `next/font/google` (no new dependency). Courier New is gone (26 uses became `var(--font-label)`); headings use `var(--font-heading)` with larger sizes. Checked on a throwaway server (pages 200, 12 font files served). Changelog `CHANGES7.5_Fonts.md`. Next: P4. |
| 2026-10-19 (P2) | **P2 done:** the 14 variable values in `app/globals.css` now hold Midnight & Gold (navy `#0A1630`, cards `#112347`, cream text, gold accent `#E8B84B`, cinnabar button `#B8301F`; contrast calculated; the button red was darkened from `#C8372D` because 4.42 < 4.5). Student: "looks better, but still plain; I would like a more refined blue" -> premium feel comes from P3-P5; the richer blue = a gradient sky in P4. Changelog `CHANGES7.5_Retheme.md`. |
| 2026-10-19 (P1) | Moodboard (10 images in `../Week8/UX_UI_Overhaul/inspiration/`) reviewed; the student said to skip the mockups and let the AI design. **P1 done:** 120 colour uses in 24 files became CSS variables defined in `app/globals.css` (same values, no visual change); new `--button`, `--on-button`, `--header-bg`. Checked on a throwaway server (port 3100) and by the student's eyes. Rule from now on: no raw hex in components. Changelog `CHANGES7.5_CssVariables.md`. |
| 2026-10-19 (deadline confirmed) | The student confirmed the deadline: Mon 2026-10-19, 11:59 PM; plan: submit the bare minimum, then keep working on the overhaul. Notes updated. |
| 2026-10-19 03:18 | The student gave the deadline: "tomorrow". Recorded the minimum-overhaul scope and a recommended order (deploy the finished Week 8 work first). Created `../Week8/UX_UI_Overhaul/inspiration/` for the moodboard. |
| 2026-10-19 (later) | Settled: no UI libraries (Magic UI / React Bits / Motion break AGENTS.md); AI Studio key image test returned 429 (no free image quota), route dropped; added the moodboard step to P0; the professor's wording is no longer a question. PROJECT_NOTES.md got a pointer. Still no code. |
| 2026-10-19 | Planning only. Image-generation options verified and written up; Antigravity image sub-agent confirmed to work; measured the colour/font spread; drafted palettes A/B/C and phases P0-P7 and mockup prompts; wrote this note. No code changed. |

## 11. Where we stopped (2026-10-20, about 3 AM) and what is next

**Done so far (all documented, one `CHANGES7.5_*.md` per step in this folder):** P1 tokens
(`CssVariables`), P2 retheme (`Retheme`), P3 fonts (`Fonts`), P4a sky and moon hero (`HeroSky`), P4a-2 richer
blue atmosphere (`Atmosphere`), P4a-3 painted hero banner from Gemini (`HeroPainting`).
**Commit and ship state (verified 2026-10-20 after the student's merge):** everything is committed and pushed.
Commits on `experiment`: `64097ad` P1, `2cbac14` P2, `7bdac6e` P3 + first P4a, `97e1a73` P4a-2 + painted hero
(+ all the docs up to `GEMINI_BRIEFS.md`). **`experiment` was merged into `main` and pushed: both are at
`97e1a73`, nothing unmerged, working tree clean, no `.env` tracked, no tag yet.** `main` is what Vercel builds.
**Student's update (2026-10-20, later): (a) the live check of the new site was "flawless"; (b) the 8 test entries are
NOT cleaned up yet, deliberately deferred ("maybe some other time"); (c) no tag, the student decided it is not
needed.** The old wording follows for reference. **Still to confirm with the student (do not assume):** (a) a live pass on the Vercel URL (the new look, Khmer,
login, add/edit/delete, the regression list in `PROJECT_NOTES.md`); (b) the deletion of the 8 test entries (list
ids first, delete by those exact ids; one has a photo that is a console screenshot showing an email and
password, so remove its Storage file too); (c) a tag such as `week8-submission` (`97e1a73` is the shipped state
with the overhaul's first half). The Canvas reflection was written in chat only. Anything built after `97e1a73`
is NOT on `main` until the student merges again.

**The student's latest feedback (2026-10-20, 3 AM):**
- The painted hero is "absolutely amazing" (chosen: `hero_A_3`).
- **The page background gets dimmer and darker as you scroll, and still feels plain, cheap and voided.** The
  student wants to deal with it later with special effects and interactions or other additions. Ideas to
  consider (none started): keep more blue and light lower down (a second glow or a faint mist band), a slow
  drift of mist and a gentle twinkle of stars (plain CSS, reduced-motion safe), scroll fade-ins, hover lifts
  and glows on cards and buttons, gold lattice or cloud-scroll dividers (Gemini Brief 4 tile), the mooncake
  emblem in the footer (Brief 2). Keep every effect plain CSS (no Motion, Magic UI or React Bits).
- **Use the extra Gemini images; none should go to waste.** They are in
  `Week8/Gemini_images_from_antigravity/Brief 1/` (`hero_A_1.png`, `hero_A_2.png`, `hero_A_3.png`; A_3 is
  already on the home page). Plan, **to be built later, not yet:**
  - `hero_A_1.png` (moon with thin rings over a lake, calm) goes on the **Browse** page, as a slim banner above
    the heading.
  - `hero_A_2.png` (moon with winding gold ribbons) goes on the **Contribute** page ("the last one"), a slim,
    quiet banner above the form because that page is text-heavy.
  - **No image on login or signup** (the student: people have to type there). The painting for the home page
    stays `hero_A_3`. The assignment of A_1 and A_2 to those two pages is the AI's reading of the student's
    message; confirm it before building. The images are 2.4:1, so a slim banner means cropping (the AI does
    that, then compresses to WebP like the hero: about 30 to 90 KB).
  - The student will generate more images later from the other directions (B river of light, C moon gate) to
    explore options. Prompts: `GEMINI_BRIEFS.md`.

**Next, in order (small steps, the student commits each):**
1. P4b structure: one-row header with a gold hairline (the header wraps to two rows on wide screens now), a wider
   page (about 1080px; entry and form pages stay narrow for reading), the three info cards in a row, a gold
   lattice strip drawn in SVG, `mooncake.jpg` in an arch frame inside "What is a mooncake?" (it is AI-made, so
   an illustration, not an entry).
2. P4c cards and entry page: responsive card grid, arch photo frames, gold hairline and hover lift, moon-phase
   divider between English and Khmer text, a mooncake emblem for "IMAGE PENDING".
3. P4d forms and auth: framed panels, gold focus glow, branded 404, and the Browse and Contribute banners
   from the extra images above.
4. The "background dims and goes plain as you scroll" fix and P5 motion (effects and interactions).
5. P6 phone and contrast pass, P7 docs, then another merge to `main` when the student is happy (the first merge, up to `97e1a73`, is done), plus the test-data cleanup and live pass if not yet confirmed.

**Facts worth remembering:**
- **The AI can see the site itself** with headless Edge: start a throwaway server (`npx next dev -p 3100`,
  never while the student's 3000 is running), then
  `"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu
  --hide-scrollbars --window-size=1280,1000 --virtual-time-budget=9000 --screenshot=<file> http://localhost:3100/`
  and look at the PNG. The smallest width it renders is about 500px (a 390px shot is a cropped 500px layout).
  Stop the server and delete `.next` afterwards.
- `app/page.js` uses Windows (CRLF) line endings; `globals.css` and the new files use LF. When a script edits
  `page.js`, normalise first and convert back, or the search text will not match.
- A one-off script with the `sharp` in `node_modules` makes the web images (not a project dependency).
- Gemini image workflow that worked: open only `Week8/Gemini_images_from_antigravity` in Antigravity, send
  "use your image tool, save here, no git or terminal", paste the brief plus one direction line, ask for 3
  versions, the student picks, the AI crops and compresses. Reject any Gemini request to run git or read
  other folders.
- Colour and font rules: never a raw hex or font name in a component; use the variables in `app/globals.css`
  (`--bg`, `--surface`, `--text`, `--accent`, `--button`, `--font-heading`, `--font-body`, `--scrim`, ...).
- Windows git warnings about LF/CRLF are harmless.

## 12. Resuming in the final sprint (written 2026-11-27): READ THIS FIRST

**Context.** The final capstone was submitted 2026-11-22, except the demo video (a recording problem; the student sent the instructor an attempt with no audio, and the instructor said he would see what he can do). After the deadline the student did the real entry data (`docs/final sprint/CHANGES13_RealEntryData.md`) and the home-page fixes (`docs/final sprint/CHANGES13_HomepageFixes.md`). Now the student wants the overhaul back, with the time left. The Q&A is on **Dec 4**. The live handoff for everything else is `docs/FINAL_SPRINT_NOTES.md`.

**Git (2026-11-27):** on `experiment`, clean. It is **3 commits ahead of `main`** (the real entry data, the home-page fixes, a handoff). **The student has not merged yet,** so the live site still shows the old title and layout. Vercel deploys `main`.
- Advice given: merge these first, so the finished content goes live and the overhaul's experiments stay separate. Not done; the student's call.
- **Decided (2026-11-28): the student merges once Part 1 is finished.** Don't raise it before then.
- **Images for P4b (2026-11-28): none needed.** The student agreed to SVG for the lattice strip, so no Gemini image was made.

**PROGRESS (Part 1):**
- **P4b DONE: built 2026-11-28, student-tested 2026-11-29 (PASSED: localhost and phone width in DevTools, no errors).** It has the full-width one-row header with a gold hairline, home and /browse at 1080px, a CSS-grid card list (brought forward from P4c), the `LatticeStrip` key-fret band (above the entries and the footer), and `mooncake.jpg` in a moon-gate arch in "What is a mooncake?" (`public/about-mooncake.webp`, 48 KB). Details are in `CHANGES13.5_P4bStructure.md`.
- **P4c PLANNED 2026-11-29.** Card photos in an inset moon-gate arch (photo area about 240px), a hover lift with a gold border (a `globals.css` class; no lift with reduced motion), the moon-phase divider between the English and Khmer descriptions on the entry page (both mode only), a double gold frame on the entry photo (not an arch), and the "IMAGE PENDING" emblem. The take-down box and EDIT/DELETE are left for step 5.
  - **Emblem:** the student first chose Gemini (Brief 2, refined in `GEMINI_BRIEFS.md`, run in a new Antigravity chat; the quota allowed 2 images, in `Week8/Gemini_images_from_antigravity/Brief 2/`). The student did not like them, so the AI drew it in SVG (`components/MooncakeEmblem.js`). The student may swap it later.
- **P4c DONE: built and student-tested 2026-11-29 (PASSED).** The SVG emblem is kept as it is (the student's decision). Details are in `CHANGES13.5_P4cCardsEntry.md`.
- **P4d DONE: built and student-tested 2026-11-29 (PASSED).** It has glass form panels with a gold border (login, sign-up, add, edit), a site-wide gold focus glow (the autofill fix kept), the branded 404 (`app/not-found.js`, emblem + NF1/NF2), and the banners: `hero_A_1` on Browse and `hero_A_2` on Contribute (`PageBanner.js`). **The student kept that order for now and may swap them in Part 2.** Details are in `CHANGES13.5_P4dFormsBanners.md`.
  - Khmer for NF1 and NF2: DONE 2026-11-29, the student's own.
- **Step 4 DONE: built and student-tested 2026-11-29 (PASSED after 3 rounds).** The student chose A1 (`NightSky.js`: the sky pinned to the window, with stars over the whole window and a faint teal mist at the bottom), B1 (two sets of twinkling stars, still with reduced motion) and D (hover glows on the header links and buttons, the emblem in the home footer). **C (scroll fade-ins) is optional and skipped for now.** **Round 2 (same day, the student's request):** the twinkle made easier to see (8 haloed stars per set, 8% to full brightness, 3.5s and 4.5s), B2 drifting mist added, and the A2 near layer (`.night-near`: nebula clouds and bright stars that scroll with the page over the pinned sky, for depth). Details are in `CHANGES13.5_NightSkyMotion.md`. This fixes the Week 8 "gets dimmer and plain as you scroll" issue.
- **Step 5 DONE: built and student-tested 2026-11-29 (PASSED after 3 rounds; outline buttons now use `--gold-edge`).** Small leftover for step 6: the EDIT button on MY ENTRIES flickers slightly when the mouse leaves it (no transition of its own). It brings the pages added since Week 8 to the new look: the shared `.glass-panel`, glass review cards with the gold photo frame, the emblem and the moon-phase divider, the gold counter pill, glass MY ENTRIES rows with a hover lift, tinted status badges, glass notices (the emblem on the "sent for review" one), a glass take-down box, and EDIT (gold) and DELETE (coral, `.btn-danger`) with hover glows. Style only, no logic. Details are in `CHANGES13.5_NewPagesLook.md`.
- **Step 6 (P6 + P7) DONE: built and student-tested 2026-11-29 (PASSED after 2 rounds; the shade rejected, the text halo kept; toggle skipped).**
  - The EDIT flicker is fixed: the buttons have their own fade.
  - **Contrast, calculated:** clouds over the cobalt glow dropped text on the sky to about 3.4:1. A `.reading-shade` (a dark band behind the column) fixed the numbers, but **the student rejected it as gloomy**. It was replaced by a soft dark text halo (`body` text-shadow; buttons and fields reset), checked by eye. A contrast toggle (option A) is possible later if wanted.
  - **Phone width, measured:** 27 checks (9 logged-out pages x 3 modes) at 390px, no overflow.
  - **README:** sections 2, 5 and 6 updated (credits for the banners and `about-mooncake.webp`, the overhaul's AI-use rows, two "AI got it wrong" items).
  - Details are in `CHANGES13.5_PhoneContrastDocs.md`.
- **PART 1 IS FINISHED (2026-11-29), committed as `b260410`.** The student chose to merge only after Part 2. **Part 2 starts in a new chat: its handoff is `OVERHAUL_NOTES_2.md` (section 0, and the opening message in section 5).** Scroll fade-ins (option C) are still optional.

### What changed since the pause (2026-10-23); check these pages before restyling them
- **Rules (AGENTS.md "Final sprint amendment", 2026-11-19), which REPLACE sections 6 and 7b on these points:**
  - External libraries are now allowed, kept minimal. Propose ONE at a time (its name, what it is for, why plain CSS is not enough) and get the student's OK. Editing `package.json` for an approved one is fine.
  - A CSS or component library is allowed only if the student approves it. Plain React and CSS stay the default.
  - So Motion, React Bits pieces and similar are possible now, if proposed and approved.
  - The 80-line component limit is gone. One component per file stays.
  - Gemini may draft Khmer; the student corrects it.
  - Still: no secrets, scoped diffs, a plan first, the student commits, no `next build` while their dev server runs (check port 3000).
- **The language switch (EN + ខ្មែរ default / EN / ខ្មែរ):** `components/LangSwitch.js` is in the header.
  - **Every new piece of interface text must go into the string list:** add it as a line in `../Week13/Language_Toggle_Files/gen_strings.js` (`all.XX = { en, km }`), then re-run the script. The command is in FINAL_SPRINT_NOTES "Generator script".
  - Never hand-edit `utils/strings.js`.
  - The Khmer for new strings comes from the student or a Gemini draft they correct.
  - Pages get `lang` as a prop. A restyle must keep working in all three modes; Khmer gets no letter spacing and taller headings (`app/globals.css`).
- **The home page (2026-11-26/27):**
  - The title is now "Khmer Archive - Mooncake Collection".
  - CURATED BY, CITY and SOURCE are now ONE box (`app/page.js`). P4b's old "three info cards in a row" is DONE in another form; leave it unless the student asks.
- **New since Week 8:**
  - /review (the reviewers' queue, `ReviewQueue.js`, `ReviewEntryCard.js`, `ReviewButtons.js`), /my-entries (`MyEntryRow.js`, `StatusBadge.js`), `TakeDownButton.js` on the entry page, `EntrySentNotice.js`, `BilingualNotice.js`, the CONTRIBUTED BY line on cards, and an edit warning.
  - Restyling has to cover these too, in all three language modes.
- **The entries' content is final for now** (new descriptions; sweetness on six, none on the three Peah). Restyle how they look, never what they say.

### The overhaul has TWO parts (the student, 2026-11-27)
- **Part 1, NOW (this chat): finish the continuation from Week 8.** Section 11 "Next, in order", updated:
  1. **P4b structure:**
     - a one-row header with a gold hairline (it must also fit `LangSwitch` now);
     - a wider page (about 1080 px; the entry and form pages stay narrow for reading);
     - a gold lattice strip drawn in SVG;
     - `mooncake.jpg` in an arch frame inside "What is a mooncake?".
     - The "three info cards in a row" item is DONE in another form: they are one box now.
  2. **P4c cards and entry page:** a responsive card grid, arch photo frames, a gold hairline and hover lift, a moon-phase divider between the English and Khmer text, a mooncake emblem for "IMAGE PENDING".
  3. **P4d forms and auth:** framed panels, a gold focus glow, a branded 404, and the slim banners on Browse (`hero_A_1.png`) and Contribute (`hero_A_2.png`) from `../Week8/Gemini_images_from_antigravity/Brief 1/`. Confirm that assignment with the student first.
  4. **The background that "gets dimmer and plain as you scroll"**, and P5 motion (mist, twinkle, scroll fade-ins, hover glows).
     - **Only the problem is the student's** (their feedback, 2026-10-20). The fixes listed and "P5 motion" were the AI's proposals, never chosen.
     - Present them as options; the student may keep it simple or drop the motion.
  5. **The pages added since Week 8** get the same look: /review, /my-entries, the status badges, the notices, the take-down button.
  6. **P6** phone and contrast pass, **P7** docs, then a merge to `main` when the student is happy.
- **Part 2, LATER: the student's wish list and their Week 12 design prompt**, in `OVERHAUL_NOTES_2.md` (this folder). It covers the gate image, the Chinese zodiacs, the "about this website" page with the spinning galaxy, the river-moon 2.5D parallax background, the entry card with the moon, more images, and the "what would a great designer do" question.
  - **It is PARKED: do not start it, answer the prompt or pull its items into Part 1** unless the student says so. The student does not want to be overloaded now.
- The moodboard (`../Week8/UX_UI_Overhaul/inspiration/`, 10 images) can be used in either part.

### Suggested start for the new chat (agree it with the student first)
1. Remind the student of the urgent items (FINAL_SPRINT_NOTES "REMIND THE STUDENT").
2. Orient. Look at the local site yourself (headless Edge, section 11 "Facts", only on a throwaway port and never while port 3000 is up).
3. Confirm Part 1's order with the student (the list above), then take the first step. Each step: a short plan, small changes, tested in all three language modes and at 390 px, then the student commits.

**Changelogs for the resumed overhaul:** in this folder, as `CHANGES13.5_<Name>.md` (the student renamed the first one from 13 to 13.5 on 2026-11-29, like the CHANGES7.5 files). **Write them directly, without previewing** (the student's preference since 2026-11-26). Keep this file's section 12 up to date as the living note.

### Opening message for the new chat
```
Resuming the UI/UX overhaul of my Khmer Living Archive (paused since 2026-10-23), after the final deadline.
Read, in this order: AGENTS.md (its last section, the final-sprint amendment, is the current rule), then
docs/UI-UX overhaul/OVERHAUL_NOTES.md section 12 FIRST (then section 11 for where Week 8 stopped), then the top of
docs/FINAL_SPRINT_NOTES.md ("REMIND THE STUDENT"). Check `git status` and `git log --oneline -5`.
Working agreement: short plan first, small steps, I commit myself, never `next build` while my dev server runs,
libraries only one at a time and with my OK, every new interface string goes through gen_strings.js (Khmer from me
or a Gemini draft I correct), Khmer text is never altered, write changelogs directly. I direct the look, you cook it.
This chat is Part 1 only: finishing the Week 8 continuation. Part 2 (my wish list, OVERHAUL_NOTES_2.md) is parked.
Start by reminding me of anything urgent, then let's confirm the Part 1 order.
```
