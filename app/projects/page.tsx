import ProjectSection from "@/components/ProjectSection";
import { getProjects } from "./utils";
import { abs, breadcrumbs, fullTitle, graph, pageMeta, webPage } from "@/lib/seo";

const projects = getProjects();
const TITLE = fullTitle("Products & Projects");
const DESCRIPTION = `Products and open-source tools built by Ann Naser Nabil: ${projects
  .map((p) => p.metadata.title)
  .sort()
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1")}.`;

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/projects/" });

const ld = graph(
  {
    ...webPage("/projects/", TITLE, DESCRIPTION, "CollectionPage"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/projects/${p.slug}/`), name: p.metadata.title })),
    },
  },
  breadcrumbs([["Products & Projects", "/projects/"]]),
);

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <main className="mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
        <h1 className="t-page">Products & Projects</h1>
        <ProjectSection />
      </main>
    </>
  );
}
