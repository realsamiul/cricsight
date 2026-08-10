import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronUp } from "lucide-react";
import { FeedCard } from "@/components/feed/FeedCard";
import { feedFilters, feedItems, type FeedFilterId } from "@/lib/feed-data";
import { useAuth } from "@/hooks/useAuth";
import { useBookmarks } from "@/hooks/useUserData";

const title = "Reels";
const description =
  "Swipe through cricket clips, stats, posts and long-reads. Filter by media or articles and save what you like.";

export const Route = createFileRoute("/reels")({
  head: () => ({
    meta: [
      { title: `${title} — Cricket Match Centre` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Cricket Match Centre` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReelsPage,
});

function ReelsPage() {
  const [filter, setFilter] = useState<FeedFilterId>("all");
  const { user } = useAuth();
  const { toggle, isSaved } = useBookmarks(user?.id);

  const items = useMemo(
    () => (filter === "all" ? feedItems : feedItems.filter((i) => i.kind === filter)),
    [filter],
  );

  return (
    <main className="textured grain-overlay relative h-[100dvh] overflow-hidden">
      <header className="absolute inset-x-0 top-0 z-20 flex flex-col gap-3 bg-gradient-to-b from-black/70 to-transparent px-4 pb-8 pt-5">
        <div className="flex items-center gap-3">
          <h1 className="font-logo text-sm tracking-widest text-white">CRICKET REELS</h1>
          {!user && (
            <Link
              to="/auth" search={{ next: undefined }}
              className="caps ml-auto rounded-full border border-white/25 px-3 py-1.5 text-[0.6rem] font-semibold text-white/85"
            >
              Sign in to save
            </Link>
          )}
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {feedFilters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`caps shrink-0 rounded-full px-4 py-2 text-[0.6rem] font-bold transition-colors duration-200 ${
                  active
                    ? "bg-white text-black"
                    : "border border-white/20 bg-white/5 text-white/70 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="no-scrollbar flex h-full snap-y snap-mandatory flex-col overflow-y-scroll overscroll-y-contain">
        {items.map((item) => (
          <div key={item.id} className="h-full shrink-0">
            <FeedCard
              item={item}
              saved={isSaved(item.id)}
              canSave={Boolean(user)}
              onToggleSave={toggle}
            />
          </div>
        ))}
      </div>

      <p className="caps pointer-events-none absolute bottom-24 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 text-[0.55rem] text-white/45">
        <ChevronUp className="h-3 w-3 animate-bounce" />
        Swipe for more
      </p>
    </main>
  );
}
