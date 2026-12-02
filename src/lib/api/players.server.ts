// ─── Player service (server-only): raw GCS → UI-shaped Player ────────────────
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  jsonPaths,
  readJson,
  canonicalToSmId,
  registryEntry,
  smToCanonicalIndex,
} from "./gcs.server";
import type { CareerRow, Player } from "@/lib/cricket-types";

type RawBio = {
  id: number;
  _canonical_id: string | null;
  _source: string;
  _source_id: number;
  fullname: string;
  firstname: string;
  lastname: string;
  dateofbirth: string;
  gender: string;
  battingstyle: string | null;
  bowlingstyle: string | null;
  position: { name: string };
  image_path: string | null;
  country_id: number;
  updated_at: string;
};

type RawCareerFile = { career: RawCareerRow[] };
type RawCareerRow = {
  type: CareerRow["type"];
  season_id: number;
  team_id: number;
  matches: number;
  batting: CareerRow["batting"];
  bowling: CareerRow["bowling"];
};

function toPlayer(bio: RawBio, career: RawCareerFile | null): Player {
  return {
    ...bio,
    career: career?.career ?? [], // W2: empty [] — UI renders null aggregates
  };
}

async function loadPlayer(smId: number): Promise<Player | null> {
  const [bio, career] = await Promise.all([
    readJson<RawBio>(jsonPaths.player(smId)),
    readJson<RawCareerFile>(jsonPaths.career(smId)),
  ]);
  if (!bio) return null;
  return toPlayer(bio, career);
}

/** Route param is the canonical slug ("player:tamim-iqbal") or bare slug or sm id. */
async function resolveParam(param: string): Promise<number | null> {
  if (/^\d+$/.test(param)) return Number(param);
  const canonicalId = param.includes(":") ? param : `player:${param}`;
  return canonicalToSmId(canonicalId);
}

export const getPlayerByParam = createServerFn({ method: "GET" })
  .inputValidator(z.string())
  .handler(async ({ data: param }) => {
    const smId = await resolveParam(param);
    if (smId == null) return null;
    const player = await loadPlayer(smId);
    if (!player) return null;
    const entry = await registryEntry(`player:${player.fullname.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`)
      .catch(() => null);
    void entry; // registry provenance available for future canonical display
    return player;
  });

/** Index list: Bangladesh senior squad from the pre-joined meta map. */
type BanMapRow = {
  id: number;
  fullname: string;
  country_id: number;
  battingstyle: string | null;
  bowlingstyle: string | null;
  position_name: string;
  image_path: string | null;
};

export type PlayerListItem = {
  id: number; // sportmonks id — link target
  canonical_id: string | null;
  fullname: string;
  firstname: string;
  lastname: string;
  position_name: string;
  battingstyle: string | null;
  bowlingstyle: string | null;
  image_path: string | null;
};

export const getBangladeshPlayers = createServerFn({ method: "GET" }).handler(
  async (): Promise<PlayerListItem[]> => {
    const rows = await readJson<BanMapRow[]>("meta/maps/players_bangladesh.json");
    const smIdx = await smToCanonicalIndex();
    if (!rows) return [];
    return rows.map((r) => {
      const [firstname = "", ...rest] = r.fullname.split(" ");
      return {
        id: r.id,
        canonical_id: smIdx.get(String(r.id)) ?? null,
        fullname: r.fullname,
        firstname,
        lastname: rest.join(" "),
        position_name: r.position_name,
        battingstyle: r.battingstyle,
        bowlingstyle: r.bowlingstyle,
        image_path: r.image_path,
      };
    });
  },
);
