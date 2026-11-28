// Draws entry.svg: the world news of Friday 27 November 2026 as a 2x4 grid of icon tiles.
// Run: node draw/draw.ts > build/entry.svg   (then render.sh turns it into entry.png)
// Every shape is plain SVG built here; no external images or icon fonts.

const W = 1024;
const H = 1024;
const FONT = "Atkinson Hyperlegible Next, Liberation Sans, sans-serif";

const C = {
  paper: '#F4F1EA',
  ink: '#16181D',
  card: '#FFFFFF',
  red: '#C8312B',
  blue: '#2457A6',
  amber: '#D08A12',
  teal: '#167A72',
  grey: '#5A5F69',
};

type Story = { region: string; headline: string; color: string; icon: (cx: number, cy: number) => string };

// ---------- icons: drawn in a 100x100 box centred on (cx, cy), white on the tile colour ----------
const g = (cx: number, cy: number, body: string) =>
  `<g transform="translate(${cx - 50} ${cy - 50})" fill="#fff" stroke="#fff">${body}</g>`;

const drone = (cx: number, cy: number) =>
  g(cx, cy, `
    <g stroke-width="7" stroke-linecap="round"><line x1="24" y1="34" x2="76" y2="66"/><line x1="76" y1="34" x2="24" y2="66"/></g>
    <rect x="38" y="40" width="24" height="20" rx="6" stroke="none"/>
    <g stroke="none"><ellipse cx="22" cy="31" rx="17" ry="5"/><ellipse cx="78" cy="31" rx="17" ry="5"/>
    <ellipse cx="22" cy="69" rx="17" ry="5"/><ellipse cx="78" cy="69" rx="17" ry="5"/></g>`);

const tankerMine = (cx: number, cy: number) =>
  g(cx, cy, `
    <path d="M8 46 H92 L82 64 H18 Z" stroke="none"/>
    <rect x="66" y="30" width="16" height="16" stroke="none"/>
    <rect x="72" y="20" width="6" height="10" stroke="none"/>
    <path d="M6 72 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke-width="4"/>
    <circle cx="40" cy="86" r="8" stroke="none"/>
    <g stroke-width="4" stroke-linecap="round"><line x1="40" y1="73" x2="40" y2="99"/><line x1="27" y1="86" x2="53" y2="86"/>
    <line x1="31" y1="77" x2="49" y2="95"/><line x1="49" y1="77" x2="31" y2="95"/></g>`);

const star = (x: number, y: number, r: number) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${p.join(' ')}" stroke="none"/>`;
};

const euNoDeal = (cx: number, cy: number) => {
  let s = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    s += star(50 + 38 * Math.cos(a), 50 + 38 * Math.sin(a), 7);
  }
  s += `<text x="50" y="64" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="40" stroke="none">€</text>`;
  s += `<line x1="28" y1="72" x2="72" y2="28" stroke-width="7" stroke-linecap="round"/>`;
  return g(cx, cy, s);
};

const hemicycle = (cx: number, cy: number) => {
  let s = '';
  const rows = [[44, 13], [33, 10], [22, 7]] as const;
  for (const [r, n] of rows) {
    for (let i = 0; i < n; i++) {
      const a = Math.PI + (i * Math.PI) / (n - 1);
      s += `<circle cx="${(50 + r * Math.cos(a)).toFixed(1)}" cy="${(70 + r * Math.sin(a)).toFixed(1)}" r="4.6" stroke="none"/>`;
    }
  }
  s += `<rect x="40" y="76" width="20" height="16" rx="3" stroke="none"/>`;
  return g(cx, cy, s);
};

