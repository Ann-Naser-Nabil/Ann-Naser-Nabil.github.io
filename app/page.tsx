import AboutSection from '@/components/AboutSection';
import LatestNewsSection from '@/components/LatestNewsSection';
import ProjectSection from '@/components/ProjectSection';
import ResearchFocusSection from '@/components/ResearchFocusSection';
import SectionHeader from '@/components/SectionHeader';
import SelectedPublicationsSection from '@/components/SelectedPublicationsSection';
import bibtex from '@/data/publications/SelectedPublications.bib';
import { homepageSection } from '@/data/website.config';

export default function Page() {
  return (
    <main className='mx-auto mb-20 mt-32 flex w-full max-w-4xl flex-col gap-14 px-6 md:px-8'>
      {homepageSection.AboutSection && <AboutSection />}
      <ResearchFocusSection />
      {homepageSection.SelectedPublicationsSection && (
        <SelectedPublicationsSection bibtex={bibtex} />
      )}
      {homepageSection.ProjectSection && (
        <section className='flex flex-col gap-5'>
          <SectionHeader
            title='Selected Products'
            description='Applied AI systems and open-source tools.'
            href='/projects'
          />
          <ProjectSection limit={4} />
        </section>
      )}
      {homepageSection.NewsSection && <LatestNewsSection />}
    </main>
  );
}
