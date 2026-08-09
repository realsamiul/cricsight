import type {
  Fixture,
  Player,
  RankingRow,
  SeriesMeta,
  Squad,
  StandingRow,
  Team,
} from "./cricket-types";

export const teams: Team[] = [
  {
    id: 1,
    name: "England",
    code: "ENG",
    national_team: true,
    colors: { primary: "#1d3ba8", secondary: "#cf142b" },
    founded: 1877,
    home_venue: "Lord's, London",
  },
  {
    id: 2,
    name: "India",
    code: "IND",
    national_team: true,
    colors: { primary: "#0d3b8f", secondary: "#ff9933" },
    founded: 1932,
    home_venue: "Narendra Modi Stadium, Ahmedabad",
  },
  {
    id: 3,
    name: "Australia",
    code: "AUS",
    national_team: true,
    colors: { primary: "#115740", secondary: "#f5c518" },
    founded: 1877,
    home_venue: "MCG, Melbourne",
  },
  {
    id: 4,
    name: "South Africa",
    code: "SA",
    national_team: true,
    colors: { primary: "#007749", secondary: "#ffb612" },
    founded: 1889,
    home_venue: "Newlands, Cape Town",
  },
];

export const flagFor = (code: string) =>
  ({ ENG: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", IND: "🇮🇳", AUS: "🇦🇺", SA: "🇿🇦", NZ: "🇳🇿", PAK: "🇵🇰" })[code] ?? "🏳️";

export const players: Player[] = [
  {
    id: 101,
    fullname: "Joseph Edward Root",
    firstname: "Joe",
    lastname: "Root",
    dateofbirth: "1990-12-30",
    position: { name: "Batsman" },
    battingstyle: "RHB",
    bowlingstyle: "Right-arm offbreak",
    team: { id: 1, code: "ENG", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    career: [
      { type: "Test/5day", season_id: 2026, team_id: 1, matches: 152, innings: 279, runs_scored: 12972, highest_inning_score: 262, average: 50.8, strike_rate: 56.1, fifties: 64, hundreds: 34, wickets: 71, bowling_average: 47.2, econ_rate: 3.6, catches: 202 },
      { type: "ODI", season_id: 2026, team_id: 1, matches: 171, innings: 160, runs_scored: 6522, highest_inning_score: 133, average: 0, strike_rate: 86.9, fifties: 39, hundreds: 16, wickets: 26, bowling_average: 55.1, econ_rate: 5.6, catches: 84 },
      { type: "T20I", season_id: 2026, team_id: 1, matches: 32, innings: 30, runs_scored: 893, highest_inning_score: 90, average: 35.7, strike_rate: 126.3, fifties: 5, hundreds: 0, wickets: 6, bowling_average: 39.5, econ_rate: 7.9, catches: 15 },
      { type: "First-class", season_id: 2026, team_id: 1, matches: 231, innings: 402, runs_scored: 18140, highest_inning_score: 262, average: 49.1, strike_rate: 57.4, fifties: 92, hundreds: 47, wickets: 107, bowling_average: 45.9, econ_rate: 3.5, catches: 268 },
    ],
  },
  {
    id: 102,
    fullname: "Benjamin Andrew Stokes",
    firstname: "Ben",
    lastname: "Stokes",
    dateofbirth: "1991-06-04",
    position: { name: "Allrounder" },
    battingstyle: "LHB",
    bowlingstyle: "Right-arm fast-medium",
    team: { id: 1, code: "ENG", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    career: [
      { type: "Test/5day", season_id: 2026, team_id: 1, matches: 108, innings: 195, runs_scored: 6725, highest_inning_score: 258, average: 35.9, strike_rate: 58.3, fifties: 32, hundreds: 13, wickets: 203, bowling_average: 32.1, econ_rate: 3.5, catches: 116 },
      { type: "ODI", season_id: 2026, team_id: 1, matches: 114, innings: 101, runs_scored: 3463, highest_inning_score: 182, average: 39.3, strike_rate: 95.1, fifties: 21, hundreds: 3, wickets: 74, bowling_average: 42.4, econ_rate: 6.1, catches: 55 },
      { type: "T20I", season_id: 2026, team_id: 1, matches: 43, innings: 37, runs_scored: 585, highest_inning_score: 47, average: 21.6, strike_rate: 134.4, fifties: 0, hundreds: 0, wickets: 26, bowling_average: 33.8, econ_rate: 8.5, catches: 21 },
    ],
  },
  {
    id: 103,
    fullname: "Jasprit Jasbirsingh Bumrah",
    firstname: "Jasprit",
    lastname: "Bumrah",
    dateofbirth: "1993-12-06",
    position: { name: "Bowler" },
    battingstyle: "RHB",
    bowlingstyle: "Right-arm fast",
    team: { id: 2, code: "IND", name: "India", flag: "🇮🇳" },
    career: [
      { type: "Test/5day", season_id: 2026, team_id: 2, matches: 45, innings: 85, runs_scored: 402, highest_inning_score: 34, average: 7.1, strike_rate: 42.5, fifties: 0, hundreds: 0, wickets: 205, bowling_average: 19.4, econ_rate: 2.8, catches: 12 },
      { type: "ODI", season_id: 2026, team_id: 2, matches: 89, innings: 88, runs_scored: 63, highest_inning_score: 10, average: 5.2, strike_rate: 56.2, fifties: 0, hundreds: 0, wickets: 149, bowling_average: 23.6, econ_rate: 4.6, catches: 20 },
      { type: "T20I", season_id: 2026, team_id: 2, matches: 70, innings: 68, runs_scored: 12, highest_inning_score: 7, average: 3.0, strike_rate: 60.0, fifties: 0, hundreds: 0, wickets: 89, bowling_average: 17.7, econ_rate: 6.3, catches: 14 },
    ],
  },
  {
    id: 104,
    fullname: "Jos Charles Buttler",
    firstname: "Jos",
    lastname: "Buttler",
    dateofbirth: "1990-09-08",
    position: { name: "Wicketkeeper" },
    battingstyle: "RHB",
    team: { id: 1, code: "ENG", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    career: [
      { type: "ODI", season_id: 2026, team_id: 1, matches: 181, innings: 156, runs_scored: 5251, highest_inning_score: 162, average: 40.1, strike_rate: 118.2, fifties: 26, hundreds: 11, wickets: 0, bowling_average: 0, econ_rate: 0, catches: 231 },
      { type: "T20I", season_id: 2026, team_id: 1, matches: 132, innings: 124, runs_scored: 3625, highest_inning_score: 101, average: 35.2, strike_rate: 145.5, fifties: 24, hundreds: 1, wickets: 0, bowling_average: 0, econ_rate: 0, catches: 78 },
    ],
  },
  {
    id: 105,
    fullname: "Harry Charles Brook",
    firstname: "Harry",
    lastname: "Brook",
    dateofbirth: "1999-02-22",
    position: { name: "Batsman" },
    battingstyle: "RHB",
    bowlingstyle: "Right-arm medium",
    team: { id: 1, code: "ENG", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    career: [
      { type: "Test/5day", season_id: 2026, team_id: 1, matches: 31, innings: 53, runs_scored: 2662, highest_inning_score: 317, average: 56.6, strike_rate: 87.9, fifties: 10, hundreds: 9, wickets: 1, bowling_average: 61.0, econ_rate: 4.4, catches: 26 },
      { type: "T20I", season_id: 2026, team_id: 1, matches: 45, innings: 41, runs_scored: 918, highest_inning_score: 81, average: 27.8, strike_rate: 137.9, fifties: 4, hundreds: 0, wickets: 0, bowling_average: 0, econ_rate: 0, catches: 19 },
    ],
  },
  {
    id: 106,
    fullname: "Shubman Gill",
    firstname: "Shubman",
    lastname: "Gill",
    dateofbirth: "1999-09-08",
    position: { name: "Batsman" },
    battingstyle: "RHB",
    team: { id: 2, code: "IND", name: "India", flag: "🇮🇳" },
    career: [],
  },
];

export const squads: Squad[] = [
  { season_id: 2026, team_id: 1, player_ids: [101, 102, 104, 105] },
  { season_id: 2026, team_id: 2, player_ids: [103, 106] },
  { season_id: 2026, team_id: 3, player_ids: [] },
  { season_id: 2026, team_id: 4, player_ids: [] },
];

export const fixtures: Fixture[] = [
  {
    id: 9001,
    status: "LIVE",
    format: "TEST",
    starting_at: "2026-08-09T10:00:00Z",
    league: "Pataudi Trophy",
    stage: "5th Test",
    localteam: { code: "ENG", name: "England", score: "387 & 214/6" },
    visitorteam: { code: "IND", name: "India", score: "412" },
    note: "England lead by 189 runs",
    venue: { name: "Kennington Oval", city: "London" },
    weather_report: { temp: 21, icon: "cloud" },
  },
  {
    id: 9002,
    status: "COMPLETED",
    format: "T20I",
    starting_at: "2026-08-05T18:30:00Z",
    league: "T20I Series",
    stage: "3rd T20I",
    localteam: { code: "AUS", name: "Australia", score: "186/5" },
    visitorteam: { code: "SA", name: "South Africa", score: "182/8" },
    note: "Australia won by 4 runs",
    venue: { name: "Adelaide Oval", city: "Adelaide" },
    weather_report: { temp: 17, icon: "sun" },
  },
  {
    id: 9003,
    status: "UPCOMING",
    format: "ODI",
    starting_at: "2026-08-14T09:00:00Z",
    league: "Royal London Series",
    stage: "1st ODI",
    localteam: { code: "ENG", name: "England" },
    visitorteam: { code: "SA", name: "South Africa" },
    venue: { name: "Trent Bridge", city: "Nottingham" },
    weather_report: { temp: 19, icon: "rain" },
  },
  {
    id: 9004,
    status: "UPCOMING",
    format: "T20I",
    starting_at: "2026-08-18T14:00:00Z",
    league: "Asia Cup",
    stage: "Group A",
    localteam: { code: "IND", name: "India" },
    visitorteam: { code: "AUS", name: "Australia" },
    venue: { name: "R. Premadasa Stadium", city: "Colombo" },
    weather_report: { temp: 30, icon: "sun" },
  },
];

export const rankings: Record<"test" | "odi" | "t20i", RankingRow[]> = {
  test: [
    { position: 1, team_code: "AUS", team_name: "Australia", matches: 24, points: 3121, rating: 130 },
    { position: 2, team_code: "IND", team_name: "India", matches: 27, points: 3283, rating: 122 },
    { position: 3, team_code: "ENG", team_name: "England", matches: 33, points: 3646, rating: 111 },
    { position: 4, team_code: "SA", team_name: "South Africa", matches: 19, points: 1966, rating: 103 },
  ],
  odi: [
    { position: 1, team_code: "IND", team_name: "India", matches: 41, points: 4903, rating: 120 },
    { position: 2, team_code: "AUS", team_name: "Australia", matches: 34, points: 3893, rating: 115 },
    { position: 3, team_code: "SA", team_name: "South Africa", matches: 30, points: 3241, rating: 108 },
    { position: 4, team_code: "ENG", team_name: "England", matches: 36, points: 3608, rating: 100 },
  ],
  t20i: [
    { position: 1, team_code: "IND", team_name: "India", matches: 58, points: 15420, rating: 266 },
    { position: 2, team_code: "AUS", team_name: "Australia", matches: 47, points: 12128, rating: 258 },
    { position: 3, team_code: "ENG", team_name: "England", matches: 44, points: 11132, rating: 253 },
    { position: 4, team_code: "SA", team_name: "South Africa", matches: 39, points: 9633, rating: 247 },
  ],
};

export const seriesMeta: SeriesMeta = {
  league: "ICC World Test Championship",
  format: "TEST",
  season: "2025/2027",
  starts_at: "2025-06-11",
  ends_at: "2027-06-14",
  stage: "Final",
};

export const standings: StandingRow[] = [
  { team_id: 3, team_code: "AUS", team_name: "Australia", position: 1, matches: 12, won: 8, lost: 3, drawn: 1, tied: 0, no_result: 0, points: 98, net_run_rate: 1.24 },
  { team_id: 2, team_code: "IND", team_name: "India", position: 2, matches: 13, won: 8, lost: 4, drawn: 1, tied: 0, no_result: 0, points: 94, net_run_rate: 0.87 },
  { team_id: 1, team_code: "ENG", team_name: "England", position: 3, matches: 14, won: 7, lost: 6, drawn: 1, tied: 0, no_result: 0, points: 81, net_run_rate: 0.12 },
  { team_id: 4, team_code: "SA", team_name: "South Africa", position: 4, matches: 10, won: 5, lost: 4, drawn: 0, tied: 1, no_result: 0, points: 66, net_run_rate: -0.31 },
];

/* ---------- ETL rules ---------- */

// W1: recompute average when the feed reports 0 but runs exist.
export function resolvedAverage(row: { average: number; runs_scored: number; innings: number }) {
  if (row.average > 0) return row.average;
  if (row.runs_scored > 0 && row.innings > 0) return row.runs_scored / row.innings;
  return null;
}

// W2: an empty career[] must never be rendered as zeros.
export const hasCareer = (p: Player) => p.career.length > 0;

export const playerById = (id: number) => players.find((p) => p.id === id);
export const teamById = (id: number) => teams.find((t) => t.id === id);
export const squadFor = (season_id: number, team_id: number) =>
  squads.find((s) => s.season_id === season_id && s.team_id === team_id);

export const groupName = (position: string) =>
  position === "Bowler" ? "Bowlers" : position === "Allrounder" ? "All-rounders" : "Batters";

export function formatStart(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const ageFrom = (dob: string) => {
  const d = new Date(dob);
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / 31557600000);
};
