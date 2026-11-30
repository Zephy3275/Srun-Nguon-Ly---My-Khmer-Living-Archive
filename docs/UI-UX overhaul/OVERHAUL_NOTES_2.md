# UI/UX OVERHAUL, PART 2 - living notes and handoff

> **STATUS (2026-11-29): Part 1 is FINISHED. Part 2 starts in a NEW chat, with discussion first.**
> - Part 1 (the Week 8 continuation) is done, student-tested and committed: `OVERHAUL_NOTES.md` section 12, changelogs `CHANGES13.5_*.md` in this folder.
> - **The student's own words (2026-11-29):** the Part 2 list is "barebone" because they "kind of scrambled stuff together" and had no time to plan it. **The new chat is for ideation and planning first:** talk it through, ask, suggest, shape it into a plan with the student. **No code until the student agrees on a plan.**
> - This file is Part 2's living note. Keep it up to date as Part 2 moves (the student's ideas, decisions, the plan, progress).

## 0. Part 2 chat: start here

**Read first:** `AGENTS.md` (its last section, the final-sprint amendment, is the current rule), then this file, then `OVERHAUL_NOTES.md` section 12 ("PROGRESS") for what Part 1 built. `docs/FINAL_SPRINT_NOTES.md` holds the rest of the project's state. Check `git status` and `git log --oneline -5`.

**Git (2026-11-29):** on `experiment`, clean, **10 commits ahead of `main`** (the real entry data, the home-page fixes, and all of Part 1). **The student chose not to merge until Part 2 is finished.** So the live site (Vercel deploys `main`) still shows the old title, the old entry descriptions and the pre-overhaul look.
- Mention once, kindly, that the instructor may look at the live site (the Q&A is Dec 4), and that merging Part 1 first would keep a safe, finished version live while Part 2 experiments. It is the student's call: do not push it.

