// Version B card scenes: small flat-colour vignettes (a place, people or objects that show the story) drawn in a
// 116 x 162 panel, all in one style: a sky and a ground tinted from the card colour, dark ink shapes, white,
// the card colour and one warm accent. sceneB(key, x, y, colour) returns SVG for the panel at (x, y).

// scenes are drawn 116 units wide (SW) and shown centred in a PW_B-wide panel, losing a little of each side
const SW = 116;
export const PW_B = 104, PH_B = 162;

const INK = '#232838', WHITE = '#FFFFFF', GOLD = '#F2B544', RED = '#D23A2E', SMOKE = '#5E6472';

// mix a hex colour with white (t = 0 keeps it, 1 gives white)
export function tint(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(v + (255 - v) * t).toString(16).padStart(2, '0');
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}
// mix a hex colour with black
export function shade(hex: string, t: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.round(v * (1 - t)).toString(16).padStart(2, '0');
  return `#${ch((n >> 16) & 255)}${ch((n >> 8) & 255)}${ch(n & 255)}`;
}

type Pal = { c: string; sky: string; ground: string; deep: string };
const pal = (c: string): Pal => ({ c, sky: tint(c, 0.82), ground: tint(c, 0.55), deep: shade(c, 0.35) });

// sky + ground; `horizon` is the ground's top edge in panel units
const backdrop = (p: Pal, horizon = 118, ground = p.ground) =>
  `<rect width="${SW}" height="${PH_B}" fill="${p.sky}"/><rect y="${horizon}" width="${SW}" height="${PH_B - horizon}" fill="${ground}"/>`;

const waves = (y: number, col: string, w = 2.5) =>
  `<path d="M0 ${y} q7 -4 14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0" fill="none" stroke="${col}" stroke-width="${w}"/>`;

