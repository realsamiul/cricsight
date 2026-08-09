// Final GCS silos: fixtures/ (balls, partnerships), venues/, officials/,
// continents/ seasons/ stages/, meta/ (id_registry, data_warnings, gaps).

export type Delivery = {
  id: number;
  fixture_id: number;
  ball: number; // over.ball float e.g. 4.5
  bowler_id: number;
  batsman_id: number;
  batsman_one_on_creeze_id: number; // W6
  score: { runs: number; four: boolean; six: boolean; bye: number; leg_bye: number; noball: number; wide: number; out: boolean; name?: string };
};

export type Partnership = {
  id: number;
  fixture_id: number;
  batsman_one_id: number;
  batsman_two_id: number;
  batsman_one: { name: string; runs: number; balls: number };
  batsman_two: { name: string; runs: number; balls: number };
  total: number;
  balls: number;
  wicket: number;
};

export type Venue = {
  id: number;
  name: string;
  city: string;
  country_id: number;
  capacity: number | null; // W13
  floodlight: boolean;
  image_path?: string;
  pitch?: string;
  ends?: string;
  opened?: number;
};

export type Official = {
  id: number;
  fullname: string;
  firstname: string;
  lastname: string;
  country_id: number;
};

export const countries: Record<number, { name: string; flag: string; continent_id: number }> = {
  1: { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", continent_id: 3 },
  2: { name: "India", flag: "🇮🇳", continent_id: 2 },
  3: { name: "Australia", flag: "🇦🇺", continent_id: 5 },
  4: { name: "South Africa", flag: "🇿🇦", continent_id: 1 },
  5: { name: "United States", flag: "🇺🇸", continent_id: 4 },
  6: { name: "Sri Lanka", flag: "🇱🇰", continent_id: 2 },
};

export const continents = [
  { id: 1, name: "Africa" },
  { id: 2, name: "Asia" },
  { id: 3, name: "Europe" },
  { id: 4, name: "North America" },
  { id: 5, name: "Oceania" },
];

export const seasons = [
  { id: 2026, name: "2026" },
  { id: 2025, name: "2025/2026" },
  { id: 2024, name: "2024/2025" },
];

export const stages = [
  { id: 11, name: "Group Stage" },
  { id: 12, name: "Super Eights" },
  { id: 13, name: "Semi-Final" },
  { id: 14, name: "Final" },
];

export const venues: Venue[] = [
  {
    id: 201,
    name: "Kennington Oval",
    city: "London",
    country_id: 1,
    capacity: 27500,
    floodlight: true,
    image_path: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1600&q=70",
    pitch: "Hard, true bounce; spin from day four",
    ends: "Pavilion End / Vauxhall End",
    opened: 1845,
  },
  {
    id: 202,
    name: "Adelaide Oval",
    city: "Adelaide",
    country_id: 3,
    capacity: 53500,
    floodlight: true,
    image_path: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=70",
    pitch: "Even carry, square boundaries reward drives",
    ends: "River End / Cathedral End",
    opened: 1871,
  },
  {
    id: 203,
    name: "Trent Bridge",
    city: "Nottingham",
    country_id: 1,
    capacity: 17500,
    floodlight: false,
    pitch: "Seam friendly under cloud cover",
    ends: "Radcliffe Road End / Pavilion End",
    opened: 1841,
  },
  {
    id: 204,
    name: "R. Premadasa Stadium",
    city: "Colombo",
    country_id: 6,
    capacity: null, // W13 → N/A
    floodlight: true,
    pitch: "Slow, low; heavy dew in the second innings",
    ends: "Khettarama End / Scoreboard End",
  },
  {
    id: 205,
    name: "Grand Prairie Stadium",
    city: "Dallas",
    country_id: 5,
    capacity: 7200,
    floodlight: true,
    pitch: "Drop-in surface, true bounce",
    ends: "North End / South End",
    opened: 2023,
  },
];

export const officials: Official[] = [
  { id: 31, fullname: "Richard Illingworth", firstname: "Richard", lastname: "Illingworth", country_id: 1 },
  { id: 32, fullname: "Kumar Dharmasena", firstname: "Kumar", lastname: "Dharmasena", country_id: 6 },
  { id: 33, fullname: "Nitin Menon", firstname: "Nitin", lastname: "Menon", country_id: 2 },
  { id: 34, fullname: "Marais Erasmus", firstname: "Marais", lastname: "Erasmus", country_id: 4 },
  { id: 35, fullname: "Rod Tucker", firstname: "Rod", lastname: "Tucker", country_id: 3 },
  { id: 36, fullname: "Andy Pycroft", firstname: "Andy", lastname: "Pycroft", country_id: 4 },
  // W8: TV umpire id 37 must resolve strictly from officials/, never players/.
  { id: 37, fullname: "Ahsan Raza", firstname: "Ahsan", lastname: "Raza", country_id: 2 },
  { id: 38, fullname: "Jeff Crowe", firstname: "Jeff", lastname: "Crowe", country_id: 3 },
];

export const fixtureOfficials: Record<
  number,
  { firstumpire_id: number; secondumpire_id: number; tvumpire_id: number; referee_id: number }
> = {
  9001: { firstumpire_id: 31, secondumpire_id: 33, tvumpire_id: 37, referee_id: 36 },
  9002: { firstumpire_id: 35, secondumpire_id: 34, tvumpire_id: 32, referee_id: 38 },
  9003: { firstumpire_id: 34, secondumpire_id: 31, tvumpire_id: 33, referee_id: 36 },
  9004: { firstumpire_id: 32, secondumpire_id: 33, tvumpire_id: 37, referee_id: 38 },
};

export const officialRoleLabels = {
  firstumpire_id: "1st Umpire",
  secondumpire_id: "2nd Umpire",
  tvumpire_id: "TV Umpire",
  referee_id: "Match Referee",
} as const;

export type OfficialRole = keyof typeof officialRoleLabels;

export const officialById = (id: number) => officials.find((o) => o.id === id);

export function rolesForOfficial(id: number) {
  const out: { role: OfficialRole; fixture_id: number }[] = [];
  for (const [fid, rec] of Object.entries(fixtureOfficials)) {
    (Object.keys(officialRoleLabels) as OfficialRole[]).forEach((role) => {
      if (rec[role] === id) out.push({ role, fixture_id: Number(fid) });
    });
  }
  return out;
}

/* ---------- fixtures/ balls + partnerships ---------- */

export const ballPlayers: Record<number, string> = {
  501: "Z Crawley",
  502: "B Duckett",
  503: "J Root",
  504: "H Brook",
  601: "J Bumrah",
  602: "M Siraj",
  603: "R Jadeja",
};

const d = (
  id: number,
  ball: number,
  bowler_id: number,
  batsman_id: number,
  on: number,
  score: Partial<Delivery["score"]> & { runs: number },
): Delivery => ({
  id,
  fixture_id: 9001,
  ball,
  bowler_id,
  batsman_id,
  batsman_one_on_creeze_id: on,
  score: { four: false, six: false, bye: 0, leg_bye: 0, noball: 0, wide: 0, out: false, ...score },
});

export const deliveries: Delivery[] = [
  d(1, 4.1, 601, 501, 501, { runs: 0 }),
  d(2, 4.2, 601, 501, 501, { runs: 4, four: true }),
  d(3, 4.3, 601, 501, 501, { runs: 1 }),
  d(4, 4.4, 601, 502, 502, { runs: 0 }),
  d(5, 4.5, 601, 502, 502, { runs: 1, wide: 1 }),
  d(6, 4.6, 601, 502, 502, { runs: 6, six: true }),
  d(7, 5.1, 602, 501, 501, { runs: 0 }),
  d(8, 5.2, 602, 501, 501, { runs: 2 }),
  d(9, 5.3, 602, 501, 501, { runs: 0, out: true, name: "c Pant b Siraj" }),
  d(10, 5.4, 602, 503, 503, { runs: 0 }),
  d(11, 5.5, 602, 503, 503, { runs: 1, noball: 1 }),
  d(12, 5.6, 602, 503, 503, { runs: 4, four: true }),
  d(13, 6.1, 603, 502, 502, { runs: 1, leg_bye: 1 }),
  d(14, 6.2, 603, 503, 503, { runs: 0 }),
  d(15, 6.3, 603, 503, 503, { runs: 3 }),
  d(16, 6.4, 603, 502, 502, { runs: 0 }),
  d(17, 6.5, 603, 502, 502, { runs: 6, six: true }),
  d(18, 6.6, 603, 502, 502, { runs: 0, out: true, name: "lbw b Jadeja" }),
];

export const partnerships: Partnership[] = [
  {
    id: 1,
    fixture_id: 9001,
    batsman_one_id: 501,
    batsman_two_id: 502,
    batsman_one: { name: "Z Crawley", runs: 41, balls: 38 },
    batsman_two: { name: "B Duckett", runs: 62, balls: 51 },
    total: 103,
    balls: 89,
    wicket: 1,
  },
  {
    id: 2,
    fixture_id: 9001,
    batsman_one_id: 502,
    batsman_two_id: 503,
    batsman_one: { name: "B Duckett", runs: 18, balls: 22 },
    batsman_two: { name: "J Root", runs: 34, balls: 40 },
    total: 52,
    balls: 62,
    wicket: 2,
  },
  {
    id: 3,
    fixture_id: 9001,
    batsman_one_id: 503,
    batsman_two_id: 504,
    batsman_one: { name: "J Root", runs: 27, balls: 31 },
    batsman_two: { name: "H Brook", runs: 9, balls: 14 },
    total: 36,
    balls: 45,
    wicket: 3,
  },
];

export const oversOf = (list: Delivery[]) => {
  const map = new Map<number, Delivery[]>();
  list.forEach((b) => {
    const over = Math.floor(b.ball);
    map.set(over, [...(map.get(over) ?? []), b]);
  });
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
};

/* ---------- meta/ id_registry.json ---------- */

export type RegistryEntry = {
  canonical_id: string;
  entity: "player" | "team" | "venue" | "official";
  name: string;
  subtitle: string;
  collided: boolean;
  to: string;
  params?: Record<string, string>;
};

export const idRegistry: RegistryEntry[] = [
  { canonical_id: "player-101", entity: "player", name: "Joe Root", subtitle: "England · Batsman", collided: false, to: "/players/$playerId", params: { playerId: "101" } },
  { canonical_id: "player-102", entity: "player", name: "Ben Stokes", subtitle: "England · Allrounder", collided: false, to: "/players/$playerId", params: { playerId: "102" } },
  { canonical_id: "player-103", entity: "player", name: "Jasprit Bumrah", subtitle: "India · Bowler", collided: false, to: "/players/$playerId", params: { playerId: "103" } },
  { canonical_id: "player-104", entity: "player", name: "Jos Buttler", subtitle: "England · Wicketkeeper", collided: false, to: "/players/$playerId", params: { playerId: "104" } },
  { canonical_id: "player-105", entity: "player", name: "Harry Brook", subtitle: "England · Batsman", collided: false, to: "/players/$playerId", params: { playerId: "105" } },
  { canonical_id: "player-106-2", entity: "player", name: "Shubman Gill", subtitle: "India · Batsman", collided: true, to: "/players/$playerId", params: { playerId: "106" } },
  { canonical_id: "team-1", entity: "team", name: "England", subtitle: "National team", collided: false, to: "/teams" },
  { canonical_id: "team-2", entity: "team", name: "India", subtitle: "National team", collided: false, to: "/teams" },
  { canonical_id: "team-3", entity: "team", name: "Australia", subtitle: "National team", collided: false, to: "/teams" },
  { canonical_id: "venue-201", entity: "venue", name: "Kennington Oval", subtitle: "London, England", collided: false, to: "/venues/$venueId", params: { venueId: "201" } },
  { canonical_id: "venue-202", entity: "venue", name: "Adelaide Oval", subtitle: "Adelaide, Australia", collided: false, to: "/venues/$venueId", params: { venueId: "202" } },
  { canonical_id: "venue-204-3", entity: "venue", name: "R. Premadasa Stadium", subtitle: "Colombo, Sri Lanka", collided: true, to: "/venues/$venueId", params: { venueId: "204" } },
  { canonical_id: "official-37", entity: "official", name: "Ahsan Raza", subtitle: "TV Umpire", collided: false, to: "/officials" },
];

export const collisionSuffix = (id: string) => id.match(/-(\d+)$/)?.[0] ?? "";

/* ---------- meta/ data_warnings.json + gaps.json ---------- */

export const dataWarnings: Record<string, string[]> = {
  "player-106": ["W2 · career[] empty in feed", "W1 · average recomputed from runs/innings"],
  "venue-204": ["W13 · capacity null → N/A"],
  "venue-203": ["W9 · image_path missing → placeholder"],
};

export const dataGaps: Record<string, string[]> = {
  "player-106": ["No Test/ODI/T20I rows for season 2026"],
  "fixture-9003": ["Officials pending confirmation"],
};

export const healthFor = (key: string) => ({
  warnings: dataWarnings[key] ?? [],
  gaps: dataGaps[key] ?? [],
});
