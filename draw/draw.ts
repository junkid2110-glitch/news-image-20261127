// Draws entry.svg: the world news of Friday 27 November 2026 on one page.
// Banner (date + summary) / 3x3 cards with drawn scenes / UTC timeline / more stories, map, numbers, date check.
// Run: node draw/draw.ts > build/entry.svg   (render.sh turns it into entry.png; check.ts reads build/layout.json)
// Every shape is plain SVG built here; no external images or icon fonts.
import { writeFileSync, mkdirSync } from 'node:fs';
import { stories, leftOut, numbers, summary, type Story, type Status } from './stories.ts';
import { esc, textW, wrap, type Weight, type Placed } from './text.ts';
import { landPaths, project } from './map.ts';
import { sceneB, PW_B, shade } from './scenes-b.ts';

const W = 1024, H = 1024, M = 16;
const FONT = 'Be Vietnam Pro';

export const C = {
  paper: '#EEEAE1', ink: '#15171C', card: '#FFFFFF', grey: '#5B606B', rule: '#D5D0C4', soft: '#C9CCD3',
  gold: '#F2B544',
  conflict: '#C3302A', politics: '#2456A4', economy: '#B97606', disaster: '#D2601A', tech: '#15796F', society: '#6B3FA0',
  sea: '#DCE3EA', land: '#B9C1CC',
};
const fieldColor = (s: Story) => C[s.field];

const out: string[] = [];
const placed: Placed[] = [];

// a text run; `maxW` is the box it must fit (check.ts verifies it)
function text(x: number, y: number, s: string, size: number, weight: Weight, fill: string, maxW: number,
  opts: { anchor?: 'start' | 'middle' | 'end'; ls?: number } = {}) {
  const ls = opts.ls ?? 0;
  placed.push({ text: s, size, weight, ls, maxW });
  out.push(`<text x="${x}" y="${y}"${opts.anchor && opts.anchor !== 'start' ? ` text-anchor="${opts.anchor}"` : ''}`
    + ` font-family="${FONT}" font-weight="${weight}" font-size="${size}"${ls ? ` letter-spacing="${ls}"` : ''}`
    + ` fill="${fill}">${esc(s)}</text>`);
}

// number badge used on cards, list rows, the map and the timeline
const badge = (x: number, y: number, r: number, n: number, bg: string, fg: string) => {
  out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${bg}"/>`);
  const size = r * (n > 9 ? 1.05 : 1.25);
  out.push(`<text x="${x}" y="${(y + size * 0.36).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${size.toFixed(1)}" fill="${fg}">${n}</text>`);
};

const statusLabel: Record<Status, string> = { REPORTED: 'REPORTED', CLAIM: 'CLAIM', ONGOING: 'ONGOING' };

out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
out.push(`<rect width="${W}" height="${H}" fill="${C.paper}"/>`);

// ---------- banner ----------
const BAN = 172;
out.push(`<rect width="${W}" height="${BAN}" fill="${C.ink}"/>`);
text(32, 46, 'FRIDAY', 30, 800, C.gold, 200, { ls: 4 });
// region counts, right-aligned on the first line
{
  const areas = [...new Set(stories.map((s) => s.area))];
  const chips = areas.map((a) => ({ a, n: stories.filter((s) => s.area === a).length }));
  let x = W - 32;
  for (const { a, n } of [...chips].reverse()) {
    const label = `${a.toUpperCase()} ${n}`;
    const tw = textW(label, 12, 800, 0.8) + 16;
    x -= tw;
    out.push(`<rect x="${x.toFixed(1)}" y="25" width="${tw.toFixed(1)}" height="22" rx="11" fill="none" stroke="#4A4F5A" stroke-width="1.5"/>`);
    text(+(x + 8).toFixed(1), 40, label, 12, 800, C.soft, tw - 16, { ls: 0.8 });
    x -= 6;
  }
  // the chip row must stay clear of FRIDAY
  if (x + 6 < 32 + textW('FRIDAY', 30, 800, 4) + 24) throw new Error('region chips run into FRIDAY');
}
text(28, 124, '27 November 2026', 88, 800, '#FFFFFF', W - 56);
text(32, 156, summary, 20, 500, C.soft, W - 64);

