// Version B card scenes: small flat-colour vignettes (a place, people or objects that show the story) drawn in a
// 116 x 162 panel, all in one style: a sky and a ground tinted from the card colour, dark ink shapes, white,
// the card colour and one warm accent. sceneB(key, x, y, colour) returns SVG for the panel at (x, y).

export const PW_B = 116, PH_B = 162;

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
  `<rect width="${PW_B}" height="${PH_B}" fill="${p.sky}"/><rect y="${horizon}" width="${PW_B}" height="${PH_B - horizon}" fill="${ground}"/>`;

const waves = (y: number, col: string, w = 2.5) =>
  `<path d="M0 ${y} q7 -4 14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0 t14.5 0" fill="none" stroke="${col}" stroke-width="${w}"/>`;

const SCENES: Record<string, (p: Pal) => string> = {
  // a tanker at sea, a black smoke column, an IRGC patrol boat and a mine in the water
  tanker: (p) => `${backdrop(p, 96, tint('#2456A4', 0.45))}
    <path d="M70 70 q-6 -14 4 -24 q-8 -12 6 -20 q2 -10 14 -8" fill="none" stroke="${SMOKE}" stroke-width="11" stroke-linecap="round"/>
    <path d="M12 84 H104 L96 100 H20 Z" fill="${INK}"/><rect x="78" y="70" width="16" height="14" fill="${INK}"/>
    <rect x="83" y="62" width="5" height="8" fill="${INK}"/><rect x="24" y="80" width="46" height="4" fill="${RED}"/>
    <path d="M64 84 l6 -10 l4 6 l5 -8 l3 12 Z" fill="${GOLD}"/>
    ${waves(108, WHITE)}${waves(124, tint('#2456A4', 0.7))}
    <path d="M14 136 H40 L36 143 H18 Z" fill="${INK}"/><rect x="24" y="131" width="8" height="5" fill="${INK}"/>
    <circle cx="82" cy="144" r="6" fill="${INK}"/>
    <g stroke="${INK}" stroke-width="2.5" stroke-linecap="round"><line x1="82" y1="134" x2="82" y2="154"/><line x1="72" y1="144" x2="92" y2="144"/></g>`,

  // power pylons at dusk, a cut line sparking, two attack drones and a dark town below
  grid: (p) => `<rect width="${PW_B}" height="${PH_B}" fill="${shade(p.c, 0.55)}"/>
    <circle cx="92" cy="34" r="9" fill="${tint(GOLD, 0.3)}"/>
    <path d="M0 140 V124 H12 V116 H24 V128 H38 V112 H52 V126 H66 V118 H80 V130 H96 V120 H116 V140 Z" fill="${INK}"/>
    <rect y="140" width="${PW_B}" height="22" fill="${shade(p.c, 0.7)}"/>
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
    <path d="M22 54 a16 16 0 0 1 8 -28 a22 22 0 0 1 42 -6 a16 16 0 0 1 22 34 Z" fill="${WHITE}"/>
    <rect x="34" y="66" width="48" height="70" rx="4" fill="${INK}"/>
    <g fill="${tint(p.c, 0.5)}"><rect x="40" y="74" width="36" height="8" rx="2"/><rect x="40" y="88" width="36" height="8" rx="2"/>
      <rect x="40" y="102" width="36" height="8" rx="2"/><rect x="40" y="116" width="36" height="8" rx="2"/></g>
    <g fill="${GOLD}"><circle cx="70" cy="78" r="1.8"/><circle cx="70" cy="92" r="1.8"/><circle cx="70" cy="106" r="1.8"/></g>
    <path d="M74 98 V88 a10 10 0 0 1 19 -4" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    <rect x="68" y="98" width="30" height="24" rx="4" fill="${RED}"/><circle cx="83" cy="108" r="3.5" fill="${WHITE}"/>
    <path d="M6 150 L30 146 L40 140 L44 140 L40 147 L52 147 L56 143 L58 143 L56 151 L40 152 L32 157 L28 157 L32 152 Z" fill="${INK}"/>`,

  // a courthouse with columns and a gavel coming down on its block
  gavel: (p) => `${backdrop(p, 130)}
    <path d="M14 66 L58 44 L102 66 Z" fill="${INK}"/><rect x="16" y="66" width="84" height="6" fill="${INK}"/>
    <g fill="${WHITE}" stroke="${INK}" stroke-width="1.5"><rect x="20" y="74" width="10" height="44"/><rect x="38" y="74" width="10" height="44"/>
      <rect x="68" y="74" width="10" height="44"/><rect x="86" y="74" width="10" height="44"/></g>
    <rect x="12" y="118" width="92" height="8" fill="${INK}"/><rect x="8" y="126" width="100" height="5" fill="${INK}"/>
    <g transform="rotate(-30 66 136)"><rect x="50" y="128" width="30" height="14" rx="3" fill="${p.deep}"/>
      <rect x="62" y="141" width="6" height="22" rx="2" fill="${p.deep}"/></g>
    <rect x="70" y="148" width="34" height="8" rx="2" fill="${p.deep}"/>
    <g stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"><line x1="106" y1="138" x2="112" y2="132"/><line x1="108" y1="146" x2="114" y2="146"/></g>`,
};

export function sceneB(key: string, x: number, y: number, c: string): string {
  const draw = SCENES[key];
  if (!draw) throw new Error(`no version-B scene "${key}"`);
  const id = `sc-${key}`;
  return `<clipPath id="${id}"><path d="M10 0 H${PW_B} V${PH_B} H10 a10 10 0 0 1 -10 -10 V10 a10 10 0 0 1 10 -10 Z"/></clipPath>`
    + `<g transform="translate(${x} ${y})" clip-path="url(#${id})">${draw(pal(c))}</g>`;
}
