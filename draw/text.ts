// Text measuring and wrapping shared by draw.ts and check.ts, from the measured font advances in metrics.ts.
import { ADV } from './metrics.ts';

export type Weight = 500 | 700 | 800;

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// width in px of `s` at font-size `size`, with optional letter-spacing `ls` (px per character)
export function textW(s: string, size: number, weight: Weight, ls = 0): number {
  const adv = ADV[weight];
  let w = 0;
  for (const ch of s) {
    const a = adv[ch];
    if (a === undefined) throw new Error(`no measured width for ${JSON.stringify(ch)} in ${JSON.stringify(s)}`);
    w += a;
  }
  return (w / 1000) * size + ls * [...s].length;
}

// greedy word wrap; a single word wider than maxW stays on its own line (check.ts then reports it)
export function wrap(text: string, size: number, weight: Weight, maxW: number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const word of text.split(' ')) {
    const next = cur ? `${cur} ${word}` : word;
    if (cur && textW(next, size, weight) > maxW) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

// every text run draw.ts placed, so check.ts can prove none spills out of its box
export type Placed = { text: string; size: number; weight: Weight; ls: number; maxW: number };
