import { Metadata } from "next";
import { CustomMDX } from "@/components/mdx";
import { getProjects } from "../utils";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projectList = getProjects();
  return projectList.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const project = getProjects().find((project) => project.slug === params.slug);
  return {
    title: project?.metadata.title,
    description: project?.metadata.description,
  };
}

export default async function Page(props: PageProps) {
  const params = await props.params;
  const project = getProjects().find((project) => project.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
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
  );
}
