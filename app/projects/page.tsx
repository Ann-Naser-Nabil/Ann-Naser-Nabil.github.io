import { Metadata } from "next";
import ProjectSection from "@/components/ProjectSection";

export const metadata: Metadata = {
  title: "Products & Projects",
};

export default async function Page() {
  return (
    <main className="mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
      <h1 className="t-page">Products & Projects</h1>
      <ProjectSection />
    </main>
  );
}
