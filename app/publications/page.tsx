import React from "react";
import Publications from "@/components/Publications";
import { AssayKey } from "@/components/AssayMark";
import bibtex from "@/data/publications/Publications.bib";
import { breadcrumbs, fullTitle, graph, pageMeta, parsePubs, pubLd, webPage } from "@/lib/seo";

const TITLE = fullTitle("Publications & Working Papers");
const DESCRIPTION =
  "Preprints, conference work and working papers by Ann Naser Nabil on narrative economics, central-bank communication and Bangla NLP.";

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/publications/" });

// each entry of the .bib below, as listed on the page (no venue or date the page does not show)
const pubs = parsePubs(bibtex).map(pubLd);
const ld = graph(
  {
    ...webPage("/publications/", TITLE, DESCRIPTION, "CollectionPage"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: pubs.length,
      itemListElement: pubs.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": p["@id"] } })),
    },
  },
  ...pubs,
  breadcrumbs([["Publications", "/publications/"]]),
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <main className="mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
        <div className="flex flex-col gap-4">
          <h1 className="t-page">Publications & Working Papers</h1>
          <AssayKey />
        </div>
        <Publications bibtex={bibtex} />
      </main>
    </>
  );
}
