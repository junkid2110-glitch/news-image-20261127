# Dense one-page news summary for 27 Nov 2026 (design)

## Intent
Lift the make.fun entry `news-image-20261127` from a 97.5% provisional rate (8 icon tiles) toward the top
(#1 99.2%, #200 98.3%). The leaders' content strategy is a dense one-page summary of the day; we match that and
aim to beat them on craft: cleaner drawing and clearer hierarchy.

## Goals
- Huge "Friday 27 November 2026" banner and a one-line summary of the top 3 stories.
- 25-35 stories of 27 Nov 2026 confirmed by web search, across 6+ regions; the 8 existing verified stories
  stay where they still fit.
- The biggest 9-13 as cards: a small drawn scene, a region/field tag, a bold factual headline, 1-2 lines of
  detail, source outlets, and a REPORTED / CLAIM / ONGOING status tag.
- The rest as a compact list with region chips.
- Bottom strip: region count chips, UTC timeline of the day, "day in numbers", small world map with numbered pins,
  and a "date check" box (every story happened or was first reported on 27 Nov; big stories left out because they
  happened on an earlier day, with their dates).

## Non-goals / anti-goals
- No speculation shown as fact, no unconfirmed or earlier-day events presented as the day's news.
- No garbled text, no clutter that hurts reading; detail for its own sake does not count.

## Constraints
- Deterministic; PNG at most 1024x1024 and 1 MiB; flat colours, small indexed PNG.
- `main.ts` stays a copy of the committed `entry.png`; Node 22, no network at run time.
- Deadline 2026-11-29 00:00 UTC. Submission quota: 4 left today; the last submission is the final entry.

## Text size vs story count (agreed)
At 300 px across, text scales by ~1/3.4. The date banner, the summary line and the card headlines must read at
300 px; detail lines, the list, and the bottom strip need only read at full size.

## Approaches
1. **Full rewrite of `draw/draw.ts` on the existing SVG -> rsvg-convert -> indexed PNG pipeline** (chosen):
   keeps small, deterministic output and the existing font/text-measuring helpers.
2. Patch the 8-tile layout: cannot hold 30 stories.
3. Switch tools (canvas, raster painting): loses the small deterministic flat-colour output for no gain.

## Process
- At least 3 render rounds, each critiqued as a picky picture editor, each version shown to the user.
- Each submitted version's provisional rate is reported. A new version counts as worse only when its rate is
  lower beyond the 90% interval; if the final version is worse, resubmit the best one last.
- Commit as junkid2110-glitch, push, then from the kit dir: bundle all sessions for this repo, check, submit with
  `--keypair ~/makefun/makefun-keypair.json --mcp none`.

## Left to the builder
Exact grid metrics, palette, scene drawings, which stories become cards, wording within the facts.