// ballot box (slot, paper with a tick going in) plus a clock badge: vote put off
const ballotDelay = (cx: number, cy: number) =>
  g(cx, cy, `
    <rect x="30" y="12" width="32" height="40" rx="2" stroke="none"/>
    <path d="M37 32 L44 39 L56 24" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="8" y="46" width="76" height="46" rx="5" stroke="none"/>
    <rect x="24" y="44" width="44" height="6" rx="3" fill="${C.blue}" stroke="none"/>
    <circle cx="76" cy="76" r="20" fill="${C.blue}" stroke="#fff" stroke-width="5"/>
    <path d="M76 65 V76 L84 81" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);

const storm = (cx: number, cy: number) =>
  g(cx, cy, `
    <path d="M20 52 a16 16 0 0 1 4 -31 a23 23 0 0 1 43 -4 a17 17 0 0 1 10 35 Z" stroke="none"/>
    <path d="M52 46 L36 74 H48 L40 100 L68 66 H56 L64 46 Z" fill="#F6D27A" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <g stroke-width="5" stroke-linecap="round"><line x1="24" y1="62" x2="18" y2="80"/><line x1="82" y1="62" x2="76" y2="80"/></g>`);

const brokenLock = (cx: number, cy: number) =>
  g(cx, cy, `
    <path d="M30 46 V30 a20 20 0 0 1 38 -8" fill="none" stroke-width="9" stroke-linecap="round"/>
    <rect x="20" y="46" width="60" height="46" rx="8" stroke="none"/>
    <circle cx="50" cy="64" r="7" fill="${C.teal}" stroke="none"/>
    <rect x="47" y="66" width="6" height="14" fill="${C.teal}" stroke="none"/>`);

const goldUp = (cx: number, cy: number) =>
  g(cx, cy, `
    <g fill="#F6D27A" stroke="#fff" stroke-width="4" stroke-linejoin="round">
    <path d="M6 94 L15 74 H45 L54 94 Z"/><path d="M54 94 L63 74 H78 L86 94 Z"/><path d="M22 74 L31 54 H57 L66 74 Z"/></g>
    <path d="M50 40 L64 26 L74 34 L88 14" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M76 12 L94 6 L92 24 Z" stroke="none"/>`);

// ---------- the day's stories (all reported 27 Nov 2026) ----------
const stories: Story[] = [
  { region: 'KUWAIT', headline: 'Drone strike kills two Italian technicians; Iran denies role', color: C.red, icon: drone },
  { region: 'STRAIT OF HORMUZ', headline: 'Iran says two tankers hit mines; Brent oil at $91', color: C.red, icon: tankerMine },
  { region: 'EUROPEAN UNION', headline: "Leaders' budget summit ends without a deal", color: C.blue, icon: euNoDeal },
  { region: 'NEW ZEALAND', headline: "Final count leaves Luxon's coalition short of a majority", color: C.blue, icon: hemicycle },
  { region: 'GUINEA-BISSAU', headline: 'Junta delays elections by two years, to Nov 2028', color: C.blue, icon: ballotDelay },
  { region: 'UNITED STATES', headline: 'Thanksgiving storm floods East Coast; ~900,000 lose power', color: C.amber, icon: storm },
  { region: 'CYBERATTACKS', headline: 'Hackers hit FIFA, news agency AFP and a US Air Force cloud', color: C.teal, icon: brokenLock },
  { region: 'MARKETS', headline: 'China vows to steady stocks; gold up 3%', color: C.amber, icon: goldUp },
];

// ---------- text helpers ----------
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// rough advance width of Atkinson Hyperlegible Bold, in ems
const charW = (ch: string) => {
  if (ch === ' ') return 0.27;
  if ('il.,;:\'!|'.includes(ch)) return 0.28;
  if ('fjtr()-'.includes(ch)) return 0.38;
  if ('MWmw%'.includes(ch)) return 0.86;
  if (ch >= 'A' && ch <= 'Z') return 0.66;
  if (ch >= '0' && ch <= '9') return 0.58;
  return 0.56;
};
const textW = (s: string, size: number) => [...s].reduce((a, ch) => a + charW(ch), 0) * size * 1.1;

function wrap(text: string, size: number, maxW: number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const word of text.split(' ')) {
    const next = cur ? `${cur} ${word}` : word;
    if (textW(next, size) > maxW && cur) {
      lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

// ---------- layout ----------
const out: string[] = [];
out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
out.push(`<rect width="${W}" height="${H}" fill="${C.paper}"/>`);

// header
out.push(`<rect width="${W}" height="222" fill="${C.ink}"/>`);
out.push(`<text x="40" y="84" font-family="${FONT}" font-weight="800" font-size="66" fill="#F2B544">Friday</text>`);
out.push(`<text x="984" y="76" text-anchor="end" font-family="${FONT}" font-weight="700" font-size="24" letter-spacing="3" fill="#C9CCD3">THE DAY'S WORLD NEWS</text>`);
out.push(`<text x="40" y="190" font-family="${FONT}" font-weight="800" font-size="96" fill="#fff">27 November 2026</text>`);

// grid
const M = 24, GAP = 16, TOP = 238, ROWH = 178;
const TW = (W - 2 * M - GAP) / 2;
stories.forEach((s, i) => {
  const col = i % 2, row = Math.floor(i / 2);
  const x = M + col * (TW + GAP);
  const y = TOP + row * (ROWH + GAP / 2);
  const h = ROWH - 8;
  out.push(`<rect x="${x}" y="${y}" width="${TW}" height="${h}" rx="14" fill="${C.card}"/>`);
  const cx = x + 18 + 60, cy = y + h / 2;
  out.push(`<circle cx="${cx}" cy="${cy}" r="60" fill="${s.color}"/>`);
  out.push(s.icon(cx, cy));
  const tx = x + 156, tw = TW - 156 - 16;
  const size = 27;
  const lines = wrap(s.headline, size, tw);
  const lh = 32;
  const blockH = 28 + lines.length * lh;
  let ty = y + (h - blockH) / 2 + 20;
  out.push(`<text x="${tx}" y="${ty}" font-family="${FONT}" font-weight="800" font-size="20" letter-spacing="1.5" fill="${s.color}">${esc(s.region)}</text>`);
  ty += 8;
  lines.forEach((ln) => {
    ty += lh;
    out.push(`<text x="${tx}" y="${ty}" font-family="${FONT}" font-weight="700" font-size="${size}" fill="${C.ink}">${esc(ln)}</text>`);
  });
});

// footer: what this is drawn from
out.push(`<text x="${W / 2}" y="1004" text-anchor="middle" font-family="${FONT}" font-weight="600" font-size="17" fill="${C.grey}">Events reported on 27 Nov 2026 · Sources: Reuters, AFP, ANSA, Euronews, Anadolu, Morning Star, Newsquawk</text>`);

out.push('</svg>');
process.stdout.write(out.join('\n') + '\n');
