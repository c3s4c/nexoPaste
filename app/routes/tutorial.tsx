import { createFileRoute } from "@tanstack/react-router";

import Tutorial from "@/pages/tutorial";

export const Route = createFileRoute("/tutorial")({
  head: () => ({
    meta: [
      { title: "Tutorial & API Guide — NexoPaste" },
      {
        name: "description",
        content:
          "Learn how to share code and text with NexoPaste, including API usage and parameters.",
      },
      { property: "og:title", content: "Tutorial & API Guide — NexoPaste" },
      {
        property: "og:description",
        content:
          "Learn how to share code and text with NexoPaste, including API usage and parameters.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://nexopaste.nexorium.ir/tutorial" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Tutorial & API Guide — NexoPaste",
      },
      {
        name: "twitter:description",
        content:
          "Learn how to share code and text with NexoPaste, including API usage and parameters.",
      },
    ],
    links: [
      { rel: "canonical", href: "https://nexopaste.nexorium.ir/tutorial" },
    ],
  }),
  component: Tutorial,
});
