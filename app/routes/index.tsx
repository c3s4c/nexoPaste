import { createFileRoute } from "@tanstack/react-router";

import CreatePaste from "@/pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NexoPaste — Share code and text instantly" },
      {
        name: "description",
        content:
          "NexoPaste lets you share code and text in seconds with optional passwords and expirations.",
      },
      { property: "og:title", content: "NexoPaste — Temporary text sharing" },
      {
        property: "og:description",
        content:
          "Share code and text fast, with optional passwords and expirations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://nexopaste.nexorium.ir/" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "NexoPaste — Temporary text sharing",
      },
      {
        name: "twitter:description",
        content:
          "Share code and text fast, with optional passwords and expirations.",
      },
    ],
    links: [{ rel: "canonical", href: "https://nexopaste.nexorium.ir/" }],
  }),
  component: CreatePaste,
});
