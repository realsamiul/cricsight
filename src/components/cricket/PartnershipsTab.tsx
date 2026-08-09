import type { Partnership } from "@/lib/gcs-data";

export function PartnershipsTab({ items }: { items: Partnership[] }) {
  return (
    <div className="space-y-3">
      {items.map((p) => {
        const total = Math.max(p.batsman_one.runs + p.batsman_two.runs, 1);
        const aPct = Math.round((p.batsman_one.runs / total) * 100);
        const bPct = 100 - aPct;

        return (
          <article key={p.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <span className="caps rounded-md bg-navy px-2 py-1 text-[0.6rem] font-bold text-navy-foreground">
                Wkt {p.wicket}
              </span>
              <span className="caps text-[0.65rem] text-muted-foreground">
                {p.balls} balls
              </span>
              <span className="ml-auto text-lg font-bold tabular-nums text-card-foreground">
                {p.total}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-3">
              <span className="caps truncate text-xs font-semibold text-card-foreground">
                {p.batsman_one.name}
              </span>
              <span className="caps truncate text-right text-xs font-semibold text-card-foreground">
                {p.batsman_two.name}
              </span>
            </div>

            <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <span
                className="h-full bg-navy transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${aPct}%` }}
              />
              <span
                className="h-full bg-crimson transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${bPct}%` }}
              />
            </div>

            <div className="mt-2 flex items-baseline justify-between text-[0.7rem] text-muted-foreground">
              <span className="tabular-nums">
                {p.batsman_one.runs} ({p.batsman_one.balls}) · {aPct}%
              </span>
              <span className="tabular-nums">
                {bPct}% · {p.batsman_two.runs} ({p.batsman_two.balls})
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
