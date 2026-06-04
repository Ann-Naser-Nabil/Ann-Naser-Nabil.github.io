import { Metadata } from "next";
import NewsSection from "@/components/NewsSection";

export const metadata: Metadata = {
  title: "Updates",
};

export default async function Page() {
  return (
    <main className="mx-auto mb-20 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
     <h1 className="text-3xl font-semibold">Updates</h1>
     <NewsSection />
    </main>
  );
}
