import React from "react";
import Publications from "./Publications";
import SectionHeader from "./SectionHeader";

interface SelectedPublicationsSectionProps {
  bibtex: string;
}

export default function SelectedPublicationsSection({ bibtex }: SelectedPublicationsSectionProps) {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        title="Selected Research"
        description="Conference work and current working papers."
        href="/publications"
      />
      <Publications bibtex={bibtex} />
    </section>
  );
}