// ---------- cards ----------
const cards = stories.filter((s) => s.tier === 1);
const num = new Map(stories.map((s, i) => [s.id, i + 1]));
const GAP = 10, CW = (W - 2 * M - 2 * GAP) / 3, CH = 162, TOP = BAN + 10, PW = PW_B;
cards.forEach((s, i) => {
  const x = M + (i % 3) * (CW + GAP), y = TOP + Math.floor(i / 3) * (CH + GAP);
  const col = fieldColor(s);
  out.push(`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" rx="10" fill="${C.card}"/>`);
  // a drawn scene fills the card's left panel; the number and the status sit on it as badges
  out.push(sceneB(s.scene ?? 'dot', x, y, col));
  out.push(`<circle cx="${x + 17}" cy="${y + 17}" r="12.5" fill="${col}"/>`);
  badge(x + 17, y + 17, 11, num.get(s.id)!, '#FFFFFF', col);
  const st = statusLabel[s.status], pw = textW(st, 10, 800, 0.8) + 14;
  out.push(`<rect x="${(x + PW / 2 - pw / 2).toFixed(1)}" y="${y + CH - 23}" width="${pw.toFixed(1)}" height="17" rx="8.5" fill="${shade(col, 0.25)}" stroke="#fff" stroke-width="1.5"/>`);
  text(x + PW / 2, y + CH - 11, st, 10, 800, '#FFFFFF', pw - 14, { anchor: 'middle', ls: 0.8 });

  const tx = x + PW + 12, tw = CW - PW - 22;
  text(tx, y + 24, `${s.region} · ${s.fieldLabel}`.toUpperCase(), 11.5, 800, col, tw, { ls: 0.9 });
  let ty = y + 24;
  const hl = wrap(s.headline, 21, 700, tw), dl = wrap(s.detail, 13, 500, tw);
  if (hl.length > 3 || dl.length > 2) throw new Error(`card ${s.id}: ${hl.length} headline / ${dl.length} detail lines, max 3 / 2`);
  for (const ln of hl) text(tx, (ty += 25), ln, 21, 700, C.ink, tw);
  ty += 4;
  for (const ln of dl) text(tx, (ty += 17), ln, 13, 500, '#33363D', tw);
  text(tx, y + CH - 12, s.sources.join(', '), 11, 500, C.grey, tw);
});
const GRID_END = TOP + 3 * CH + 2 * GAP;

// ---------- UTC timeline ----------
{
  const ax0 = M + 66, ax1 = W - M - 20, axY = GRID_END + 44;
  text(M, axY - 1, 'UTC', 14, 800, C.ink, 40, { ls: 1 });
  text(M, axY + 13, 'approx.', 10, 500, C.grey, 46);
  out.push(`<line x1="${ax0}" y1="${axY}" x2="${ax1}" y2="${axY}" stroke="${C.ink}" stroke-width="2"/>`);
  for (let h = 0; h <= 24; h += 3) {
    const x = ax0 + ((ax1 - ax0) * h) / 24;
    out.push(`<line x1="${x.toFixed(1)}" y1="${axY}" x2="${x.toFixed(1)}" y2="${axY + (h % 6 ? 4 : 6)}" stroke="${C.ink}" stroke-width="2"/>`);
    if (h % 6 === 0) text(+x.toFixed(1), axY + 19, `${String(h).padStart(2, '0')}:00`, 11, 700, C.grey, 40, { anchor: 'middle' });
  }
  const timed = stories.filter((s) => s.utc).map((s) => {
    const [hh, mm] = s.utc!.split(':').map(Number);
    return { s, x: ax0 + ((ax1 - ax0) * (hh + mm / 60)) / 24 };
  }).sort((a, b) => a.x - b.x);
  const lastAt: number[] = [-99, -99]; // two rows fit between the cards and the axis
  for (const { s, x } of timed) {
    const lvl = lastAt.findIndex((l) => x - l >= 20);
    if (lvl < 0) throw new Error(`timeline too crowded at ${s.id}`);
    lastAt[lvl] = x;
    const cy = axY - 12 - lvl * 19; // above the axis; a crowded one sits a row higher
    badge(+x.toFixed(1), cy, 9, num.get(s.id)!, fieldColor(s), '#FFFFFF');
  }
}
const LOW = GRID_END + 74;