const SCENES: Record<string, (p: Pal) => string> = {
  // a tanker at sea, a black smoke column, an IRGC patrol boat and a mine in the water
  tanker: (p) => `${backdrop(p, 96, tint('#2456A4', 0.45))}
    <path d="M70 70 q-6 -14 4 -24 q-8 -12 6 -20 q2 -10 14 -8" fill="none" stroke="${SMOKE}" stroke-width="11" stroke-linecap="round"/>
    <path d="M12 84 H104 L96 100 H20 Z" fill="${INK}"/><rect x="78" y="70" width="16" height="14" fill="${INK}"/>
    <rect x="83" y="62" width="5" height="8" fill="${INK}"/><rect x="24" y="80" width="46" height="4" fill="${RED}"/>
    <path d="M64 84 l6 -10 l4 6 l5 -8 l3 12 Z" fill="${GOLD}"/>
    ${waves(106, WHITE)}${waves(136, tint('#2456A4', 0.7))}
    <path d="M14 124 H40 L36 131 H18 Z" fill="${INK}"/><rect x="24" y="119" width="8" height="5" fill="${INK}"/>
    <circle cx="84" cy="124" r="6" fill="${INK}"/>
    <g stroke="${INK}" stroke-width="2.5" stroke-linecap="round"><line x1="84" y1="114" x2="84" y2="134"/><line x1="74" y1="124" x2="94" y2="124"/></g>`,

  // power pylons at dusk, a cut line sparking, two attack drones and a dark town below
  grid: (p) => `<rect width="${SW}" height="${PH_B}" fill="${shade(p.c, 0.55)}"/>
    <circle cx="92" cy="34" r="9" fill="${tint(GOLD, 0.3)}"/>
    <path d="M0 140 V124 H12 V116 H24 V128 H38 V112 H52 V126 H66 V118 H80 V130 H96 V120 H116 V140 Z" fill="${INK}"/>
    <rect y="140" width="${SW}" height="22" fill="${shade(p.c, 0.7)}"/>
    <g fill="none" stroke="${tint(p.c, 0.75)}" stroke-width="3" stroke-linejoin="round">
      <path d="M22 140 L30 72 H38 L46 140 M24 120 L42 104 M44 120 L26 104 M28 98 L40 86 M40 98 L28 86"/>
      <path d="M74 140 L82 80 H90 L98 140 M76 122 L94 108 M96 122 L78 108"/></g>
    <g stroke="${tint(p.c, 0.75)}" stroke-width="2"><path d="M20 76 H48 M72 84 H100" stroke-width="3"/>
      <path d="M48 77 Q60 84 72 85" fill="none"/><path d="M0 74 Q10 76 20 77" fill="none"/></g>
    <path d="M58 84 l4 -8 l2 6 l6 -6 l-2 8 l6 0 l-8 6 l1 -5 Z" fill="${GOLD}"/>
    <g fill="${WHITE}"><path d="M8 26 L34 38 L26 40 L24 50 Z"/><path d="M44 10 L70 22 L62 24 L60 34 Z"/></g>`,

  // the Shanghai skyline with the Oriental Pearl tower and a rising market line
  stocksUp: (p) => `${backdrop(p, 128)}
    <g fill="${INK}"><rect x="6" y="96" width="14" height="32"/><rect x="22" y="84" width="12" height="44"/>
      <rect x="78" y="70" width="14" height="58"/><path d="M94 128 V60 l8 -10 l8 10 V128 Z"/><rect x="62" y="92" width="14" height="36"/>
      <rect x="48" y="44" width="3" height="84"/><circle cx="49.5" cy="96" r="7"/><circle cx="49.5" cy="66" r="5"/>
      <path d="M41 128 L49.5 100 L58 128 Z"/><rect x="49" y="28" width="1.6" height="18"/></g>
    <path d="M4 112 L26 98 L42 104 L64 78 L80 84 L104 46" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M94 42 L110 38 L106 54 Z" fill="${RED}"/>
    ${waves(142, tint(p.c, 0.3), 2)}`,

  // Wellington's Beehive with a parliament seat arc above: one seat short
  hemicycle: (p) => {
    let seats = '';
    for (const [r, n] of [[42, 13], [32, 10], [22, 7]] as const)
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i * Math.PI) / (n - 1);
        const gov = i < Math.ceil(n / 2) - (r === 42 ? 1 : 0);
        seats += `<circle cx="${(58 + r * Math.cos(a)).toFixed(1)}" cy="${(64 + r * Math.sin(a)).toFixed(1)}" r="4" fill="${gov ? p.c : WHITE}" stroke="${INK}" stroke-width="1"/>`;
      }
    return `${backdrop(p, 126)}${seats}
      <path d="M30 126 V104 H86 V126 Z" fill="${INK}"/>
      <path d="M36 104 V96 H80 V104 Z" fill="${INK}"/><path d="M42 96 V88 H74 V96 Z" fill="${INK}"/>
      <g fill="${tint(p.c, 0.6)}"><rect x="36" y="108" width="5" height="12"/><rect x="46" y="108" width="5" height="12"/>
      <rect x="56" y="108" width="5" height="12"/><rect x="66" y="108" width="5" height="12"/><rect x="76" y="108" width="5" height="12"/></g>`;
  },

  // a server rack under a cloud, its padlock broken open, a military jet passing
  brokenLock: (p) => `${backdrop(p, 136)}
    <path d="M22 62 a16 16 0 0 1 8 -28 a22 22 0 0 1 42 -6 a16 16 0 0 1 22 34 Z" fill="${WHITE}"/>
    <rect x="34" y="66" width="48" height="70" rx="4" fill="${INK}"/>
    <g fill="${tint(p.c, 0.5)}"><rect x="40" y="74" width="36" height="8" rx="2"/><rect x="40" y="88" width="36" height="8" rx="2"/>
      <rect x="40" y="102" width="36" height="8" rx="2"/><rect x="40" y="116" width="36" height="8" rx="2"/></g>
    <g fill="${GOLD}"><circle cx="70" cy="78" r="1.8"/><circle cx="70" cy="92" r="1.8"/><circle cx="70" cy="106" r="1.8"/></g>
    <path d="M74 98 V88 a10 10 0 0 1 19 -4" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <rect x="68" y="98" width="30" height="24" rx="4" fill="${RED}"/><circle cx="83" cy="108" r="3.5" fill="${WHITE}"/>
    <path d="M14 14 L38 10 L48 4 L52 4 L48 11 L60 11 L64 7 L66 7 L64 15 L48 16 L40 21 L36 21 L40 16 Z" fill="${INK}"/>`,

  // a columned exchange front with a flag, a market line climbing above it
  wallSt: (p) => `${backdrop(p, 132)}
    <path d="M12 74 L58 54 L104 74 Z" fill="${INK}"/><rect x="14" y="74" width="88" height="6" fill="${INK}"/>
    <g fill="${WHITE}" stroke="${INK}" stroke-width="1.5"><rect x="20" y="82" width="9" height="40"/><rect x="36" y="82" width="9" height="40"/>
      <rect x="52" y="82" width="9" height="40"/><rect x="68" y="82" width="9" height="40"/><rect x="84" y="82" width="9" height="40"/></g>
    <rect x="10" y="122" width="96" height="10" fill="${INK}"/>
    <line x1="58" y1="54" x2="58" y2="36" stroke="${INK}" stroke-width="2"/>
    <rect x="58" y="36" width="16" height="10" fill="${RED}"/><rect x="58" y="36" width="7" height="5" fill="#2456A4"/>
    <path d="M6 42 L22 34 L34 38 L48 20 L62 24 L84 8" fill="none" stroke="#1C8A4C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 4 L94 2 L88 16 Z" fill="#1C8A4C"/>
    <g fill="${p.deep}"><circle cx="18" cy="146" r="4"/><rect x="14" y="150" width="8" height="12" rx="3"/>
      <circle cx="96" cy="146" r="4"/><rect x="92" y="150" width="8" height="12" rx="3"/></g>`,

  // a speaker at a lectern before a crowd of students with raised hands and a banner
  podium: (p) => {
    let crowd = '';
    for (let i = 0; i < 8; i++) {
      const x = 6 + i * 14.5, y = 132 + (i % 2) * 6;
      crowd += `<circle cx="${x}" cy="${y}" r="6" fill="${INK}"/><rect x="${x - 7}" y="${y + 5}" width="14" height="30" rx="5" fill="${INK}"/>`;
      if (i % 3 === 1) crowd += `<rect x="${x + 3}" y="${y - 18}" width="3.5" height="16" rx="1.5" fill="${INK}"/>`;
    }
    return `${backdrop(p, 140)}
      <rect x="10" y="22" width="96" height="20" rx="2" fill="${RED}"/>
      <g fill="${WHITE}"><rect x="18" y="30" width="18" height="4"/><rect x="42" y="30" width="30" height="4"/><rect x="78" y="30" width="20" height="4"/></g>
      <circle cx="58" cy="62" r="10" fill="${p.deep}"/><path d="M40 96 a18 18 0 0 1 36 0 Z" fill="${p.deep}"/>
      <path d="M36 92 H80 L74 124 H42 Z" fill="${WHITE}" stroke="${INK}" stroke-width="2"/>
      <g stroke="${INK}" stroke-width="2.5" stroke-linecap="round"><line x1="50" y1="92" x2="53" y2="80"/><line x1="66" y1="92" x2="63" y2="80"/></g>
      ${crowd}`;
  },

  // a clinic with a red cross sign, one corner blown out, smoke and rubble
  clinic: (p) => `${backdrop(p, 132)}
    <path d="M80 60 q-10 -12 2 -22 q-8 -12 8 -16 q0 -10 12 -10" fill="none" stroke="${SMOKE}" stroke-width="10" stroke-linecap="round"/>
    <path d="M12 132 V66 H70 L76 76 L84 70 L96 84 V132 Z" fill="${WHITE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="20" y="58" width="44" height="10" fill="${INK}"/>
    <rect x="30" y="76" width="22" height="22" rx="3" fill="${RED}"/>
    <rect x="38" y="79" width="6" height="16" fill="${WHITE}"/><rect x="33" y="84" width="16" height="6" fill="${WHITE}"/>
    <g fill="${tint(p.c, 0.6)}"><rect x="20" y="106" width="12" height="12"/><rect x="40" y="106" width="12" height="12"/></g>
    <rect x="62" y="104" width="14" height="28" fill="${INK}"/>
    <g fill="${SMOKE}"><path d="M80 132 l6 -10 l8 4 l6 -8 l8 14 Z"/><path d="M96 140 l8 -6 l8 6 Z"/></g>
    <path d="M86 92 l4 -8 l2 6 l6 -5 l-2 7 l6 1 l-8 4 l1 -5 Z" fill="${GOLD}"/>`,

  // a courthouse with columns and a gavel coming down on its block
  gavel: (p) => `${backdrop(p, 122)}
    <path d="M10 50 L50 30 L90 50 Z" fill="${INK}"/><rect x="12" y="50" width="76" height="6" fill="${INK}"/>
    <g fill="${WHITE}" stroke="${INK}" stroke-width="1.5"><rect x="16" y="58" width="9" height="40"/><rect x="32" y="58" width="9" height="40"/>
      <rect x="59" y="58" width="9" height="40"/><rect x="75" y="58" width="9" height="40"/></g>
    <rect x="8" y="98" width="84" height="7" fill="${INK}"/><rect x="4" y="105" width="92" height="5" fill="${INK}"/>
    <g transform="rotate(-32 92 104)"><rect x="80" y="96" width="26" height="13" rx="3" fill="${p.deep}"/>
      <rect x="90" y="108" width="6" height="22" rx="2" fill="${p.deep}"/></g>
    <rect x="68" y="122" width="40" height="8" rx="2" fill="${p.deep}"/>
    <g stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"><line x1="66" y1="112" x2="60" y2="106"/><line x1="64" y1="122" x2="56" y2="122"/></g>`,
};

export function sceneB(key: string, x: number, y: number, c: string): string {
  const draw = SCENES[key];
  if (!draw) throw new Error(`no version-B scene "${key}"`);
  const id = `sc-${key}`;
  return `<clipPath id="${id}"><path d="M10 0 H${PW_B} V${PH_B} H10 a10 10 0 0 1 -10 -10 V10 a10 10 0 0 1 10 -10 Z"/></clipPath>`
    + `<g transform="translate(${x} ${y})" clip-path="url(#${id})"><g transform="translate(${(PW_B - SW) / 2} 0)">${draw(pal(c))}</g></g>`;
}
