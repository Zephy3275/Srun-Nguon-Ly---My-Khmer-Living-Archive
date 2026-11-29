# CHANGES13.5 - the pages added since Week 8 get the new look (UI/UX overhaul, Part 1, step 5)

Date: 2026-11-29. Branch `experiment`. No database change, no new package, no new string, and no logic change: only how things look. The rpc calls, the `data === true` checks, the two-step delete and the owner/reviewer checks are untouched.

These pages and parts were built in Sprint 3 and the final sprint (Labs 10 and 11, the take-down) and still had the Week 8 look: flat dark boxes with blue borders.

## What changed

| File | Change |
|---|---|
| `app/globals.css` | **`.glass-panel`:** the glass look of the P4d form panel (see-through dark glass, a thin gold border, a soft gold glow), now shared. `.form-panel` keeps it plus its own padding. **`.entry-row`:** a MY ENTRIES row lifts 3px and its border turns full gold on hover or with keyboard focus inside it, like the entry cards (with reduced motion: gold only, no lift). **`.btn-danger`:** a coral outline button with a coral glow on hover. |
| `components/BilingualNotice.js` | Glass panel; the line between the English and the Khmer is gold. It is used by "This page is for reviewers only", "The queue could not be loaded", the empty queue, "That didn't go through" and the edit page's warning. |
| `components/EntrySentNotice.js` | The "sent for review" message after saving: a glass panel with the mooncake emblem (56px) above its heading, and a gold line before the Khmer. |
| `components/ReviewEntryCard.js` | A pending entry on /review: a glass card. The photo is in the entry page's double gold frame (no arch; it is wide). An entry without a photo shows the emblem above "IMAGE PENDING". In EN + ខ្មែរ mode, the moon-phase row sits between the English and the Khmer description (it replaced a plain line). |
| `components/ReviewQueue.js` | Only the "3 PENDING" counter: a small gold pill. |
| `components/MyEntryRow.js` | Each row is a glass panel with the `.entry-row` hover. The EDIT button on returned entries uses `.btn-outline` (gold glow on hover). |
| `components/StatusBadge.js` | A faint tint of the badge's own colour inside the pill (`color-mix`, 14%), so PENDING (gold), PUBLISHED (cream) and RETURNED (coral) read as badges, not only outlines. |
| `components/TakeDownButton.js` | The reviewer's take-down box on the entry page: a glass panel. |
| `components/EntryOwnerActions.js` | EDIT on the entry page uses `.btn-outline` (gold glow on hover). |
| `components/DeleteEntryButton.js` | DELETE, in both steps, uses `.btn-danger` (coral glow on hover). CANCEL stays a quiet button. The confirm step is unchanged. |

Rule kept: a component with a class that sets the background and border has no inline background or border of its own, because inline styles beat classes. A scan of the changed components found only inner pieces left (the photo frame, the reviewer's note box), which is on purpose.

## How it was checked (by the AI)

- The student's dev server was running on port 3000, so no second server was started. Home, /review, /my-entries, an entry page and /contribute returned 200 in all three language modes.
- A screenshot of /review logged out showed the "reviewers only" notice in the new glass panel, with the gold line between the English and the Khmer.
- **Not checkable from outside:** everything behind a login (the queue, MY ENTRIES, the badges, the take-down box, EDIT and DELETE, the save notice). The student checks these.

## Student test, round 1 (2026-11-29, localhost, as both accounts)

Everything worked. Two remarks:

1. **The EDIT button's border was too thin, visible only on hover.** True. `.btn-outline`'s resting border was `var(--border)` (dark blue), which almost vanishes on the glass panels. RETURN in the student's screenshot had the same problem.
2. **Some pending entries show the moon-phase row and some don't, and only in EN + ខ្មែរ.** This is by design: the row separates the English description from the Khmer one. It appears only in EN + ខ្មែរ mode and only when the entry has a Khmer description. The old test entries without one have nothing to separate (in the student's second screenshot, the second paragraph was part of the English description). The public entry page uses the same rule, and the nine real entries all have Khmer descriptions.

## Round 2 (2026-11-29)

| File | Change |
|---|---|
| `app/globals.css` | `.btn-outline`'s resting border is now `var(--gold-line)` (soft gold) instead of the dark blue hairline colour. On hover it is still full gold with a glow. This is one rule, so it covers every outline button: EDIT (entry page and MY ENTRIES), RETURN (queue and take-down box), SIGN UP, SIGN OUT, BROWSE on the 404 page, and the "back to home" button in the save notice. |

**Checked by the AI:** a header screenshot from the student's running server shows SIGN UP with a clearly visible soft gold border.

## Student test, round 2 (2026-11-29)

Better, but still a bit dim. **Round 3:** a new variable `--gold-edge` (the same gold at 65%, the hairline is 40%), used only for `.btn-outline`'s resting border. `--gold-line` itself is unchanged, so no other border on the site moved.

## Student test, round 3: PASSED (2026-11-29)

Much better. Step 5 is DONE.

**Small leftover (noted for step 6):** the EDIT button on MY ENTRIES flickers slightly when the mouse leaves it: the glow snaps off and the colour shifts for a moment. EDIT there has `.btn-outline` but not `.nav-btn`, so it has no 0.2s fade of its own, while the row around it is still animating its own hover. The student finds it barely noticeable. Possible fix: give `.btn-outline` (and `.btn-filled`) their own short transition.
