import { createFileRoute } from "@tanstack/react-router";

import ImportedPortfolio from "@/components/ImportedPortfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Dr. S. P. Suriyaraj | Startup Mentor, Scientific Strategist & Strategic Investor",
      },
      {
        name: "description",
        content:
          "Dr. S. P. Suriyaraj — startup mentor, scientific strategist and startup investor supporting research-led innovation and technology development.",
      },
      {
        property: "og:title",
        content:
          "Dr. S. P. Suriyaraj | Startup Mentor, Scientific Strategist & Strategic Investor",
      },
      {
        property: "og:description",
        content:
          "Dr. S. P. Suriyaraj — startup mentor, scientific strategist and startup investor supporting research-led innovation and technology development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ImportedPortfolio />;
}
