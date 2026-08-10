import type {
  Fixture,
  Player,
  RankingTeamRow,
  SeriesMeta,
  StandingRow,
  Team,
} from "./cricket-types";

// ─── flagFor: all 12 ICC Full Members ─────────────────────────────────────────
export const flagFor = (code: string): string =>
  ({
    BAN: "🇧🇩",
    IND: "🇮🇳",
    PAK: "🇵🇰",
    AUS: "🇦🇺",
    ENG: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    NZ: "🇳🇿",
    SA: "🇿🇦",
    SL: "🇱🇰",
    WI: "🇯🇲",
    ZIM: "🇿🇼",
    AFG: "🇦🇫",
    IRE: "🇮🇪",
    ICC: "🏏",
  })[code] ?? "🏳️";

// ─── All 12 Full Member teams ─────────────────────────────────────────────────
export const teams: Team[] = [
  { id: 18, code: "BAN", name: "Bangladesh", national_team: true, image_path: null },
  { id: 2, code: "IND", name: "India", national_team: true, image_path: null },
  { id: 8, code: "PAK", name: "Pakistan", national_team: true, image_path: null },
  { id: 1, code: "ENG", name: "England", national_team: true, image_path: null },
  { id: 3, code: "AUS", name: "Australia", national_team: true, image_path: null },
  { id: 5, code: "NZ", name: "New Zealand", national_team: true, image_path: null },
  { id: 4, code: "SA", name: "South Africa", national_team: true, image_path: null },
  { id: 6, code: "SL", name: "Sri Lanka", national_team: true, image_path: null },
  { id: 7, code: "WI", name: "West Indies", national_team: true, image_path: null },
  { id: 9, code: "ZIM", name: "Zimbabwe", national_team: true, image_path: null },
  { id: 10, code: "AFG", name: "Afghanistan", national_team: true, image_path: null },
  { id: 11, code: "IRE", name: "Ireland", national_team: true, image_path: null },
];

