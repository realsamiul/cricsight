import { Link } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck, ExternalLink, MessageCircle, Play, Sigma } from "lucide-react";
import type { FeedItem } from "@/lib/feed-data";

const typeMeta = {
  clip: { label: "Clip", Icon: Play },
  stat: { label: "Stat", Icon: Sigma },
  tweet: { label: "Post", Icon: MessageCircle },
  article: { label: "Article", Icon: ExternalLink },
} as const;

export function FeedCard({
  item,
  saved,
  canSave,
  onToggleSave,
}: {
  item: FeedItem;
  saved: boolean;
  canSave: boolean;
  onToggleSave: (item: FeedItem) => void;
}) {
  const { label, Icon } = typeMeta[item.type];

  return (
    <section className="relative flex h-full w-full snap-start snap-always items-stretch justify-center px-4 pb-28 pt-24">
      <article className="textured grain-overlay relative flex w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        {item.image && (
          <>
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
          </>
        )}

        <div className="relative z-10 flex items-center gap-2 p-5">
          <span className="caps inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[0.6rem] font-bold text-white backdrop-blur-sm">
            <Icon className="h-3 w-3" />
            {label}
          </span>
          {item.duration && (
            <span className="caps rounded-full bg-black/40 px-2.5 py-1 text-[0.6rem] font-semibold text-white/80 tabular-nums">
              {item.duration}
            </span>
          )}
          <span className="caps ml-auto text-[0.6rem] text-white/60">{item.publishedAt}</span>
        </div>

        <div className="relative z-10 mt-auto flex flex-col gap-4 p-5 pt-0">
          {item.stat && (
            <div>
              <p className="font-display text-5xl leading-none tracking-tight text-white tabular-nums">
                {item.stat.value}
              </p>
              <p className="caps mt-2 text-[0.65rem] text-white/70">{item.stat.label}</p>
            </div>
          )}

          <h2
            className={
              item.type === "tweet"
                ? "text-xl leading-snug text-white"
                : "font-display text-2xl leading-tight tracking-tight text-white"
            }
          >
            {item.type === "tweet" ? `“${item.title}”` : item.title}
          </h2>

          {item.body && <p className="text-sm leading-relaxed text-white/70">{item.body}</p>}

          <div className="flex items-center gap-3 pt-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-[0.7rem] font-bold text-white">
              {item.source.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="caps truncate text-[0.65rem] font-semibold text-white">{item.source}</p>
              {item.handle && <p className="truncate text-[0.7rem] text-white/55">{item.handle}</p>}
            </div>

            <div className="ml-auto flex items-center gap-2">
              {canSave ? (
                <button
                  type="button"
                  onClick={() => onToggleSave(item)}
                  aria-pressed={saved}
                  aria-label={saved ? "Remove bookmark" : "Bookmark this"}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 hover:bg-white/25 active:scale-90"
                >
                  {saved ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
                </button>
              ) : (
                <Link
                  to="/auth" search={{ next: undefined }}
                  aria-label="Sign in to bookmark"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 hover:bg-white/25 active:scale-90"
                >
                  <Bookmark className="h-5 w-5" />
                </Link>
              )}

              <a
                href={item.url}
                target="_blank"
                rel="noreferrer noopener"
                className="caps inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[0.65rem] font-bold text-black transition-transform duration-200 active:scale-95"
              >
                Source
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <a
          href={item.url}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${item.title}`}
          className="absolute inset-0 z-0"
        />
      </article>
    </section>
  );
}
