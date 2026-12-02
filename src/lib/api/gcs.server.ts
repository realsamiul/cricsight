// ─── Server-side GCS read layer ──────────────────────────────────────────────
// Runs ONLY on the server (TanStack Start server functions). Never import from
// client components — it pulls in @google-cloud/storage and ADC credentials.
//
// Cache policy (from MASTER_DATA_INDEX §6):
//   - immutable raw entities (bios, careers, fixtures, venues...): Redis 24h
//   - rankings: Redis 1h
//   - id_registry: process memory + Redis 24h (it's 8MB, loaded once)

import { Storage } from "@google-cloud/storage";
import IORedis from "ioredis";

const BUCKET = "monarqlabs-gemini-workspace";
const PREFIX = "cricket/";

const TTL = {
  entity: 60 * 60 * 24, // 24h — raw is source-faithful, never modified
  rankings: 60 * 60, // 1h
  registry: 60 * 60 * 24,
} as const;

let _storage: Storage | null = null;
let _redis: IORedis | null = null;

function storage(): Storage {
  if (!_storage) {
    const projectId = process.env["GOOGLE_CLOUD_PROJECT"];
    _storage = new Storage(projectId ? { projectId } : {});
  }
  return _storage;
}

function redis(): IORedis {
  if (!_redis) {
    _redis = new IORedis(process.env["REDIS_URL"] ?? "redis://localhost:6379", {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
  }
  return _redis;
}

async function readJsonRaw<T>(path: string): Promise<T> {
  const [buf] = await storage().bucket(BUCKET).file(PREFIX + path).download();
  return JSON.parse(buf.toString("utf-8")) as T;
}

/** Read a JSON object from GCS, Redis-cached. Returns null on 404. */
export async function readJson<T>(
  path: string,
  ttlSeconds: number = TTL.entity,
): Promise<T | null> {
  const key = `gcs:${path}`;
  try {
    const cached = await redis().get(key);
    if (cached) return JSON.parse(cached) as T;
  } catch {
    // Redis down → serve straight from GCS
  }

  let data: T;
  try {
    data = await readJsonRaw<T>(path);
  } catch (err: unknown) {
    if (err != null && typeof err === "object" && "code" in err && (err as { code?: number }).code === 404) {
      return null;
    }
    throw err;
  }

  try {
    await redis().set(key, JSON.stringify(data), "EX", ttlSeconds);
  } catch {
    // non-fatal
  }
  return data;
}

// ─── Silo helpers (paths match WEBAPP_DATA_CONTRACT §2 exactly) ──────────────

export const jsonPaths = {
  player: (smId: number | string) => `raw/sportmonks/players/${smId}.json`,
  career: (smId: number | string) => `raw/sportmonks/players/career/${smId}.json`,
  fixture: (smId: number | string) => `raw/sportmonks/fixtures/${smId}.json`,
  squad: (seasonId: number | string, teamId: number | string) =>
    `raw/sportmonks/squads/season_${seasonId}_team_${teamId}.json`,
  team: (smId: number | string) => `raw/sportmonks/teams/${smId}.json`,
  venue: (smId: number | string) => `raw/sportmonks/venues/${smId}.json`,
  official: (smId: number | string) => `raw/sportmonks/officials/${smId}.json`,
  country: (smId: number | string) => `raw/sportmonks/countries/${smId}.json`,
  rankings: (format: "test" | "odi" | "t20i") =>
    `raw/sportmonks/rankings/${format}_men_latest.json`,
  registry: () => `meta/id_registry.json`,
  warnings: () => `meta/data_warnings.json`,
  gaps: () => `meta/gaps.json`,
} as const;

// ─── ID resolution (canonical slug ↔ sportmonks int) ─────────────────────────

type RegistryEntry = {
  canonical_id: string;
  name: string;
  ids: { sportmonks?: number } & Record<string, unknown>;
  collided?: boolean;
};

let _registryMem: Record<string, RegistryEntry> | null = null;
let _smIndexMem: Map<string, string> | null = null;

async function loadRegistry(): Promise<Record<string, RegistryEntry>> {
  if (_registryMem) return _registryMem;
  const raw = await readJson<{ entities: Record<string, RegistryEntry> }>(
    jsonPaths.registry(),
    TTL.registry,
  );
  _registryMem = raw?.entities ?? {};
  _smIndexMem = null;
  return _registryMem;
}

/** Map "sportmonks int" → "canonical slug" for all entities (Bug-1 fix from CRICANALYZE). */
export async function smToCanonicalIndex(): Promise<Map<string, string>> {
  if (_smIndexMem) return _smIndexMem;
  const entities = await loadRegistry();
  const idx = new Map<string, string>();
  for (const e of Object.values(entities)) {
    const sm = e.ids?.sportmonks;
    if (sm != null) idx.set(String(sm), e.canonical_id);
  }
  _smIndexMem = idx;
  return idx;
}

/** Resolve canonical "player:tamim-iqbal" → sportmonks int (file lookup). */
export async function canonicalToSmId(canonicalId: string): Promise<number | null> {
  const entities = await loadRegistry();
  const hit = entities[canonicalId];
  return hit?.ids?.sportmonks ?? null;
}

export async function registryEntry(canonicalId: string): Promise<RegistryEntry | null> {
  const entities = await loadRegistry();
  return entities[canonicalId] ?? null;
}

/** Search registry names (server-side, for the search drawer). */
export async function searchRegistry(
  query: string,
  limit = 12,
): Promise<RegistryEntry[]> {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const entities = await loadRegistry();
  const out: RegistryEntry[] = [];
  for (const e of Object.values(entities)) {
    if (e.name.toLowerCase().includes(q)) {
      out.push(e);
      if (out.length >= limit) break;
    }
  }
  return out;
}

// ─── Image URLs (public path only — bucket is private; images served via
//    signed-less public prefix once the IAM condition in the deploy checklist
//    is applied. Until then these URLs may 403 and the UI fallback (initials)
//    per W9 must render.) ────────────────────────────────────────────────────

export const imageUrl = (kind: "players" | "teams" | "venues", smId: number | string) =>
  `https://storage.googleapis.com/${BUCKET}/${PREFIX}images/${kind}/${smId}.${
    kind === "venues" ? "jpg" : "png"
  }`;
