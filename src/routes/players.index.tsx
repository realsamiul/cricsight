import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/cricket/PageHeader";
import { PlayerCard } from "@/components/cricket/PlayerCard";
import { groupName, players } from "@/lib/cricket-data";

const title = "Players";
const description = "Career dashboards for batters, all-rounders and bowlers.";
const groups = ["Batters", "All-rounders", "Bowlers"] as const;

export const Route = createFileRoute("/players/")({
  head: () => ({
    meta: [
      { title: `${title} — Cricket Match Centre` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Cricket Match Centre` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://architect-ai-ui.lovable.app/players" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Cricket players",
          itemListElement: players.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.fullname,
            url: `https://architect-ai-ui.lovable.app/players/${p.id}`,
          })),
        }),
      },
    ],
  }),

  component: PlayersIndex,
});

function PlayersIndex() {
  return (
    <main className="min-h-screen bg-background pb-32">
      <PageHeader eyebrow="Category 01" title={title} blurb={description} />
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-6">
        {groups.map((g) => {
          const list = players.filter((p) => groupName(p.position.name) === g);
          if (!list.length) return null;
          return (
            <section key={g}>
              <h2 className="caps text-sm font-bold text-foreground">{g}</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {list.map((p) => (
                  <PlayerCard key={p.id} player={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
