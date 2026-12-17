import NewsSection from "@/components/NewsSection";
import { getNews } from "./utils";
import { abs, breadcrumbs, fullTitle, graph, pageMeta, webPage } from "@/lib/seo";

const TITLE = fullTitle("Updates: papers, preprints and projects");
const DESCRIPTION =
  "Updates from Ann Naser Nabil: preprints and papers, a conference presentation, community leadership and the AI products being built.";

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/news/" });

const ld = graph(
  {
    ...webPage("/news/", TITLE, DESCRIPTION, "CollectionPage"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: getNews().map((n, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/news/${n.slug}/`), name: n.metadata.title })),
    },
  },
  breadcrumbs([["Updates", "/news/"]]),
);

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <main className="mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
        <h1 className="t-page">Updates</h1>
        <NewsSection />
      </main>
    </>
  );
}
