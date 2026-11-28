// Small drawn scenes for the card panels: white (and one accent) on the panel colour, drawn in a 100x100 box
// and scaled to fit the 92 px panel. scene(key, cx, cy, panelColour) returns SVG.

const FONT = 'Be Vietnam Pro';
const S = 0.74; // 100-unit box -> 74 px

const star = (x: number, y: number, r: number) => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r;
    p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${p.join(' ')}" stroke="none"/>`;
};

const ACC = '#F6D27A'; // the one warm accent used inside scenes

// each body is drawn in white on the panel colour `c`
const BODIES: Record<string, (c: string) => string> = {
  dot: () => `<circle cx="50" cy="50" r="20" stroke="none"/>`,

  // drone over a low skyline
  drone: () => `
    <path d="M4 96 V78 H18 V70 H30 V82 H42 V66 H56 V80 H70 V72 H82 V84 H96 V96 Z" stroke="none" opacity="0.55"/>
    <g stroke-width="6" stroke-linecap="round"><line x1="26" y1="22" x2="74" y2="50"/><line x1="74" y1="22" x2="26" y2="50"/></g>
    <rect x="39" y="27" width="22" height="18" rx="5" stroke="none"/>
    <g stroke="none"><ellipse cx="24" cy="19" rx="15" ry="4.5"/><ellipse cx="76" cy="19" rx="15" ry="4.5"/>
    <ellipse cx="24" cy="53" rx="15" ry="4.5"/><ellipse cx="76" cy="53" rx="15" ry="4.5"/></g>`,

  // tanker on waves with a sea mine
  tanker: () => `
    <path d="M6 50 H94 L84 68 H16 Z" stroke="none"/>
    <rect x="68" y="34" width="16" height="16" stroke="none"/><rect x="74" y="24" width="6" height="10" stroke="none"/>
    <path d="M4 76 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke-width="4"/>
    <circle cx="36" cy="88" r="7" fill="${ACC}" stroke="none"/>
    <g stroke="${ACC}" stroke-width="3.5" stroke-linecap="round"><line x1="36" y1="77" x2="36" y2="99"/><line x1="25" y1="88" x2="47" y2="88"/>
    <line x1="28" y1="80" x2="44" y2="96"/><line x1="44" y1="80" x2="28" y2="96"/></g>`,

  // EU stars around a struck-through euro
  euNoDeal: () => {
    let s = '';
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; s += star(50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a), 7); }
    return s + `<text x="50" y="64" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="40" stroke="none">€</text>`
      + `<line x1="28" y1="72" x2="72" y2="28" stroke-width="7" stroke-linecap="round"/>`;
  },

  // parliament hemicycle, a gap in the majority
  hemicycle: () => {
    let s = '';
    for (const [r, n] of [[44, 13], [33, 10], [22, 7]] as const)
      for (let i = 0; i < n; i++) {
        const a = Math.PI + (i * Math.PI) / (n - 1);
        s += `<circle cx="${(50 + r * Math.cos(a)).toFixed(1)}" cy="${(72 + r * Math.sin(a)).toFixed(1)}" r="4.6" stroke="none"${i >= n - 3 ? ' opacity="0.4"' : ''}/>`;
      }
    return s + `<rect x="40" y="78" width="20" height="16" rx="3" stroke="none"/>`;
  },

  // ballot box and a clock: vote put off
  ballotDelay: (c) => `
    <rect x="30" y="10" width="32" height="40" rx="2" stroke="none"/>
    <path d="M37 30 L44 37 L56 22" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="8" y="44" width="76" height="48" rx="5" stroke="none"/>
    <rect x="24" y="42" width="44" height="6" rx="3" fill="${c}" stroke="none"/>
    <circle cx="76" cy="76" r="20" fill="${c}" stroke="#fff" stroke-width="5"/>
    <path d="M76 65 V76 L84 81" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,

  // storm cloud, lightning and floodwater
  storm: () => `
    <path d="M18 46 a15 15 0 0 1 4 -29 a22 22 0 0 1 41 -4 a16 16 0 0 1 10 33 Z" stroke="none"/>
    <path d="M50 40 L36 64 H47 L40 84 L64 58 H53 L60 40 Z" fill="${ACC}" stroke="none"/>
    <g stroke-width="4" stroke-linecap="round"><line x1="22" y1="54" x2="17" y2="68"/><line x1="78" y1="54" x2="73" y2="68"/></g>
    <path d="M2 90 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke-width="5"/>`,

  // broken padlock
  brokenLock: (c) => `
    <path d="M30 44 V28 a20 20 0 0 1 38 -8" fill="none" stroke-width="9" stroke-linecap="round"/>
    <rect x="20" y="44" width="60" height="46" rx="8" stroke="none"/>
    <circle cx="50" cy="62" r="7" fill="${c}" stroke="none"/><rect x="47" y="64" width="6" height="14" fill="${c}" stroke="none"/>`,

  // power pylon with a cut line sparking, two delta-wing attack drones diving at it
  grid: () => `
    <path d="M36 98 L46 40 H54 L64 98 M39 82 L59 66 M61 82 L41 66 M42 64 L56 52 M58 64 L44 52" fill="none" stroke-width="4" stroke-linejoin="round"/>
    <path d="M26 46 H74 M30 58 H70" fill="none" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 47 Q14 54 0 52 M74 47 Q86 54 100 52" fill="none" stroke-width="3"/>
    <path d="M30 59 Q20 66 10 70" fill="none" stroke-width="3"/>
    <path d="M70 59 L78 62" fill="none" stroke-width="3"/>
    <g fill="${ACC}" stroke="none"><path d="M84 58 l5 4 l6 -3 l-3 6 l5 4 l-7 0 l-2 6 l-2 -6 l-7 0 l5 -4 l-3 -6 Z"/></g>
    <g stroke="none"><path d="M6 6 L30 18 L22 20 L20 28 Z"/><path d="M60 0 L84 12 L76 14 L74 22 Z"/></g>`,

  // candlesticks climbing, a gold up arrow
  stocksUp: () => `
    <line x1="4" y1="94" x2="96" y2="94" stroke-width="4" stroke-linecap="round"/>
    <g stroke-width="3"><line x1="16" y1="62" x2="16" y2="88"/><line x1="36" y1="54" x2="36" y2="84"/>
    <line x1="56" y1="38" x2="56" y2="74"/><line x1="76" y1="18" x2="76" y2="62"/></g>
    <g stroke="none"><rect x="10" y="68" width="12" height="14" rx="2"/><rect x="30" y="58" width="12" height="20" rx="2"/>
    <rect x="50" y="44" width="12" height="24" rx="2"/><rect x="70" y="24" width="12" height="30" rx="2" fill="${ACC}"/></g>
    <path d="M8 52 L30 40 L48 30 L66 12" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 8 L74 4 L70 22 Z" stroke="none"/>`,

  // judge's gavel striking its block
  gavel: () => `
    <g transform="rotate(-35 50 50)" stroke="none">
      <rect x="22" y="18" width="44" height="22" rx="5"/><rect x="18" y="14" width="8" height="30" rx="3"/>
      <rect x="62" y="14" width="8" height="30" rx="3"/><rect x="40" y="38" width="8" height="48" rx="3"/></g>
    <rect x="44" y="78" width="46" height="12" rx="3" stroke="none"/><rect x="38" y="90" width="58" height="7" rx="2" stroke="none"/>
    <g stroke="${ACC}" stroke-width="4" stroke-linecap="round"><line x1="92" y1="60" x2="98" y2="54"/><line x1="94" y1="70" x2="100" y2="70"/></g>`,

  // house up to its windows in water, rain falling
  flood: (c) => `
    <g stroke-width="4" stroke-linecap="round"><line x1="14" y1="6" x2="8" y2="20"/><line x1="34" y1="2" x2="28" y2="16"/>
    <line x1="74" y1="4" x2="68" y2="18"/><line x1="94" y1="8" x2="88" y2="22"/></g>
    <path d="M24 52 L50 28 L76 52 V82 H24 Z" stroke="none"/>
    <rect x="34" y="56" width="12" height="12" fill="${c}" stroke="none"/><rect x="56" y="56" width="12" height="12" fill="${c}" stroke="none"/>
    <path d="M0 74 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V100 H0 Z" fill="${c}" stroke="none"/>
    <path d="M0 74 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke-width="4"/>
    <path d="M4 88 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke-width="4"/>`,

  // a columned exchange front with a rising arrow over it
  wallSt: () => `
    <path d="M12 44 L50 26 L88 44 Z" stroke="none"/><rect x="14" y="46" width="72" height="6" stroke="none"/>
    <g stroke="none"><rect x="20" y="56" width="8" height="30"/><rect x="36" y="56" width="8" height="30"/>
    <rect x="56" y="56" width="8" height="30"/><rect x="72" y="56" width="8" height="30"/></g>
    <rect x="10" y="88" width="80" height="8" stroke="none"/>
    <path d="M18 22 L40 14 L56 18 L82 2" fill="none" stroke="${ACC}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M74 0 L92 -2 L86 14 Z" fill="${ACC}" stroke="none"/>`,

  // a speaker at a lectern with two microphones, raised hands in front
  podium: () => `
    <circle cx="50" cy="18" r="11" stroke="none"/><path d="M32 52 a18 18 0 0 1 36 0 Z" stroke="none"/>
    <path d="M24 52 H76 L70 96 H30 Z" stroke="none"/>
    <g stroke-width="3.5" stroke-linecap="round"><line x1="40" y1="52" x2="44" y2="38"/><line x1="60" y1="52" x2="56" y2="38"/></g>
    <g fill="${ACC}" stroke="none"><circle cx="44" cy="36" r="4"/><circle cx="56" cy="36" r="4"/></g>
    <g stroke="none"><path d="M4 96 V74 l4 -8 l4 8 V96 Z"/><path d="M88 96 V70 l4 -8 l4 8 V96 Z"/></g>`,

  // a clinic with a medical cross, its corner blown out, smoke rising
  clinic: (c) => `
    <path d="M60 30 q-8 -10 2 -18 q-6 -10 8 -12" fill="none" stroke-width="7" stroke-linecap="round" opacity="0.6"/>
    <path d="M10 96 V40 H58 L66 50 L74 44 L90 56 V96 Z" stroke="none"/>
    <rect x="22" y="50" width="22" height="22" rx="3" fill="${c}" stroke="none"/>
    <rect x="29" y="53" width="8" height="16" fill="#fff" stroke="none"/><rect x="25" y="57" width="16" height="8" fill="#fff" stroke="none"/>
    <rect x="58" y="70" width="12" height="26" fill="${c}" stroke="none"/>
    <g fill="${ACC}" stroke="none"><path d="M74 62 l4 6 l6 -2 l-3 6 l5 4 l-7 1 l-1 6 l-4 -5 l-6 2 l2 -6 l-5 -4 l7 -1 Z"/></g>`,

  // gold bars and a rising arrow
  goldUp: () => `
    <g fill="${ACC}" stroke="#fff" stroke-width="4" stroke-linejoin="round">
    <path d="M6 94 L15 74 H45 L54 94 Z"/><path d="M54 94 L63 74 H78 L86 94 Z"/><path d="M22 74 L31 54 H57 L66 74 Z"/></g>
    <path d="M44 40 L60 24 L70 32 L88 12" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M76 10 L94 4 L92 22 Z" stroke="none"/>`,
};

export function scene(key: string, cx: number, cy: number, c: string): string {
  const body = BODIES[key];
  if (!body) throw new Error(`no scene "${key}"`);
  return `<g transform="translate(${(cx - 50 * S).toFixed(1)} ${(cy - 50 * S).toFixed(1)}) scale(${S})" fill="#fff" stroke="#fff">${body(c)}</g>`;
}
