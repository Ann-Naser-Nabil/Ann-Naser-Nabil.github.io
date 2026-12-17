import AboutSection from '@/components/AboutSection';
import LatestNewsSection from '@/components/LatestNewsSection';
import ProjectSection from '@/components/ProjectSection';
import ResearchFocusSection from '@/components/ResearchFocusSection';
import SectionHeader from '@/components/SectionHeader';
import SelectedPublicationsSection from '@/components/SelectedPublicationsSection';
import bibtex from '@/data/publications/SelectedPublications.bib';
import { ChapterHandoff } from '@/components/Family';
import { homepageSection, websiteInfo } from '@/data/website.config';
import { abs, graph, pageMeta, webPage, website, PERSON_ID } from '@/lib/seo';

const TITLE = 'Ann Naser Nabil · Economics, Bangla NLP and AI systems';

export const metadata = pageMeta({ title: TITLE, path: '/' });

// ProfilePage about the family Person (defined in app/layout.tsx), and this site as a WebSite
const ld = graph(
  {
    ...webPage('/', TITLE, websiteInfo.description, 'ProfilePage'),
    mainEntity: { '@id': PERSON_ID },
    about: { '@id': PERSON_ID },
    author: { '@id': PERSON_ID },
    hasPart: [
      ...['experience', 'publications', 'news', 'projects'].map((p) => ({ '@id': `${abs(p)}#webpage` })),
    ],
  },
  website,
);

export default function Page() {
  return (
    <>
    <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: ld }} />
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
