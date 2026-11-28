// The day's stories: all happened or were first reported on Friday 27 November 2026 (any time zone).
// Numbering on the image follows this order: cards (tier 1) first, then the list (tier 2).

export type Status = 'REPORTED' | 'CLAIM' | 'ONGOING';
export type Field = 'conflict' | 'politics' | 'economy' | 'disaster' | 'tech' | 'society';
export type Area = 'Middle East' | 'Europe' | 'Americas' | 'Africa' | 'Asia-Pacific' | 'South Asia' | 'Global';

export type Story = {
  id: string;
  region: string;        // place tag shown on the image
  area: Area;            // broad region, counted in the banner chips
  field: Field;          // colour key
  fieldLabel: string;    // field tag shown on cards
  headline: string;
  short?: string;        // list wording, when the headline is too long for one list row
  detail: string;
  sources: string[];
  status: Status;
  utc?: string;          // HH:MM, when it happened or was first reported
  pin?: [lon: number, lat: number];
  scene?: string;        // key into scenes.ts (cards)
  tier: 1 | 2;
};


// the three biggest stories, in one line under the date
export const summary = 'Gulf row over drone deaths · Russian drones cut Ukraine’s power · EU budget talks collapse';

const T1 = 1 as const, T2 = 2 as const;
export const stories: Story[] = [
  // ---- cards ----
  { id: 'kuwait', region: 'Kuwait', area: 'Middle East', field: 'conflict', fieldLabel: 'Diplomacy',
    headline: 'Kuwait summons Iran’s envoy over 2 Italian deaths', short: 'Kuwait summons Iran’s envoy',
    detail: 'Iran denies the 26 Nov drone strike; UN chief condemns it', sources: ['Al Jazeera', 'AFP'],
    status: 'REPORTED', utc: '15:00', pin: [47.98, 29.37], scene: 'drone', tier: T1 },
  { id: 'hormuz', region: 'Strait of Hormuz', area: 'Middle East', field: 'conflict', fieldLabel: 'Shipping',
    headline: 'Iran’s IRGC says a tanker hit a mine in Hormuz', detail: 'No ship named, not confirmed; Brent settles at $95.44',
    sources: ['IRIB', 'JPost', 'Reuters'], status: 'CLAIM', utc: '11:56', pin: [56.35, 26.4], scene: 'tanker', tier: T1 },
  { id: 'ukraine', region: 'Ukraine', area: 'Europe', field: 'conflict', fieldLabel: 'War',
    headline: 'Russia fires 155 drones at Ukraine’s grid and rail', detail: 'Power cut in 6 regions; 6 killed, 25 hurt in a day',
    sources: ['Kyiv Independent', 'Euronews'], status: 'REPORTED', utc: '03:00', pin: [31.5, 49.0], scene: 'grid', tier: T1 },
  { id: 'eu', region: 'Brussels', area: 'Europe', field: 'politics', fieldLabel: 'Politics',
    headline: 'EU budget summit collapses without a deal', detail: '€1.58tn 2028-34 plan fails; leaders try again 17-18 Dec',
    sources: ['CNBC', 'Euronews'], status: 'REPORTED', utc: '00:15', pin: [4.38, 50.84], scene: 'euNoDeal', tier: T1 },
  { id: 'china', region: 'China', area: 'Asia-Pacific', field: 'economy', fieldLabel: 'Markets',
    headline: 'Beijing pledge lifts Shanghai stocks 3.7%', detail: 'Best day since 2024; gold rebounds about 3% in London',
    sources: ['Bloomberg', 'BullionVault'], status: 'REPORTED', utc: '04:00', pin: [121.47, 31.23], scene: 'stocksUp', tier: T1 },
  { id: 'nz', region: 'New Zealand', area: 'Asia-Pacific', field: 'politics', fieldLabel: 'Election',
    headline: 'Final count leaves Luxon’s coalition a seat short', detail: '65 of 130 seats, 66 needed; talks may take weeks',
    sources: ['ABC', '1News'], status: 'REPORTED', utc: '01:00', pin: [174.78, -41.29], scene: 'hemicycle', tier: T1 },
  { id: 'usaf', region: 'United States', area: 'Americas', field: 'tech', fieldLabel: 'Cyber',
    headline: 'Hackers breached a US Air Force cloud platform', detail: 'It hosts payroll and radar data; a US official confirms',
    sources: ['Reuters', 'NBC'], status: 'REPORTED', utc: '15:28', pin: [-77.06, 38.87], scene: 'brokenLock', tier: T1 },
  { id: 'kenya', region: 'Kenya', area: 'Africa', field: 'society', fieldLabel: 'Justice',
    headline: 'Kenyan cult leader guilty over 123 starvation deaths', detail: 'Paul Mackenzie and 29 others convicted of manslaughter',
    sources: ['Al Jazeera'], status: 'REPORTED', utc: '09:00', pin: [39.67, -4.04], scene: 'gavel', tier: T1 },
  { id: 'ecuador', region: 'Ecuador', area: 'Americas', field: 'disaster', fieldLabel: 'Floods',
    headline: 'El Niño floods kill 34 in Ecuador and hit Peru', detail: '47,000 affected; rivers swamp the port city of Manta',
    sources: ['Reuters', 'Al Jazeera'], status: 'ONGOING', pin: [-80.72, -0.95], scene: 'flood', tier: T1 },

  // ---- list ----
  { id: 'gaza', region: 'Gaza', area: 'Middle East', field: 'conflict', fieldLabel: 'War', headline: 'Strike on MSF clinic kills 2 staff',
    detail: '', sources: ['Al Jazeera'], status: 'REPORTED', utc: '20:00', pin: [34.44, 31.52], tier: T2 },
  { id: 'yemen', region: 'Yemen', area: 'Middle East', field: 'conflict', fieldLabel: 'War', headline: 'Houthis: Saudi strike killed 11',
    detail: '', sources: ['AFP'], status: 'CLAIM', utc: '10:40', pin: [43.89, 13.21], tier: T2 },
  { id: 'germany', region: 'Germany', area: 'Europe', field: 'politics', fieldLabel: 'Budget', headline: 'Record 2027 budget passes',
    detail: '', sources: ['ZDF'], status: 'REPORTED', utc: '16:20', pin: [13.38, 52.52], tier: T2 },
  { id: 'canary', region: 'Canaries', area: 'Europe', field: 'society', fieldLabel: 'Migration', headline: '8 dead on migrant boat',
    detail: '', sources: ['Al Jazeera'], status: 'REPORTED', pin: [-18.0, 27.1], tier: T2 },
  { id: 'storm', region: 'US', area: 'Americas', field: 'disaster', fieldLabel: 'Weather', headline: 'Storm: 440k still without power',
    detail: '', sources: ['CBS'], status: 'ONGOING', utc: '20:00', pin: [-75.0, 40.0], tier: T2 },
  { id: 'blackfriday', region: 'US', area: 'Americas', field: 'economy', fieldLabel: 'Retail', headline: 'Black Friday online: $9.7bn by 6pm',
    detail: '', sources: ['Adobe', 'Reuters'], status: 'REPORTED', utc: '23:30', pin: [-95.0, 37.0], tier: T2 },
  { id: 'mexico', region: 'Mexico', area: 'Americas', field: 'politics', fieldLabel: 'Diplomacy', headline: 'Protest to US over DEA tip line',
    detail: '', sources: ['Al Jazeera'], status: 'REPORTED', utc: '13:30', pin: [-99.13, 19.43], tier: T2 },
  { id: 'puertorico', region: 'Puerto Rico', area: 'Americas', field: 'society', fieldLabel: 'Protest', headline: 'Protest over power bills',
    detail: '', sources: ['AP'], status: 'REPORTED', pin: [-66.11, 18.47], tier: T2 },
  { id: 'joburg', region: 'Jo’burg', area: 'Africa', field: 'politics', fieldLabel: 'Politics', headline: 'Mashaba elected mayor',
    detail: '', sources: ['Reuters'], status: 'REPORTED', pin: [28.05, -26.2], tier: T2 },
  { id: 'nhi', region: 'S. Africa', area: 'Africa', field: 'society', fieldLabel: 'Health', headline: 'Court upholds health law',
    detail: '', sources: ['TimesLIVE'], status: 'REPORTED', utc: '08:00', pin: [28.04, -26.19], tier: T2 },
  { id: 'sudan', region: 'Sudan', area: 'Africa', field: 'conflict', fieldLabel: 'War', headline: 'RSF raids kill 14 in Darfur (NGO)',
    detail: '', sources: ['MEMO'], status: 'CLAIM', pin: [26.5, 11.5], tier: T2 },
  { id: 'brent', region: 'Oil', area: 'Global', field: 'economy', fieldLabel: 'Markets', headline: 'Brent $95.44, first weekly gain of Nov',
    detail: '', sources: ['Reuters'], status: 'REPORTED', utc: '19:30', tier: T2 },
  { id: 'ebola', region: 'WHO', area: 'Global', field: 'society', fieldLabel: 'Health', headline: 'New Ebola advice; 11,613 cases',
    detail: '', sources: ['WHO'], status: 'ONGOING', pin: [30.0, 1.5], tier: T2 },
  { id: 'india', region: 'India', area: 'South Asia', field: 'economy', fieldLabel: 'Markets', headline: 'Sensex falls 1.2% as oil rises',
    detail: '', sources: ['Business Standard'], status: 'REPORTED', utc: '10:00', pin: [72.83, 18.93], tier: T2 },
  { id: 'pakistan', region: 'Pakistan', area: 'South Asia', field: 'conflict', fieldLabel: 'Security', headline: 'Convoy attack kills 2-4 soldiers',
    detail: '', sources: ['IANS'], status: 'REPORTED', pin: [63.0, 26.0], tier: T2 },
  { id: 'hk', region: 'Hong Kong', area: 'Asia-Pacific', field: 'disaster', fieldLabel: 'Accident', headline: 'Ferry hits dock, 22 hurt',
    detail: '', sources: ['HKFP'], status: 'REPORTED', utc: '01:25', pin: [114.1, 22.35], tier: T2 },
  { id: 'taiwan', region: 'Taiwan', area: 'Asia-Pacific', field: 'conflict', fieldLabel: 'Security', headline: '30 Chinese jets on vote eve',
    detail: '', sources: ['Taipei Times'], status: 'CLAIM', pin: [119.5, 24.5], tier: T2 },
  { id: 'cricket', region: 'Cricket', area: 'Asia-Pacific', field: 'society', fieldLabel: 'Sport', headline: 'NZ 246/5 v India, 2nd Test day 1',
    detail: '', sources: ['NZ Herald'], status: 'REPORTED', utc: '05:30', pin: [172.62, -43.53], tier: T2 },
];

// big stories left out because they happened before 27 Nov
export const leftOut: { what: string; date: string }[] = [
  { what: 'Guinea-Bissau poll delay', date: '26 Nov' },
  { what: 'FIFA/AFP hacks', date: '26 Nov' },
  { what: 'COP31 end', date: '22 Nov' },
];

// the day in numbers
export const numbers: { value: string; label: string }[] = [
  { value: '155', label: 'drones at Ukraine' },
  { value: '+3.7%', label: 'Shanghai stocks' },
  { value: '$95.44', label: 'Brent oil close' },
  { value: '440k', label: 'US homes in the dark' },
];
