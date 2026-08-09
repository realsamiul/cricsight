export type FeedKind = "media" | "article";

export type FeedItem = {
  id: string;
  kind: FeedKind;
  /** finer-grained type used for the badge */
  type: "clip" | "stat" | "tweet" | "article";
  title: string;
  body?: string;
  source: string;
  url: string;
  /** background image for the card */
  image?: string;
  handle?: string;
  stat?: { value: string; label: string };
  duration?: string;
  publishedAt: string;
};

export const feedItems: FeedItem[] = [
  {
    id: "clip-1",
    kind: "media",
    type: "clip",
    title: "Bumrah's yorker uproots middle stump",
    body: "Two balls, two different lengths — the second one was unplayable at Lord's.",
    source: "Match Centre Films",
    url: "https://www.espncricinfo.com/",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=70",
    duration: "0:32",
    publishedAt: "2h ago",
  },
  {
    id: "stat-1",
    kind: "media",
    type: "stat",
    title: "Root's fourth-innings ledger",
    body: "Only Sachin Tendulkar has more fourth-innings runs since 2013.",
    source: "Data Desk",
    url: "https://stats.espncricinfo.com/",
    stat: { value: "1,842", label: "fourth-innings Test runs" },
    publishedAt: "4h ago",
  },
  {
    id: "tweet-1",
    kind: "media",
    type: "tweet",
    title:
      "That spell was the best 20 minutes of Test cricket I have watched in five years. Ridiculous control.",
    source: "Michael Vaughan",
    handle: "@MichaelVaughan",
    url: "https://x.com/MichaelVaughan",
    publishedAt: "6h ago",
  },
  {
    id: "clip-2",
    kind: "media",
    type: "clip",
    title: "Freedom seal it with 3 balls to spare",
    body: "A 19th over that swung the MLC title race back the other way.",
    source: "MLC Highlights",
    url: "https://www.majorleaguecricket.com/",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=70",
    duration: "1:04",
    publishedAt: "9h ago",
  },
  {
    id: "article-1",
    kind: "article",
    type: "article",
    title: "The quiet remaking of England's middle order",
    body: "Three selections, one philosophy: pick for the fourth innings, not the first.",
    source: "The Cricket Monthly",
    url: "https://www.espncricinfo.com/magazine",
    image:
      "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=900&q=70",
    publishedAt: "Yesterday",
  },
  {
    id: "stat-2",
    kind: "media",
    type: "stat",
    title: "Powerplay economy, T20I 2026",
    body: "New Zealand's seamers are conceding a run less than anyone else inside six.",
    source: "Data Desk",
    url: "https://stats.espncricinfo.com/",
    stat: { value: "6.12", label: "runs per over in the powerplay" },
    publishedAt: "Yesterday",
  },
  {
    id: "article-2",
    kind: "article",
    type: "article",
    title: "Why net run rate still decides this group",
    body: "A long-read on the maths quietly shaping every last-over decision in the league stage.",
    source: "Wisden",
    url: "https://wisden.com/",
    image:
      "https://images.unsplash.com/photo-1607734834519-d8576ae60ea6?auto=format&fit=crop&w=900&q=70",
    publishedAt: "2 days ago",
  },
  {
    id: "tweet-2",
    kind: "media",
    type: "tweet",
    title:
      "Chasing 274 on a fifth-day pitch with two spinners bowling into the rough. Absolute theatre.",
    source: "Cricket Match Centre",
    handle: "@matchcentre",
    url: "https://x.com/",
    publishedAt: "2 days ago",
  },
];

export const feedFilters = [
  { id: "all", label: "All" },
  { id: "media", label: "Media" },
  { id: "article", label: "Articles" },
] as const;

export type FeedFilterId = (typeof feedFilters)[number]["id"];
