import { Metadata } from "next";
import { CustomMDX } from "@/components/mdx";
import { getNews } from "../utils";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import { abs, breadcrumbs, fullTitle, graph, isDate, pageMeta, OG_IMAGE, PERSON_ID, WEBSITE_ID } from "@/lib/seo";
import type { MDXDataItem } from "@/lib/mdx-utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projectList = getNews();
  return projectList.map((project) => ({
    slug: project.slug,
  }));
}

const find = (slug: string) => getNews().find((x) => x.slug === slug);
const titleOf = (x: MDXDataItem) => fullTitle(x.metadata.metaTitle || x.metadata.title);

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const item = find(params.slug);
  if (!item) return {};
  return pageMeta({
    title: titleOf(item),
    description: item.metadata.description,
    path: `/news/${item.slug}/`,
    type: 'article',
    published: isDate(item.metadata.date) ? item.metadata.date : undefined,
  });
}

function jsonLd(item: MDXDataItem) {
  const url = abs(`/news/${item.slug}/`);
  return graph(
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: item.metadata.title,
      ...(item.metadata.description ? { description: item.metadata.description } : {}),
      // only the date the frontmatter gives (often a year alone)
      ...(isDate(item.metadata.date) ? { datePublished: item.metadata.date } : {}),
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      image: OG_IMAGE.url,
      url,
      mainEntityOfPage: url,
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en',
    },
    breadcrumbs([['Updates', '/news/'], [item.metadata.title, `/news/${item.slug}/`]]),
  );
}

export default async function Page(props: PageProps) {
  const params = await props.params;
  const project = getNews().find((project) => project.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(project) }} />
    <main className="m-auto mb-24 mt-32 flex w-full flex-col gap-8 px-6 md:w-[42rem] md:px-8">
      <div className="flex flex-col items-start gap-6">
        <BackButton />
        <h1 className="t-page !text-[clamp(1.9rem,1.3rem+1.6vw,2.5rem)] title">{project.metadata.title}</h1>
        {project.metadata.date && <p className="t-date -mt-3">{project.metadata.date}</p>}
      </div>
      <article className="prose text-pretty">
        <CustomMDX source={project.content} />
      </article>
    </main>
    </>
  );
}
