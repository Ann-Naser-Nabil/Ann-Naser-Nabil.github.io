import React from "react";
import { Metadata } from "next";
import SelectedPublicationsSection from "@/components/Publications";
import bibtex from "@/data/publications/Publications.bib";

export const metadata: Metadata = {
  title: "Publications & Working Papers",
};

export default function Page() {
  return (
    <main className="mx-auto mb-20 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
      <h1 className="text-3xl font-semibold">Publications & Working Papers</h1>
      <SelectedPublicationsSection bibtex={bibtex} />
    </main>
  );
}
