import { createFileRoute, notFound } from "@tanstack/react-router";

import SiteContentPage from "@/components/SiteContentPage";
import { contentPages, isContentPageKey } from "@/data/content-page-data";

const pageMetadata = {
  "products.html": {
    title: "Products | Dr. S. P. Suriyaraj",
    description:
      "Products and translational innovations supported through research by Dr. S. P. Suriyaraj.",
  },
  "patents.html": {
    title: "Patents | Dr. S. P. Suriyaraj",
    description: "Patents and patent applications listed in Dr. S. P. Suriyaraj's resume.",
  },
  "publications.html": {
    title: "Publications | Dr. S. P. Suriyaraj",
    description: "Selected publications listed in Dr. S. P. Suriyaraj's resume.",
  },
  "technical-infrastructure.html": {
    title: "Technical & Infrastructure | Dr. S. P. Suriyaraj",
    description: "Technical facilities, product development infrastructure, and validation support.",
  },
  "team-research-people.html": {
    title: "Team & Research People | Dr. S. P. Suriyaraj",
    description: "Meet the team and research interns of Dr. S. P. Suriyaraj.",
  },
} satisfies Record<keyof typeof contentPages, { title: string; description: string }>;

export const Route = createFileRoute("/$pageName")({
  loader: ({ params }) => {
    if (!isContentPageKey(params.pageName)) throw notFound();
    return { pageFile: params.pageName };
  },
  head: ({ loaderData }) => {
    const metadata = loaderData ? pageMetadata[loaderData.pageFile] : undefined;
    const title = metadata?.title ?? "Research Portfolio | Dr. S. P. Suriyaraj";
    const description =
      metadata?.description ??
      "Research, innovation, intellectual property, publications, and team information for Dr. S. P. Suriyaraj.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ContentRoute,
});

function ContentRoute() {
  const { pageFile } = Route.useLoaderData();
  return <SiteContentPage currentFile={pageFile} />;
}