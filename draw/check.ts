// Guards the entry before it is committed: contest limits, deterministic output, story coverage and no text
// spilling out of its box. Run after render.sh:  node draw/check.ts   (exits 1 on any failure)
// It re-renders the drawing itself, so build/layout.json is fresh when the overflow checks read it.
import { readFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stories } from './stories.ts';
import { textW, type Placed } from './text.ts';

const root = new URL('..', import.meta.url).pathname;
const fails: string[] = [];
const ok = (cond: boolean, msg: string) => { if (!cond) fails.push(msg); };

// contest limits: a PNG of at most 1024x1024 and 1 MiB
const png = readFileSync(join(root, 'entry.png'));
ok(png.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), 'entry.png is not a PNG');
const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
ok(w <= 1024 && h <= 1024, `entry.png is ${w}x${h}, over 1024x1024`);
ok(png.length <= 1048576, `entry.png is ${png.length} bytes, over 1 MiB`);

// the font the widths in metrics.ts were measured from must be the one that renders
const face = execFileSync('fc-match', ['Be Vietnam Pro:bold'], { encoding: 'utf8' });
ok(face.startsWith('BeVietnamPro-'), `Be Vietnam Pro is not installed (fc-match gives ${face.trim()})`);

// the drawing re-renders to the same bytes twice, and those bytes are the committed entry.png (not stale)
const renders = [0, 1].map(() => {
  const file = join(mkdtempSync(join(tmpdir(), 'render-')), 'entry.png');
  execFileSync(join(root, 'render.sh'), [file], { stdio: 'ignore' });
  return readFileSync(file);
});
ok(renders[0].equals(renders[1]), 'two renders of draw.ts differ: the drawing is not deterministic');
ok(renders[0].equals(png), 'entry.png is stale: it differs from a fresh render (run ./render.sh)');

// the program runs twice and must write the same bytes: the committed entry.png
const runs = [0, 1].map(() => {
  const dir = mkdtempSync(join(tmpdir(), 'entry-'));
  execFileSync('node', [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
  return readFileSync(join(dir, 'entry.png'));
});
ok(runs[0].equals(runs[1]) && runs[0].equals(png), 'main.ts runs do not write identical bytes equal to entry.png');

// coverage: 25-35 stories over 6+ regions, 9-13 of them cards
const regions = new Set(stories.map((s) => s.area));
const cards = stories.filter((s) => s.tier === 1).length;
ok(stories.length >= 25 && stories.length <= 35, `${stories.length} stories, want 25-35`);
ok(regions.size >= 6, `${regions.size} regions, want 6+`);
ok(cards >= 9 && cards <= 13, `${cards} card stories, want 9-13`);

// every placed run of text fits its box
const placed: Placed[] = JSON.parse(readFileSync(join(root, 'build/layout.json'), 'utf8'));
for (const p of placed) {
  const tw = textW(p.text, p.size, p.weight, p.ls);
  ok(tw <= p.maxW + 0.5, `overflow ${tw.toFixed(1)} > ${p.maxW.toFixed(1)}px: "${p.text}"`);
}

if (fails.length) {
  console.error(`FAIL (${fails.length})\n- ` + fails.join('\n- '));
  process.exit(1);
}
console.log(`PASS: ${w}x${h}, ${png.length} bytes, ${stories.length} stories, ${regions.size} regions, ${cards} cards, ${placed.length} text runs fit`);