// ---------- more stories (list) ----------
const rest = stories.filter((s) => s.tier === 2);
const ROW = 16.5; // list row pitch
const LIST_END = LOW + 34 + (Math.ceil(rest.length / 2) - 1) * ROW + 4; // baseline of the last row plus descenders
{
  const LW = 590, colW = (LW - 12) / 2;
  text(M, LOW + 14, 'ALSO ON 27 NOVEMBER', 13, 800, C.ink, LW, { ls: 1.2 });
  const perCol = Math.ceil(rest.length / 2);
  rest.forEach((s, i) => {
    const x = M + Math.floor(i / perCol) * (colW + 12), y = LOW + 34 + (i % perCol) * ROW;
    badge(x + 8, y - 4, 8, num.get(s.id)!, fieldColor(s), '#FFFFFF');
    const tag = s.region.toUpperCase();
    const tagW = textW(tag, 10.5, 800, 0.5);
    text(x + 21, y, tag, 10.5, 800, fieldColor(s), colW - 21, { ls: 0.5 });
    // claims and unfinished stories carry their status as a small outlined chip after the headline
    const st = s.status === 'REPORTED' ? '' : s.status;
    const chipW = st ? textW(st, 8.5, 800, 0.4) + 8 : 0;
    const hx = x + 26 + tagW, hw = colW - 26 - tagW - (st ? chipW + 5 : 0), head = s.short ?? s.headline;
    text(+hx.toFixed(1), y, head, 12.5, 700, C.ink, hw);
    if (st) {
      const cx = hx + textW(head, 12.5, 700) + 5;
      out.push(`<rect x="${cx.toFixed(1)}" y="${y - 10}" width="${chipW.toFixed(1)}" height="12" rx="3" fill="none" stroke="${C.grey}" stroke-width="1"/>`);
      text(+(cx + 4).toFixed(1), y - 1, st, 8.5, 800, C.grey, chipW - 8, { ls: 0.4 });
    }
  });
}

