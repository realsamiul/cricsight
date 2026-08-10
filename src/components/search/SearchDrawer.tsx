import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { collisionSuffix, mockRegistry } from "@/lib/gcs-data";
import type { RegistryEntry } from "@/lib/cricket-types";

const entityRoute = (r: RegistryEntry): { to: string; params?: Record<string, string> } => {
  if (r.entity === "player") return { to: "/players/$playerId", params: { playerId: String(r.ids.sportmonks) } };
  if (r.entity === "venue") return { to: "/venues/$venueId", params: { venueId: String(r.ids.sportmonks) } };
  if (r.entity === "team") return { to: "/teams" };
  return { to: "/officials" };
};

const subtitleOf = (r: RegistryEntry) => `${r.canonical_id} · sm ${r.ids.sportmonks}`;

const entityLabel: Record<RegistryEntry["entity"], string> = {
  player: "Player",
  team: "Team",
  venue: "Venue",
  official: "Official",
};

export function SearchDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return mockRegistry;
    return mockRegistry.filter(
      (r) =>
        r.name.toLowerCase().includes(term) ||
        r.canonical_id.toLowerCase().includes(term),
    );
  }, [q]);

  return (
    <div aria-hidden={!open} className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-border px-4 py-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus={open}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search players, teams, venues…"
            className="w-full bg-transparent text-sm text-card-foreground outline-none placeholder:text-muted-foreground"
          />
          <button onClick={onClose} aria-label="Close search">
            <X className="h-4 w-4 text-muted-foreground hover:text-card-foreground" />
          </button>
        </header>

        <p className="caps px-4 pt-3 text-[0.55rem] text-muted-foreground">
          id_registry.json · {results.length} match{results.length === 1 ? "" : "es"}
        </p>

        <ul className="flex-1 overflow-y-auto px-2 pb-6 pt-2">
          {results.map((r) => {
            const suffix = r.collided ? collisionSuffix(r.canonical_id) : "";
            const target = entityRoute(r);
            return (
              <li key={r.canonical_id}>
                <Link
                  to={target.to as never}
                  params={target.params as never}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-secondary"
                >
                  <span className="caps w-16 shrink-0 text-[0.55rem] text-muted-foreground">
                    {entityLabel[r.entity]}
                  </span>
                  <span className="min-w-0">
                    <span className="caps block truncate text-xs font-semibold text-card-foreground">
                      {r.name}
                    </span>
                    <span className="block truncate text-[0.7rem] text-muted-foreground">
                      {subtitleOf(r)}
                      {suffix && (
                        <span className="ml-1 rounded bg-strike px-1 py-0.5 text-[0.6rem] font-semibold text-navy">
                          duplicate id {suffix}
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className="px-4 py-8 text-center text-sm text-muted-foreground">
              No canonical IDs matched
            </li>
          )}
        </ul>
      </aside>
    </div>
  );
}
