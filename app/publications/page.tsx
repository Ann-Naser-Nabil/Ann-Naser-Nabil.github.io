import React from "react";
import { Metadata } from "next";
import Publications from "@/components/Publications";
import { AssayKey } from "@/components/AssayMark";
import bibtex from "@/data/publications/Publications.bib";

export const metadata: Metadata = {
  title: "Publications & Working Papers",
};

export default function Page() {
  return (
    <main className="mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-10 px-6 md:px-8">
      <div className="flex flex-col gap-4">
        <h1 className="t-page">Publications & Working Papers</h1>
        <AssayKey />
      </div>
      <Publications bibtex={bibtex} />
    </main>
  );
}
