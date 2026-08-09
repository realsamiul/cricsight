// Types mirror the canonical GCS bucket schema (id_registry.json resolved).

export type PositionName = "Batsman" | "Bowler" | "Allrounder" | "Wicketkeeper";

export type CareerRow = {
  type: "Test/5day" | "ODI" | "T20I" | "List A" | "First-class" | "T10";
  season_id: number;
  team_id: number;
  matches: number;
  innings: number;
  runs_scored: number;
  highest_inning_score: number;
  average: number;
  strike_rate: number;
  fifties: number;
  hundreds: number;
  wickets: number;
  bowling_average: number;
  econ_rate: number;
  catches: number;
};

export type Player = {
  id: number;
  fullname: string;
  firstname: string;
  lastname: string;
  dateofbirth: string; // YYYY-MM-DD
  image_path?: string;
  position: { name: PositionName };
  battingstyle: "RHB" | "LHB";
  bowlingstyle?: string;
  team: { id: number; code: string; name: string; flag: string };
  career: CareerRow[];
};

export type Team = {
  id: number;
  name: string;
  code: string;
  image_path?: string;
  national_team: boolean;
  colors: { primary: string; secondary: string };
  founded?: number;
  home_venue?: string;
};

export type Squad = {
  season_id: number;
  team_id: number;
  player_ids: number[];
};

export type Fixture = {
  id: number;
  status: "LIVE" | "COMPLETED" | "UPCOMING";
  format: "TEST" | "ODI" | "T20I";
  starting_at: string; // ISO
  league: string;
  stage: string;
  localteam: { code: string; name: string; score?: string };
  visitorteam: { code: string; name: string; score?: string };
  note?: string;
  venue: { name: string; city: string };
  weather_report?: { temp: number; icon: "sun" | "cloud" | "rain" };
};

export type RankingRow = {
  position: number;
  team_code: string;
  team_name: string;
  matches: number;
  points: number;
  rating: number;
};

export type StandingRow = {
  team_id: number;
  team_code: string;
  team_name: string;
  position: number;
  matches: number;
  won: number;
  lost: number;
  drawn: number;
  tied: number;
  no_result: number;
  points: number;
  net_run_rate: number;
};

export type SeriesMeta = {
  league: string;
  format: "TEST" | "ODI" | "T20I";
  season: string;
  starts_at: string;
  ends_at: string;
  stage: string;
};