// ---------- map with pins ----------
const MX = 622, MW = W - M - MX, MH = Math.round(MW * 126 / 360);
{
  const my = LOW;
  out.push(`<rect x="${MX}" y="${my}" width="${MW}" height="${MH}" rx="8" fill="${C.sea}"/>`);
  out.push(`<path d="${landPaths(MX, my, MW, MH)}" fill="${C.land}"/>`);
  const p = project(MX, my, MW, MH);
  const inFrame = (x: number, y: number): [number, number] =>
    [Math.min(Math.max(x, MX + 11), MX + MW - 11), Math.min(Math.max(y, my + 11), my + MH - 11)];
  // list stories: small dots
  for (const s of rest) {
    if (!s.pin) continue;
    const [px, py] = inFrame(...p(s.pin));
    out.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${fieldColor(s)}" stroke="#fff" stroke-width="1.2"/>`);
  }
  // card stories: numbered badges; one that would cover another moves off on a short leader line
  const taken: [number, number][] = [];
  const placedPins: { s: Story; ax: number; ay: number; bx: number; by: number }[] = [];
  const DIRS: [number, number][] = [[0, -1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [1, 1], [-1, 1]];
  for (const s of cards) {
    if (!s.pin) continue;
    const [ax, ay] = inFrame(...p(s.pin));
    const free = (x: number, y: number) => taken.every(([tx, ty]) => Math.hypot(tx - x, ty - y) >= 22);
    let bx = ax, by = ay;
    search: for (let d = 0; !free(bx, by) && d <= 60; d += 6)
      for (const [dx, dy] of DIRS) {
        const [cx, cy] = inFrame(ax + (dx * d) / Math.hypot(dx, dy), ay + (dy * d) / Math.hypot(dx, dy));
        if (free(cx, cy)) { bx = cx; by = cy; break search; }
      }
    taken.push([bx, by]);
    placedPins.push({ s, ax, ay, bx, by });
  }
  // leader lines first, then every badge on top, so no line or dot ever covers a number
  for (const { ax, ay, bx, by } of placedPins)
    if (bx !== ax || by !== ay) {
      out.push(`<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${C.ink}" stroke-width="1.5"/>`);
      out.push(`<circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3" fill="${C.ink}"/>`);
    }
  for (const { s, bx, by } of placedPins) {
    out.push(`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="10.5" fill="#fff"/>`);
    badge(+bx.toFixed(1), +by.toFixed(1), 9, num.get(s.id)!, fieldColor(s), '#FFFFFF');
  }
}

// ---------- day in numbers ----------
{
  const ny = LOW + MH + 10, n = numbers.length, nw = (MW - (n - 1) * 8) / n;
  // one value size for all tiles: the largest that fits the longest value
  const vs = Math.min(30, ...numbers.map((d) => Math.floor((30 * (nw - 18)) / textW(d.value, 30, 800))));
  numbers.forEach((d, i) => {
    const x = MX + i * (nw + 8);
    out.push(`<rect x="${x.toFixed(1)}" y="${ny}" width="${nw.toFixed(1)}" height="${H - M - ny}" rx="8" fill="${C.card}"/>`);
    text(+(x + 9).toFixed(1), ny + 38, d.value, vs, 800, C.ink, nw - 18);
    const ll = wrap(d.label, 12, 500, nw - 18);
    if (ll.length > 2) throw new Error(`number label "${d.label}" needs ${ll.length} lines, max 2`);
    ll.forEach((ln, j) => text(+(x + 9).toFixed(1), ny + 60 + j * 15, ln, 12, 500, C.grey, nw - 18));
  });
}

// ---------- date check ----------
// "every story is of this day", then the bigger stories left out because they happened earlier, with real dates
{
  const bw = 590, iw = bw - 46, x0 = M + 34;
  const items = leftOut.map((l) => `${l.what} (${l.date})`);
  const LABEL = 'LEFT OUT, EARLIER DAY:', labelW = textW(LABEL, 9.5, 800, 0.5) + 6;
  const lines: string[] = [];
  const room = (k: number) => (k === 0 ? iw - labelW : iw); // the first line starts after the label
  for (const it of items) {
    const last = lines.length ? lines[lines.length - 1] : null;
    if (last !== null && textW(`${last} · ${it}`, 10.5, 500) <= room(lines.length - 1)) lines[lines.length - 1] = `${last} · ${it}`;
    else lines.push(it);
  }
  const bh = 30 + lines.length * 13, by = H - M - bh;
  if (by < LIST_END + 6) throw new Error(`date check box (${lines.length} lines) runs into the story list`);
  out.push(`<rect x="${M}" y="${by}" width="${bw}" height="${bh}" rx="8" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`);
  out.push(`<path d="M${M + 12} ${by + 15} l5 5 l9 -11" fill="none" stroke="${C.tech}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
  text(x0, by + 19, 'DATE CHECK', 11.5, 800, C.tech, 86, { ls: 0.6 });
  text(M + 126, by + 19, 'Every story here happened or was first reported on Fri 27 Nov 2026.', 11.5, 700, C.ink, bw - 138);
  text(x0, by + 36, LABEL, 9.5, 800, C.grey, labelW, { ls: 0.5 });
  lines.forEach((ln, k) => text(k === 0 ? x0 + labelW : x0, by + 36 + k * 13, ln, 10.5, 500, C.grey, room(k)));
}

out.push('</svg>');
mkdirSync(new URL('../build', import.meta.url), { recursive: true });
writeFileSync(new URL('../build/layout.json', import.meta.url), JSON.stringify(placed));
process.stdout.write(out.join('\n') + '\n');
