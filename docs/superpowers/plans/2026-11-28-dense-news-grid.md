# Dense News Grid Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 8-tile image with a dense, cleanly drawn one-page summary of 27 Nov 2026's world news, iterate it at least 3 rounds, and submit each version.

**Architecture:** Story data moves to `draw/stories.ts` (typed, with sources, status and UTC time). `draw/draw.ts` lays out banner, card grid, compact list and bottom strip as SVG; `render.sh` (unchanged) turns it into an indexed PNG. A `draw/check.ts` script guards limits, determinism and text overflow.

**Tech Stack:** Node 22 (type-stripping `.ts`), plain SVG, rsvg-convert, ImageMagick.

**Spec:** `docs/superpowers/specs/2026-11-28-dense-news-grid-design.md`

## Global Constraints
- `entry.png` ≤ 1024x1024 px and ≤ 1048576 bytes; PNG; deterministic (two `main.ts` runs write the same bytes).
- Only events that happened or were first reported on 27 Nov 2026 (any time zone), each confirmed by web search.
- Claims are tagged CLAIM, unfinished events ONGOING, the rest REPORTED.
- Date banner, summary line and card headlines readable at 300 px across (card headline font ≥ 22 px source).
- Deadline 2026-11-29 00:00 UTC; 4 submissions left today; the last submission is the final entry.
- Commit as junkid2110-glitch with the Co-Authored-By line.

## Review Focus
- A line of text wider than its box (wrap estimate off for bold caps/digits) → check.ts fails on any overflow.
- A story whose date is really 26 Nov or earlier → must move to the "left out" list with its date.
- Rendering font missing on the machine (fallback font wider) → check the rendered PNG visually each round.
- Colour count/size blow-up from drawn scenes → check.ts asserts the size cap.
- A version lower than the best one beyond the 90% interval being left as final → resubmit the best last.

---

### Task 1: Research the day's stories

**Files:**
- Create: `draw/stories.ts`

**Interfaces:**
- Produces: `export type Status = 'REPORTED' | 'CLAIM' | 'ONGOING'`;
  `export type Story = { id: string; region: string; field: string; headline: string; detail: string; sources: string[]; status: Status; utc?: string; pin?: [lon: number, lat: number]; scene?: string; tier: 1 | 2 }`;
  `export const stories: Story[]`; `export const leftOut: { what: string; date: string }[]`;
  `export const numbers: { value: string; label: string }[]`; `export const summary: string`.

- [ ] Step 1: Web-search 27 Nov 2026 news by region (Middle East, Europe, Americas, Africa, Asia-Pacific, South Asia) and field (markets, tech, science, sport, climate); re-confirm the 8 existing stories.
- [ ] Step 2: Write `draw/stories.ts`: 25-35 stories, 9-13 marked tier 1, plus `leftOut`, `numbers`, `summary`.

### Task 2: Check script

**Files:**
- Create: `draw/check.ts`

- [ ] Step 1: `check.ts` asserts: PNG signature; IHDR width/height ≤ 1024; file ≤ 1048576 bytes; `node main.ts` run twice into two temp dirs gives identical bytes; ≥ 25 stories, ≥ 6 distinct regions, 9-13 tier-1; every `wrap()` line ≤ its box width (draw.ts exports a list of `{text, size, maxW}` it laid out). Exits 1 on any failure.
- [ ] Step 2: Run `node draw/check.ts` against the current entry: expect FAIL on story counts.

### Task 3: Draw v7

**Files:**
- Modify: `draw/draw.ts` (rewrite; keep `charW`/`textW`/`wrap`/`esc`)

**Interfaces:**
- Consumes: Task 1 exports. Produces: `export const laidOut: { text: string; size: number; maxW: number }[]` for check.ts.

- [ ] Step 1: Layout top to bottom: banner (date ≥ 80 px, summary line), 3-column card grid (scene, tag + status chip, headline ≥ 22 px, detail, sources), compact list with region chips, bottom strip (timeline, map with numbered pins, numbers, date check).
- [ ] Step 2: `./render.sh && node draw/check.ts` → PASS.
- [ ] Step 3: View `entry.png` at full size and at 300 px (`magick entry.png -resize 300x build/small.png`); critique; fix.
- [ ] Step 4: Commit, push, show the user.

### Task 4: Rounds v8, v9 and submissions

- [ ] Step 1: For each version: commit, push, from the kit dir bundle all sessions for this repo, `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`, submit with `--keypair ~/makefun/makefun-keypair.json --mcp none`; report the provisional rate and interval.
- [ ] Step 2: Critique and redraw between submissions (at least 3 render rounds in total).
- [ ] Step 3: If the last version's rate is lower than the best one beyond the 90% interval, resubmit the best commit last.
