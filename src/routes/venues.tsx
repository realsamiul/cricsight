import { createFileRoute } from "@tanstack/react-router";
import { SectionPage } from "@/components/nav/SectionPage";

const title = "Venues";
const description = "Stadium details, capacity and pitch profiles.";

export const Route = createFileRoute("/venues")({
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
  component: () => (
    <SectionPage
      eyebrow="Grounds"
      title={title}
      blurb={description}
      items={["Item one", "Item two", "Item three", "Item four"]}
    />
  ),
});
