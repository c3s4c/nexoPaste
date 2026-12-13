import { createFileRoute } from "@tanstack/react-router";

import Detail from "@/pages/detail";

export const Route = createFileRoute("/detail/$id")({
  validateSearch: (search: Record<string, unknown>): {
    share_password?: string;
    edit_password?: string;
  } => ({
    share_password: (search.share_password as string) || undefined,
    edit_password: (search.edit_password as string) || undefined,
  }),
  head: ({ params }) => ({
    meta: [
      { title: "Shared content — NexoPaste" },
      {
        name: "description",
        content:
          "View a shared paste on NexoPaste. Links may expire or require a password.",
      },
      { property: "og:title", content: "Shared content — NexoPaste" },
      {
        property: "og:description",
        content:
          "View a shared paste on NexoPaste. Links may expire or require a password.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: `https://nexopaste.nexorium.ir/detail/${params.id}`,
      },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Shared content — NexoPaste",
      },
      {
        name: "twitter:description",
        content:
          "View a shared paste on NexoPaste. Links may expire or require a password.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [
      {
        rel: "canonical",
        href: `https://nexopaste.nexorium.ir/detail/${params.id}`,
      },
    ],
  }),
  component: Detail,
});