// ─── BAN-first players — id = Sportmonks sm_id ───────────────────────────────
// career uses nested batting{} / bowling{} — NOT flat fields on the player object
export const players: Player[] = [
  {
    _canonical_id: "player:tamim-iqbal",
    _source: "sportmonks",
    _source_id: 256,
    id: 256,
    fullname: "Tamim Iqbal Khan",
    firstname: "Tamim",
    lastname: "Iqbal",
    dateofbirth: "1989-03-20",
    gender: "Male",
    battingstyle: "Left-hand bat",
    bowlingstyle: null,
    position: { name: "Batsman" },
    image_path: null,
    country_id: 18,
    updated_at: "2026-08-01T00:00:00Z",
    career: [
      {
        type: "Test/5day",
        season_id: 1806,
        team_id: 18,
        matches: 70,
        batting: { runs_scored: 5134, innings: 126, not_out: 2, average: 41.4, strike_rate: 53.1, highest_innings: 206, hundred: 10, fifty: 31, four_x: 664, six_x: 28 },
        bowling: { overs: 2, runs: 18, wickets: 0, average: 0, econ: 9.0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
      {
        type: "ODI",
        season_id: 1806,
        team_id: 18,
        matches: 243,
        batting: { runs_scored: 8357, innings: 240, not_out: 13, average: 36.8, strike_rate: 81.1, highest_innings: 158, hundred: 14, fifty: 56, four_x: 939, six_x: 104 },
        bowling: { overs: 0, runs: 0, wickets: 0, average: 0, econ: 0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
      {
        type: "T20I",
        season_id: 1806,
        team_id: 18,
        matches: 78,
        batting: { runs_scored: 1758, innings: 77, not_out: 7, average: 25.1, strike_rate: 116.4, highest_innings: 103, hundred: 1, fifty: 7, four_x: 171, six_x: 57 },
        bowling: { overs: 0, runs: 0, wickets: 0, average: 0, econ: 0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
    ],
  },
  {
    _canonical_id: "player:shakib-al-hasan",
    _source: "sportmonks",
    _source_id: 258,
    id: 258,
    fullname: "Shakib Al Hasan",
    firstname: "Shakib",
    lastname: "Al Hasan",
    dateofbirth: "1987-03-24",
    gender: "Male",
    battingstyle: "Left-hand bat",
    bowlingstyle: "Slow left-arm orthodox",
    position: { name: "Allrounder" },
    image_path: null,
    country_id: 18,
    updated_at: "2026-08-01T00:00:00Z",
    career: [
      {
        type: "Test/5day",
        season_id: 1806,
        team_id: 18,
        matches: 71,
        batting: { runs_scored: 4734, innings: 116, not_out: 8, average: 43.8, strike_rate: 60.2, highest_innings: 217, hundred: 5, fifty: 33, four_x: 580, six_x: 44 },
        bowling: { overs: 2590, runs: 7085, wickets: 246, average: 28.8, econ: 2.7, strike_rate: 63.2, best_wickets: 7, best_runs: 36, fourwickets: 15, fivewickets: 8, ten_wickets: 1, fow_balls: 0 },
      },
      {
        type: "ODI",
        season_id: 1806,
        team_id: 18,
        matches: 248,
        batting: { runs_scored: 7476, innings: 228, not_out: 26, average: 37.0, strike_rate: 82.0, highest_innings: 134, hundred: 9, fifty: 55, four_x: 729, six_x: 148 },
        bowling: { overs: 2124, runs: 9088, wickets: 315, average: 28.8, econ: 4.3, strike_rate: 40.5, best_wickets: 5, best_runs: 29, fourwickets: 14, fivewickets: 1, ten_wickets: 0, fow_balls: 0 },
      },
      {
        type: "T20I",
        season_id: 1806,
        team_id: 18,
        matches: 129,
        batting: { runs_scored: 2386, innings: 113, not_out: 20, average: 25.6, strike_rate: 123.5, highest_innings: 84, hundred: 0, fifty: 14, four_x: 196, six_x: 71 },
        bowling: { overs: 462, runs: 3366, wickets: 142, average: 23.7, econ: 7.3, strike_rate: 19.5, best_wickets: 5, best_runs: 20, fourwickets: 6, fivewickets: 1, ten_wickets: 0, fow_balls: 0 },
      },
    ],
  },
  {
    _canonical_id: "player:mushfiqur-rahim",
    _source: "sportmonks",
    _source_id: 259,
    id: 259,
    fullname: "Mushfiqur Rahim",
    firstname: "Mushfiqur",
    lastname: "Rahim",
    dateofbirth: "1987-06-09",
    gender: "Male",
    battingstyle: "Right-hand bat",
    bowlingstyle: null,
    position: { name: "Wicketkeeper" },
    image_path: null,
    country_id: 18,
    updated_at: "2026-08-01T00:00:00Z",
    career: [
      {
        type: "Test/5day",
        season_id: 1806,
        team_id: 18,
        matches: 90,
        batting: { runs_scored: 5693, innings: 159, not_out: 12, average: 38.7, strike_rate: 50.1, highest_innings: 219, hundred: 9, fifty: 33, four_x: 616, six_x: 24 },
        bowling: { overs: 0, runs: 0, wickets: 0, average: 0, econ: 0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
      {
        type: "ODI",
        season_id: 1806,
        team_id: 18,
        matches: 250,
        batting: { runs_scored: 7512, innings: 226, not_out: 36, average: 39.5, strike_rate: 79.0, highest_innings: 144, hundred: 9, fifty: 46, four_x: 708, six_x: 118 },
        bowling: { overs: 0, runs: 0, wickets: 0, average: 0, econ: 0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
    ],
  },
  {
    _canonical_id: "player:liton-das",
    _source: "sportmonks",
    _source_id: 1234,
    id: 1234,
    fullname: "Liton Kumar Das",
    firstname: "Liton",
    lastname: "Das",
    dateofbirth: "1994-10-13",
    gender: "Male",
    battingstyle: "Right-hand bat",
    bowlingstyle: null,
    position: { name: "Batsman" },
    image_path: null,
    country_id: 18,
    updated_at: "2026-08-01T00:00:00Z",
    career: [
      {
        type: "ODI",
        season_id: 1806,
        team_id: 18,
        matches: 73,
        batting: { runs_scored: 1891, innings: 65, not_out: 5, average: 31.5, strike_rate: 83.6, highest_innings: 121, hundred: 3, fifty: 9, four_x: 186, six_x: 41 },
        bowling: { overs: 0, runs: 0, wickets: 0, average: 0, econ: 0, strike_rate: 0, best_wickets: 0, best_runs: 0, fourwickets: 0, fivewickets: 0, ten_wickets: 0, fow_balls: 0 },
      },
    ],
  },
];

// ─── BAN-first fixtures with full schema ──────────────────────────────────────
export const fixtures: Fixture[] = [
  {
    _canonical_id: "fixture:2026-07-21-ban-v-ind-1",
    _source: "sportmonks",
    _source_id: 9001,
    id: 9001,
    starting_at: "2026-07-21T10:00:00Z",
    status: "COMPLETED",
    type: "ODI",
    note: "Bangladesh won by 34 runs",
    winner_team_id: 18,
    elected: "bat",
    toss_won_team_id: 18,
    total_overs_played: 50,
    venue_id: 131,
    firstumpire_id: 34,
    secondumpire_id: 33,
    tvumpire_id: 37,
    referee_id: 31,
    man_of_match_id: 256,
    man_of_series_id: null,
    runs: [
      { team_id: 18, score: 287, wickets: 6, overs: "50.0" },
      { team_id: 2, score: 253, wickets: 10, overs: "47.2" },
    ],
    scoreboards: [
      { id: 1, fixture_id: 9001, scoreboard: "S1", team_id: 18, score: 287, wickets: 6, overs: "50.0", extras: { wide: 8, bye: 2, leg_bye: 4, noball: 1, total: 15 } },
      { id: 2, fixture_id: 9001, scoreboard: "S2", team_id: 2, score: 253, wickets: 10, overs: "47.2", extras: { wide: 5, bye: 0, leg_bye: 3, noball: 2, total: 10 } },
    ],
    batting: [
      { player_id: 256, score: 80, ball: 90, four_x: 8, six_x: 2, rate: 88.8, scoreboard: "S1", bowling_player_id: 601, catch_stump_player_id: null, runout_by_id: null, fow_score: 152, fow_balls: 27.3, sort: 1, team_id: 18 },
      { player_id: 1234, score: 67, ball: 72, four_x: 6, six_x: 3, rate: 93.0, scoreboard: "S1", bowling_player_id: 602, catch_stump_player_id: null, runout_by_id: null, fow_score: 199, fow_balls: 38.1, sort: 2, team_id: 18 },
      { player_id: 258, score: 52, ball: 44, four_x: 4, six_x: 3, rate: 118.1, scoreboard: "S1", bowling_player_id: null, catch_stump_player_id: null, runout_by_id: null, fow_score: null, fow_balls: null, sort: 3, team_id: 18 },
    ],
    bowling: [
      { player_id: 601, overs: 10, medians: 0, runs: 52, wickets: 2, rate: 5.2, wide: 3, noball: 0 },
      { player_id: 602, overs: 10, medians: 1, runs: 61, wickets: 2, rate: 6.1, wide: 2, noball: 1 },
      { player_id: 603, overs: 10, medians: 2, runs: 44, wickets: 1, rate: 4.4, wide: 0, noball: 0 },
    ],
    balls: [],
    lineup: [
      { player_id: 256, team_id: 18 },
      { player_id: 1234, team_id: 18 },
      { player_id: 258, team_id: 18 },
      { player_id: 259, team_id: 18 },
    ],
    venue: { id: 131, name: "Shere Bangla National Stadium", city: "Dhaka" },
    localteam: { id: 18, code: "BAN", name: "Bangladesh", image_path: null, score: "287/6 (50 Ov)" },
    visitorteam: { id: 2, code: "IND", name: "India", image_path: null, score: "253 (47.2 Ov)" },
    manofmatch: { id: 256, fullname: "Tamim Iqbal Khan", _canonical_id: "player:tamim-iqbal", _source: "sportmonks", _source_id: 256 },
    tosswon: { id: 18, code: "BAN", name: "Bangladesh", image_path: null },
    firstumpire: { id: 34, fullname: "Gazi Sohel", _canonical_id: "official:gazi-sohel", _source: "sportmonks", _source_id: 34 },
    secondumpire: { id: 33, fullname: "Nitin Menon", _canonical_id: "official:nitin-menon", _source: "sportmonks", _source_id: 33 },
    tvumpire: { id: 37, fullname: "Sharfuddoula", _canonical_id: "official:sharfuddoula", _source: "sportmonks", _source_id: 37 },
    weather_report: { temp: 31, icon: "sun" },
    draw_noresult: null,
  },
  {
    _canonical_id: "fixture:2026-08-01-ban-v-pak-1",
    _source: "sportmonks",
    _source_id: 9002,
    id: 9002,
    starting_at: "2026-08-01T10:00:00Z",
    status: "COMPLETED",
    type: "Test/5day",
    note: "Pakistan won by an innings and 47 runs",
    winner_team_id: 8,
    elected: "bat",
    toss_won_team_id: 8,
    total_overs_played: null,
    venue_id: 132,
    firstumpire_id: 31,
    secondumpire_id: 32,
    tvumpire_id: 33,
    referee_id: 34,
    man_of_match_id: null,
    man_of_series_id: null,
    runs: [
      { team_id: 8, score: 448, wickets: 7, overs: "d" },
      { team_id: 18, score: 191, wickets: 10, overs: "d" },
      { team_id: 18, score: 210, wickets: 10, overs: "d" },
    ],
    scoreboards: [],
    batting: [],
    bowling: [],
    balls: [],
    lineup: [],
    venue: { id: 132, name: "Zahur Ahmed Chowdhury Stadium", city: "Chittagong" },
    localteam: { id: 18, code: "BAN", name: "Bangladesh", image_path: null, score: "191 & 210" },
    visitorteam: { id: 8, code: "PAK", name: "Pakistan", image_path: null, score: "448/7d" },
    manofmatch: null,
    tosswon: { id: 8, code: "PAK", name: "Pakistan", image_path: null },
    firstumpire: null,
    secondumpire: null,
    tvumpire: null,
    weather_report: { temp: 29, icon: "cloud" },
    draw_noresult: null,
  },
  {
    _canonical_id: "fixture:2026-08-15-ban-v-sl-1",
    _source: "sportmonks",
    _source_id: 9003,
    id: 9003,
    starting_at: "2026-08-15T10:00:00Z",
    status: "UPCOMING",
    type: "T20I",
    note: null,
    winner_team_id: null,
    elected: null,
    toss_won_team_id: null,
    total_overs_played: null,
    venue_id: 131,
    firstumpire_id: null,
    secondumpire_id: null,
    tvumpire_id: null,
    referee_id: null,
    man_of_match_id: null,
    man_of_series_id: null,
    runs: [],
    scoreboards: [],
    batting: [],
    bowling: [],
    balls: [],
    lineup: [],
    venue: { id: 131, name: "Shere Bangla National Stadium", city: "Dhaka" },
    localteam: { id: 18, code: "BAN", name: "Bangladesh", image_path: null },
    visitorteam: { id: 6, code: "SL", name: "Sri Lanka", image_path: null },
    manofmatch: null,
    tosswon: null,
    firstumpire: null,
    secondumpire: null,
    tvumpire: null,
    weather_report: { temp: 30, icon: "rain" },
    draw_noresult: null,
  },
];

// ─── Rankings — real GCS envelope shape ──────────────────────────────────────
export const rankings: Record<"test" | "odi" | "t20i", { data: Array<{ team: RankingTeamRow[] }> }> = {
  test: {
    data: [
      {
        team: [
          { position: 1, id: 3, code: "AUS", matches: 24, points: 3121, rating: 130 },
          { position: 2, id: 2, code: "IND", matches: 27, points: 3283, rating: 122 },
          { position: 3, id: 1, code: "ENG", matches: 33, points: 3646, rating: 111 },
          { position: 4, id: 4, code: "SA", matches: 19, points: 1966, rating: 103 },
          { position: 5, id: 18, code: "BAN", matches: 16, points: 1402, rating: 88 },
          { position: 6, id: 8, code: "PAK", matches: 20, points: 1680, rating: 84 },
        ],
      },
    ],
  },
  odi: {
    data: [
      {
        team: [
          { position: 1, id: 2, code: "IND", matches: 41, points: 4903, rating: 120 },
          { position: 2, id: 3, code: "AUS", matches: 34, points: 3893, rating: 115 },
          { position: 3, id: 4, code: "SA", matches: 30, points: 3241, rating: 108 },
          { position: 4, id: 1, code: "ENG", matches: 36, points: 3608, rating: 100 },
          { position: 5, id: 18, code: "BAN", matches: 28, points: 2412, rating: 86 },
          { position: 6, id: 8, code: "PAK", matches: 25, points: 2050, rating: 82 },
        ],
      },
    ],
  },
  t20i: {
    data: [
      {
        team: [
          { position: 1, id: 2, code: "IND", matches: 58, points: 15420, rating: 266 },
          { position: 2, id: 3, code: "AUS", matches: 47, points: 12128, rating: 258 },
          { position: 3, id: 1, code: "ENG", matches: 44, points: 11132, rating: 253 },
          { position: 4, id: 4, code: "SA", matches: 39, points: 9633, rating: 247 },
          { position: 5, id: 18, code: "BAN", matches: 42, points: 8922, rating: 212 },
          { position: 6, id: 8, code: "PAK", matches: 38, points: 8204, rating: 216 },
        ],
      },
    ],
  },
};

// ─── ETL helpers ──────────────────────────────────────────────────────────────
// W1: recompute batting average when source reports 0 but runs_scored > 0
export function resolvedBattingAverage(b: {
  average: number;
  runs_scored: number;
  innings: number;
  not_out: number;
}) {
  if (b.average > 0) return b.average;
  const denom = b.innings - b.not_out;
  return b.runs_scored > 0 && denom > 0 ? +(b.runs_scored / denom).toFixed(2) : null;
}

// W2: empty career[] = no recorded career — never render as zeroes
export const hasCareer = (p: Player) => p.career.length > 0;

// W5: fow_balls must be rounded to 1dp before display
export const fowBalls = (raw: number | null) => (raw !== null ? +raw.toFixed(1) : null);

// W12: no player rankings in source — team rankings only
export const PLAYER_RANKINGS_AVAILABLE = false;

export const playerById = (id: number) => players.find((p) => p.id === id);
export const teamByCode = (code: string) => teams.find((t) => t.code === code);
export const teamById = (id: number) => teams.find((t) => t.id === id);
export const fixtureById = (id: number) => fixtures.find((f) => f.id === id);

export function formatStart(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
export const ageFrom = (dob: string) =>
  Math.floor((Date.now() - new Date(dob).getTime()) / 31557600000);

// ─── Presentation helpers (derived from the contract above, not source data) ──

// W7: nationality resolves through the team, never country_id
export const teamForPlayer = (p: Player) =>
  teams.find((t) => t.id === (p.career[0]?.team_id ?? p.country_id));

export const battingHand = (style: string | null): "RHB" | "LHB" =>
  style?.toLowerCase().includes("left") ? "LHB" : "RHB";

export const groupName = (position: string) =>
  position === "Bowler" ? "Bowlers" : position === "Allrounder" ? "All-rounders" : "Batters";

export const teamBranding: Record<
  string,
  { primary: string; secondary: string; founded: number; home_venue: string }
> = {
  BAN: { primary: "#006a4e", secondary: "#f42a41", founded: 1972, home_venue: "Shere Bangla National Stadium, Dhaka" },
  IND: { primary: "#0d3b8f", secondary: "#ff9933", founded: 1932, home_venue: "Narendra Modi Stadium, Ahmedabad" },
  PAK: { primary: "#01411c", secondary: "#c8ff00", founded: 1952, home_venue: "Gaddafi Stadium, Lahore" },
  ENG: { primary: "#1d3ba8", secondary: "#cf142b", founded: 1877, home_venue: "Lord's, London" },
  AUS: { primary: "#115740", secondary: "#f5c518", founded: 1877, home_venue: "MCG, Melbourne" },
  NZ: { primary: "#12100f", secondary: "#b6b6b6", founded: 1930, home_venue: "Eden Park, Auckland" },
  SA: { primary: "#007749", secondary: "#ffb612", founded: 1889, home_venue: "Newlands, Cape Town" },
  SL: { primary: "#00534c", secondary: "#f4c430", founded: 1982, home_venue: "R. Premadasa Stadium, Colombo" },
  WI: { primary: "#7b0041", secondary: "#f8c300", founded: 1928, home_venue: "Kensington Oval, Bridgetown" },
  ZIM: { primary: "#c8102e", secondary: "#00a94f", founded: 1992, home_venue: "Harare Sports Club" },
  AFG: { primary: "#0d47a1", secondary: "#d32f2f", founded: 2017, home_venue: "Kabul International Ground" },
  IRE: { primary: "#0b7a3b", secondary: "#0f2d52", founded: 2017, home_venue: "Malahide, Dublin" },
};

export const brandingFor = (code: string) =>
  teamBranding[code] ?? { primary: "#2a2a2a", secondary: "#555555", founded: 0, home_venue: "—" };

// Season squads (season_id 1806 mirrors the career rows above)
export const squads: { season_id: number; team_id: number; player_ids: number[] }[] = [
  { season_id: 1806, team_id: 18, player_ids: [256, 258, 259, 1234] },
  { season_id: 1806, team_id: 2, player_ids: [] }, // W10: squad not published
];

export const squadFor = (season_id: number, team_id: number) =>
  squads.find((s) => s.season_id === season_id && s.team_id === team_id);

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
  { team_id: 18, team_code: "BAN", team_name: "Bangladesh", position: 4, matches: 11, won: 5, lost: 5, drawn: 1, tied: 0, no_result: 0, points: 68, net_run_rate: -0.14 },
  { team_id: 4, team_code: "SA", team_name: "South Africa", position: 5, matches: 10, won: 5, lost: 4, drawn: 0, tied: 1, no_result: 0, points: 66, net_run_rate: -0.31 },
];