**Other dates (not this chat's job, only to keep in mind):**
- **Thu 2026-12-04:** the Q&A (five minutes, three questions about the student's own code: where published-only is enforced, what a policy does, what they changed in an AI-assisted commit). The student wants Q&A prep after the UX/UI work.
- **Thu 2026-12-04:** the two Show Your Archive replies (the student's own post is up).
- The demo video can be resubmitted to the instructor once the recording problem is fixed (no date).
- The "Lab11 part 4" test entry is still published on the live site. The student will take it down later (as the reviewer: its page, then RETURN).

**How the student likes to work (keep doing it):**
- Discussion first; a short plan; wait for the OK; small steps; screenshots; the student tests; then the student commits. Suggest a commit message in the style `Final sprint, Week 14: ... (AI-assisted)`.
- **"I direct the look, you cook it."** Present options with a recommendation, not a long survey. Short answers to simple questions.
- Give exact numbered test steps with pass/fail, and say whether a step changes data.
- Write changelogs directly, no preview, in this folder as `CHANGES13.5_<Name>.md` (the student's numbering for the resumed overhaul).
- Every new interface string goes through `../Week13/Language_Toggle_Files/gen_strings.js` (add a line, re-run it; never hand-edit `utils/strings.js`). The Khmer comes from the student, or from a Gemini draft they correct. Copy the student's Khmer exactly as written.
- Libraries are allowed, one at a time, with the student's OK (name, purpose, why CSS is not enough). Part 1 needed none.
- Never start a second dev server while the student's `npm run dev` is up on port 3000 (both write `.next`). Screenshot their server instead. If port 3000 is free, use a throwaway `npx next dev -p 3100` and headless Edge, then stop it and delete `.next`. Recipes are in `OVERHAUL_NOTES.md` section 11 "Facts" and in the Part 1 changelogs (the `_setlang.html`, `_scroll.html` and `_phone.html` helpers in `public/`, always deleted afterwards).
- Gemini images: the student runs the briefs in Antigravity, in a NEW chat, with only `Week8/Gemini_images_from_antigravity` open. The workflow and briefs are in `GEMINI_BRIEFS.md`. The quota is small (Brief 2 got only two images). Prefer code (SVG and CSS) for simple, geometric things: the student agreed after the emblem.

**What the student liked and disliked in Part 1 (use it when suggesting):**
- **Liked:** bright, vivid, "majestic" blues. The painted Gemini hero and banners. Visible motion: the twinkle and clouds had to be made stronger twice. Gold details. Things that feel alive but calm.
- **Disliked:** dark or gloomy. A dark "reading shade" was rejected; a soft text halo keeps the text readable instead. Anything too subtle to notice. A generic "mandala" look (the Gemini emblem attempt).
- **Skipped for now, possible later:** scroll fade-ins (option C), a contrast toggle (option A), swapping the two banners (`hero_A_1` on Browse, `hero_A_2` on Contribute).

**What Part 1 built (the toolkit Part 2 can reuse; all in `app/globals.css` and `components/`):**
- Colours and fonts as CSS variables (`:root`); no raw colours in components.
- `NightSky.js`: the far layer pinned to the window (stars, glows, mist, two twinkle sets, the drifting mist band) and the near layer that scrolls with the page (nebula clouds and bright stars, for depth). Tiles must keep every cloud inside them, or a line shows.
- Text halo: a `body` text-shadow; buttons and fields reset.
- `.glass-panel` / `.form-panel`; `.entry-card` (arch photo, hover lift); `.entry-row`; `.btn-filled`, `.btn-outline` (`--gold-edge`), `.btn-danger`, `.nav-link`, `.nav-btn` with hover glows; a gold focus glow on fields.
- `HeroBanner.js` (home), `PageBanner.js` (Browse, Contribute), `LatticeStrip.js` (the 回 key-fret border), `MoonPhases.js` (divider), `MooncakeEmblem.js` (SVG mould rosette, `size` prop), `app/not-found.js` (the 404).
- Reduced motion: every animation stands still under `prefers-reduced-motion`.
- The pages: home and /browse are 1080px wide; the reading pages (entry, forms, review, my-entries) are 720px.

## 1. The student's wish list

From `../Week13/MyPlanForThisWeek/MyPlan.md` (written 2026-11-19), copied as the student wrote it:

```
More UX/UI stuff
- more images and data reference, more searches
- the gate image
- the entry card with the moon?
- the chinese zodiacs
- the about this website page with the spinning galaxy and the tools used
- update agentmd
- discuss more ux ui with claude

- use the blue moon image with the river for the background with dynamic interaction, mouse parallex, 2.5D
```

Also in the same plan: "maybe change how the card page looks".

Notes for when it starts (facts only, nothing decided):
- "update agentmd" is DONE: AGENTS.md got its final-sprint amendment on 2026-11-19 (libraries allowed, one at a time, with the student's OK).
- "discuss more ux ui with claude" is the Week 12 prompt below.
- **A new feature, also in Part 2 (the student, 2026-11-27):** "split archive: community contribution, my own" (from `MyPlan.md`, under "Extra stuff"). It means separating the curator's own entries from the community's. It is a feature, not only a look, so it needs its own plan when Part 2 starts (probably a data question: how an entry is marked as "mine" or "community").
- **Links to Part 1 (facts, 2026-11-29):**
  - "the blue moon image with the river... mouse parallax, 2.5D": Part 1's two-layer sky already gives a scroll-only depth effect, with no mouse and no painting. The river image is Brief 1 direction B ("a winding river of light", `GEMINI_BRIEFS.md`, never run). The `references/ref_B_river_of_light.jpg` style picture exists.
  - "the gate image": Brief 1 direction C ("moon through a gate", never run), with `references/ref_C_moon_gate.jpg`. The cards already have moon-gate arches.
  - "the entry card with the moon?" and "maybe change how the card page looks": the cards got arch frames and a hover lift in P4c, and the entry page got a gold frame and the moon-phase divider. Ask what the student still has in mind.
  - "the about this website page with the spinning galaxy and the tools used": a new page. It needs new strings (EN + the student's Khmer) and probably a link in the header or footer.
  - "the chinese zodiacs": not discussed yet. Ask what it means to the student (decoration? content? a feature?).

## 2. The student's Week 12 prompt (NOT answered yet)

Drafted by the student weeks ago in their notes ("ICT340 - Vibe coding / Sprint 3 / Week 12", heading "Some side prompts to ask regarding design, UX/UI stuff"), for when the UX/UI work came back. The student sent a screenshot of it on 2026-11-27 and asked for it to be saved here and **answered when Part 2 starts.** Copied word for word:

> Hey so, I just want to ask some stuff regarding design, UX/UI stuff, by this point in sprint 3, it should be more clear that we have more leeway and more freedom, the rule in AGENTS.md regarding adding libraries are kind of loosen so long as we document the libraries/dependencies added. I'm not very good with UX/UI design, but that is why I want to explore it. What would you recommend, after auditing my archive, what would you recommend to add to make it feel premium and luxurious? Now I still have some stuff from the UX/UI week since week 8 that are in progress but left on paused, we can continue those when we have another UX/UI week given to us. For now, I'm trying to look at this from a bigger picture, what would a great designer do or continue from here? I'm tryna walk in their shoes because I understand how complex designing and creativity can be.

When answering it:
- The "in progress but left on paused" stuff it mentions is Part 1, which is now finished.
- Its library point is now the AGENTS.md final-sprint amendment: one library at a time, with the student's OK, documented.
- Audit the site as it is now (screenshots of the main pages, all three language modes) before recommending.

## 3. Resources already on disk

- Unused Gemini art: none left from Brief 1 (A_1 and A_2 became the banners). Brief 2's two emblems (`Week8/Gemini_images_from_antigravity/Brief 2/`) were rejected.
- Briefs never run: Brief 1 directions B (river of light) and C (moon gate), Brief 3 (cloud-scroll corner), Brief 4 (cloud pattern tile). See `GEMINI_BRIEFS.md`.
- The moodboard: `../Week8/UX_UI_Overhaul/inspiration/` (10 images). Inspiration4 has round medallions that are Chinese characters (keep characters out of generated art). Inspiration9 has fine gold line work.
- Gemini image briefs and the workflow that worked: `GEMINI_BRIEFS.md` (this folder) and `OVERHAUL_NOTES.md` section 11 "Facts".

## 4. Progress log

| Date | What |
|---|---|
| 2026-11-27 | Note created and parked: the wish list and the Week 12 prompt saved, nothing planned. |
| 2026-11-29 | Part 1 finished. This note became Part 2's handoff (section 0, the links in section 1). The student will discuss and plan Part 2 in a new chat. |

## 5. Opening message for the new chat

```
Starting Part 2 of the UI/UX overhaul of my Khmer Living Archive. Part 1 (the Week 8 continuation) is finished.
Read, in this order: AGENTS.md (its last section, the final-sprint amendment, is the current rule), then
docs/UI-UX overhaul/OVERHAUL_NOTES_2.md (section 0 "start here" FIRST), then OVERHAUL_NOTES.md section 12
"PROGRESS" for what Part 1 built. Check `git status` and `git log --oneline -5`.
My Part 2 list is barebone: I scrambled it together without time to plan. So this chat starts with
DISCUSSION and ideation: audit the site as it is now, answer my Week 12 prompt (section 2), then help me
shape my wish list (section 1) into a plan. No code until we agree on a plan.
Working agreement: short answers, options with a recommendation, I direct the look and you cook it, small
steps, I commit myself, never a second dev server while mine runs on port 3000, new strings through
gen_strings.js with Khmer from me, libraries one at a time with my OK, write changelogs directly.
```
