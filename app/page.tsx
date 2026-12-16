import AboutSection from '@/components/AboutSection';
import LatestNewsSection from '@/components/LatestNewsSection';
import ProjectSection from '@/components/ProjectSection';
import ResearchFocusSection from '@/components/ResearchFocusSection';
import SectionHeader from '@/components/SectionHeader';
import SelectedPublicationsSection from '@/components/SelectedPublicationsSection';
import bibtex from '@/data/publications/SelectedPublications.bib';
import { homepageSection } from '@/data/website.config';
import { ChapterHandoff } from '@/components/Family';

export default function Page() {
  return (
    <>
    <main className='mx-auto mb-8 mt-28 flex w-full max-w-4xl flex-col gap-12 px-6 md:mt-36 md:gap-[72px] md:px-8'>
      {homepageSection.AboutSection && <AboutSection />}
      <ResearchFocusSection />
      {homepageSection.SelectedPublicationsSection && (
        <SelectedPublicationsSection bibtex={bibtex} />
      )}
      {homepageSection.ProjectSection && (
        <section className='flex flex-col gap-6'>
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
    <ChapterHandoff />
    </>
  );
}
