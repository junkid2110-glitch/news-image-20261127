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
export const summary = 'Iran claims Hormuz mine strike · Russian drones cut Ukraine’s power · Wall St caps 5.6% week';

// every story was dated to 27 Nov 2026 against a dated report (research of 28 Nov); 26 Nov events are in leftOut
const T1 = 1 as const, T2 = 2 as const;
export const stories: Story[] = [
  // ---- cards ----
  { id: 'hormuz', region: 'Strait of Hormuz', area: 'Middle East', field: 'conflict', fieldLabel: 'Shipping',
    headline: 'Iran’s IRGC says a tanker hit mines in Hormuz', detail: 'IRGC: it burned off the safe lanes; unconfirmed',
    sources: ['IRIB', 'Xinhua', 'JPost'], status: 'CLAIM', utc: '13:00', pin: [56.4, 26.4], scene: 'tanker', tier: T1 },
  { id: 'ukraine', region: 'Ukraine', area: 'Europe', field: 'conflict', fieldLabel: 'War',
    headline: 'Russia hits Ukraine’s grid with 155 drones', detail: 'Power cut in 6 regions; 4 killed, 23 hurt on Friday',
    sources: ['Kyiv Post', 'Kyiv Independent'], status: 'REPORTED', utc: '03:00', pin: [31.5, 49.0], scene: 'grid', tier: T1 },
  { id: 'wallst', region: 'New York', area: 'Americas', field: 'economy', fieldLabel: 'Markets',
    headline: 'Wall Street caps a 5.6% weekly rally', detail: 'S&P 500 +1.6% to 7,297 in a half-day session',
    sources: ['Yahoo Finance', 'AP'], status: 'REPORTED', utc: '18:00', pin: [-74.0, 40.7], scene: 'wallSt', tier: T1 },
  { id: 'china', region: 'China', area: 'Asia-Pacific', field: 'economy', fieldLabel: 'Markets',
    headline: 'Beijing pledge lifts Shanghai to best day since 2024', detail: 'Index +3.73% to 3,606; gold rebounds about 2%',
    sources: ['Bloomberg', 'Seoul Economic Daily'], status: 'REPORTED', utc: '04:00', pin: [121.47, 31.23], scene: 'stocksUp', tier: T1 },
  { id: 'nz', region: 'New Zealand', area: 'Asia-Pacific', field: 'politics', fieldLabel: 'Election',
    headline: 'Final count leaves Luxon’s coalition a seat short', detail: '65 of 130 seats, 66 needed; talks may take weeks',
    sources: ['ABC', '1News'], status: 'REPORTED', utc: '01:15', pin: [174.78, -41.29], scene: 'hemicycle', tier: T1 },
  { id: 'serbia', region: 'Serbia', area: 'Europe', field: 'politics', fieldLabel: 'Politics',
    headline: 'Serbian students pick a professor for president', detail: 'Radomir Saičić, 65, to run in the 27 Dec early vote',
    sources: ['Al Jazeera', 'AP'], status: 'REPORTED', utc: '11:30', pin: [20.46, 44.82], scene: 'podium', tier: T1 },
  { id: 'gaza', region: 'Gaza', area: 'Middle East', field: 'conflict', fieldLabel: 'War',
    headline: 'Israeli strike kills 2 guards at an MSF clinic', detail: 'MSF: 17 staff killed in the war; IDF calls them Hamas',
    sources: ['MSF', 'Al Jazeera', 'RTE'], status: 'REPORTED', pin: [34.44, 31.52], scene: 'clinic', tier: T1 },
  { id: 'usaf', region: 'United States', area: 'Americas', field: 'tech', fieldLabel: 'Cyber',
    headline: 'Hackers breached the US Air Force’s cloud platform', detail: 'It runs pay systems and air-defence radar feeds',
    sources: ['Reuters', 'NBC'], status: 'REPORTED', utc: '13:20', pin: [-77.06, 38.87], scene: 'brokenLock', tier: T1 },
  { id: 'kenya', region: 'Kenya', area: 'Africa', field: 'society', fieldLabel: 'Justice',
    headline: 'Kenyan cult leader guilty over 123 starvation deaths', detail: 'Paul Mackenzie and 29 others convicted of manslaughter',
    sources: ['Citizen Digital', 'Al Jazeera'], status: 'REPORTED', utc: '05:20', pin: [39.67, -4.04], scene: 'gavel', tier: T1 },

  // ---- list ----
  { id: 'yemen', region: 'Yemen', area: 'Middle East', field: 'conflict', fieldLabel: 'War', headline: 'Houthis say strike killed 11',
    detail: '', sources: ['Xinhua'], status: 'CLAIM', utc: '07:45', pin: [43.89, 13.21], tier: T2 },
  { id: 'germany', region: 'Germany', area: 'Europe', field: 'politics', fieldLabel: 'Budget', headline: '2027 budget passes, 316-260',
    detail: '', sources: ['Bundestag'], status: 'REPORTED', utc: '16:20', pin: [13.38, 52.52], tier: T2 },
  { id: 'spain', region: 'Spain', area: 'Europe', field: 'politics', fieldLabel: 'Election', headline: 'Campaign ends before Sunday vote',
    detail: '', sources: ['France 24'], status: 'REPORTED', pin: [-3.7, 40.42], tier: T2 },
  { id: 'estonia', region: 'Estonia', area: 'Europe', field: 'conflict', fieldLabel: 'Security', headline: 'NATO jets up in drone alert',
    detail: '', sources: ['ERR', 'AP'], status: 'REPORTED', utc: '04:41', pin: [26.8, 58.6], tier: T2 },
  { id: 'canary', region: 'Canaries', area: 'Europe', field: 'society', fieldLabel: 'Migration', headline: '14 dead on migrant boat',
    detail: '', sources: ['Xinhua'], status: 'REPORTED', pin: [-18.0, 27.1], tier: T2 },
  { id: 'brent', region: 'Oil', area: 'Global', field: 'economy', fieldLabel: 'Markets', headline: 'Brent $95.44, first weekly gain of Nov',
    detail: '', sources: ['Reuters'], status: 'REPORTED', utc: '19:30', tier: T2 },
  { id: 'blackfriday', region: 'US', area: 'Americas', field: 'economy', fieldLabel: 'Retail', headline: 'Black Friday web sales top $9.7bn',
    detail: '', sources: ['Adobe', 'Reuters'], status: 'REPORTED', utc: '23:30', pin: [-95.0, 37.0], tier: T2 },
  { id: 'mexico', region: 'Mexico', area: 'Americas', field: 'politics', fieldLabel: 'Diplomacy', headline: 'Protest to US over DEA tip line',
    detail: '', sources: ['Yucatan Times'], status: 'REPORTED', utc: '14:00', pin: [-99.13, 19.43], tier: T2 },
  { id: 'puertorico', region: 'Puerto Rico', area: 'Americas', field: 'society', fieldLabel: 'Protest', headline: 'Thousands protest costs',
    detail: '', sources: ['AP'], status: 'REPORTED', pin: [-66.11, 18.47], tier: T2 },
  { id: 'ecuador', region: 'Ecuador', area: 'Americas', field: 'disaster', fieldLabel: 'Floods', headline: 'El Niño toll rises to 34',
    detail: '', sources: ['AFP'], status: 'ONGOING', utc: '19:30', pin: [-80.72, -0.95], tier: T2 },
  { id: 'nhi', region: 'S. Africa', area: 'Africa', field: 'society', fieldLabel: 'Health', headline: 'Court rejects NHI process cases',
    detail: '', sources: ['EWN'], status: 'REPORTED', utc: '08:00', pin: [28.04, -26.19], tier: T2 },
  { id: 'sudan', region: 'Sudan', area: 'Africa', field: 'conflict', fieldLabel: 'War', headline: 'RSF raids kill 14, NGO says',
    detail: '', sources: ['MEMO'], status: 'CLAIM', pin: [26.4, 11.2], tier: T2 },
  { id: 'uganda', region: 'Uganda', area: 'Africa', field: 'conflict', fieldLabel: 'Security', headline: 'To pull troops from DRC town',
    detail: '', sources: ['AFP', 'Xinhua'], status: 'REPORTED', utc: '16:00', pin: [29.24, -0.16], tier: T2 },
  { id: 'madurai', region: 'India', area: 'South Asia', field: 'society', fieldLabel: 'Courts', headline: 'Top court orders temple lamp lit',
    detail: '', sources: ['The News Minute'], status: 'REPORTED', utc: '06:00', pin: [78.07, 9.88], tier: T2 },
  { id: 'pakistan', region: 'Pakistan', area: 'South Asia', field: 'conflict', fieldLabel: 'Security', headline: 'Convoy attack kills 2 soldiers',
    detail: '', sources: ['IANS'], status: 'REPORTED', pin: [63.0, 26.0], tier: T2 },
  { id: 'hk', region: 'Hong Kong', area: 'Asia-Pacific', field: 'disaster', fieldLabel: 'Accident', headline: 'Ferry hits dock, 22 hurt',
    detail: '', sources: ['HKFP'], status: 'REPORTED', utc: '01:25', pin: [114.1, 22.35], tier: T2 },
  { id: 'aflw', region: 'AFLW', area: 'Asia-Pacific', field: 'society', fieldLabel: 'Sport', headline: 'North Melbourne three-peat',
    detail: '', sources: ['ABC'], status: 'REPORTED', utc: '10:45', pin: [144.96, -37.78], tier: T2 },
  { id: 'rocketlab', region: 'Rocket Lab', area: 'Asia-Pacific', field: 'tech', fieldLabel: 'Space', headline: 'Record 22nd launch of 2026',
    detail: '', sources: ['Space.com'], status: 'REPORTED', pin: [177.86, -39.26], tier: T2 },
];

// big stories left out because they happened on an earlier day
export const leftOut: { what: string; date: string }[] = [
  { what: 'Kuwait drone strike', date: 'Thu 26 Nov' },
  { what: 'EU budget summit', date: 'Thu 26 Nov' },
  { what: 'US storm outages', date: 'Thu 26 Nov' },
  { what: 'Guinea-Bissau vote delay', date: 'Thu 26 Nov' },
  { what: 'FIFA, AFP hacks', date: 'Thu 26 Nov' },
  { what: 'COP31 ends, no deal', date: 'Sun 22 Nov' },
];

// the day in numbers
export const numbers: { value: string; label: string }[] = [
  { value: '155', label: 'drones at Ukraine' },
  { value: '+3.73%', label: 'Shanghai stocks' },
  { value: '+5.6%', label: 'S&P 500 week' },
  { value: '$95.44', label: 'Brent oil close' },
];
