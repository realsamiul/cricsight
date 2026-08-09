import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, BellOff, Bookmark, ExternalLink, LogOut, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useBookmarks, useMatchAlerts } from "@/hooks/useUserData";
import { fixtures } from "@/lib/cricket-data";

const title = "Profile";
const description = "Your saved clips, articles and match alerts in one place.";

export const Route = createFileRoute("/profile")({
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
  component: ProfilePage,
});

function ProfilePage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { bookmarks, remove } = useBookmarks(user?.id);
  const { alerts, toggle: toggleAlert, isOn } = useMatchAlerts(user?.id);
  const [displayName, setDisplayName] = useState("");
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"saved" | "alerts">("saved");

  useEffect(() => {
    if (!user) return;
    void supabase
      .from("profiles")
      .select("display_name")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => setDisplayName(data?.display_name ?? ""));
  }, [user]);

  if (loading) {
    return <main className="textured min-h-[100dvh]" />;
  }

  if (!user) {
    return (
      <main className="textured grain-overlay flex min-h-[100dvh] flex-col items-center justify-center gap-5 px-6 text-center">
        <div className="relative z-10 max-w-sm">
          <p className="caps text-[0.6rem] text-white/50">Account</p>
          <h1 className="font-display mt-2 text-3xl tracking-tight text-white">
            Save what matters
          </h1>
          <p className="mt-3 text-sm text-white/60">
            Create a profile to bookmark clips, stats and articles, and get alerts before your
            matches start.
          </p>
          <Link
            to="/auth" search={{ next: undefined }}
            className="caps mt-6 inline-block rounded-xl bg-white px-6 py-3 text-[0.7rem] font-bold text-black"
          >
            Sign in / Create account
          </Link>
        </div>
      </main>
    );
  }

  async function saveName() {
    if (!user) return;
    await supabase.from("profiles").upsert({ id: user.id, display_name: displayName });
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  async function signOut() {
    await supabase.auth.signOut();
    void navigate({ to: "/" });
  }

  const upcoming = fixtures.filter((f) => f.status !== "COMPLETED");

  return (
    <main className="min-h-[100dvh] pb-32">
      <header className="textured grain-overlay relative px-5 pb-8 pt-10">
        <div className="relative z-10 flex items-center gap-4">
          <div className="font-display flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-lg text-white">
            {(displayName || user.email || "?").slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="caps text-[0.6rem] text-white/50">Signed in</p>
            <p className="font-display truncate text-xl tracking-tight text-white">
              {displayName || user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="caps ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-[0.6rem] font-semibold text-white/80 hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>

        <div className="relative z-10 mt-6 flex gap-2">
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Display name"
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={saveName}
            className="caps shrink-0 rounded-xl bg-white px-4 text-[0.65rem] font-bold text-black"
          >
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5">
        <div className="mt-6 flex gap-2">
          {(["saved", "alerts"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`caps rounded-full px-4 py-2 text-[0.6rem] font-bold transition-colors ${
                tab === t
                  ? "bg-navy text-navy-foreground"
                  : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {t === "saved" ? `Bookmarks (${bookmarks.length})` : `Alerts (${alerts.length})`}
            </button>
          ))}
        </div>

        {tab === "saved" ? (
          <section className="mt-5 space-y-3">
            {bookmarks.length === 0 && (
              <p className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
                Nothing saved yet. Tap the bookmark icon in the{" "}
                <Link to="/reels" className="underline underline-offset-4">
                  feed
                </Link>
                .
              </p>
            )}
            {bookmarks.map((b) => (
              <article
                key={b.id}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
              >
                {b.thumbnail ? (
                  <img
                    src={b.thumbnail}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-secondary">
                    <Bookmark className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="caps text-[0.55rem] text-muted-foreground">
                    {b.kind} · {b.source}
                  </p>
                  <p className="truncate text-sm font-semibold text-card-foreground">{b.title}</p>
                </div>
                {b.url && (
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Open source"
                    className="rounded-full p-2 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => remove(b.id)}
                  aria-label="Remove bookmark"
                  className="rounded-full p-2 text-muted-foreground hover:text-crimson"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </article>
            ))}
          </section>
        ) : (
          <section className="mt-5 space-y-3">
            <p className="caps text-[0.6rem] text-muted-foreground">Alert me about</p>
            {upcoming.map((f) => {
              const id = String(f.id);
              const label = `${f.localteam.code} v ${f.visitorteam.code}`;
              const on = isOn(id);
              return (
                <article
                  key={id}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="caps text-sm font-semibold text-card-foreground">{label}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {f.format} · {f.venue.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleAlert(id, label, f.starting_at)}
                    aria-pressed={on}
                    className={`caps inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.6rem] font-bold transition-colors ${
                      on
                        ? "bg-navy text-navy-foreground"
                        : "border border-border text-muted-foreground"
                    }`}
                  >
                    {on ? <Bell className="h-3.5 w-3.5" /> : <BellOff className="h-3.5 w-3.5" />}
                    {on ? "On" : "Off"}
                  </button>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}
