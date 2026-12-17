import ExperienceList from '@/components/ExperienceList';
import { breadcrumbs, fullTitle, graph, pageMeta, webPage, PERSON_ID } from '@/lib/seo';
import SectionHeader from '@/components/SectionHeader';
import {
  education,
  leadership,
  professionalExperience,
  researchExperience,
  skills,
} from '@/data/profile';

const TITLE = fullTitle('Experience & Skills');
const DESCRIPTION =
  "Ann Naser Nabil's research and professional experience, leadership, education and technical skills across AI, NLP, economics and backend engineering.";

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: '/experience/' });

const ld = graph(
  { ...webPage('/experience/', TITLE, DESCRIPTION, 'ProfilePage'), mainEntity: { '@id': PERSON_ID } },
  breadcrumbs([['Experience', '/experience/']]),
);

export default function Page() {
  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: ld }} />
      <main className='mx-auto mb-24 mt-32 flex w-full max-w-4xl flex-col gap-14 px-6 md:px-8'>
      <div>
        <p className='t-label'>Background</p>
        <h1 className='t-page mt-3'>Experience & Skills</h1>
        <p className='mt-4 max-w-2xl leading-7 text-ink-2'>
          Research, systems work, education, and technical capabilities across
          AI, NLP, economics, and backend engineering.
        </p>
      </div>

      <section className='flex flex-col gap-6'>
        <SectionHeader title='Research Experience' />
        <ExperienceList items={researchExperience} />
      </section>

      <section className='flex flex-col gap-6'>
        <SectionHeader title='Professional Experience' />
        <ExperienceList items={professionalExperience} />
      </section>

      <section className='flex flex-col gap-6'>
        <SectionHeader title='Leadership' />
        <ExperienceList items={leadership} />
      </section>

      <section className='flex flex-col gap-6'>
        <SectionHeader title='Education' />
        <div className='ac-plate divide-y divide-rule px-5 md:px-6'>
          {education.map((item) => (
            <article
              key={`${item.degree}-${item.institution}`}
              className='grid gap-1 py-6 md:grid-cols-[1fr_auto] md:gap-x-8'
            >
              <div>
                <h3 className='t-item'>{item.degree}</h3>
                <p className='mt-1 text-[.94rem] text-ink-3'>{item.institution}</p>
              </div>
              <p className='t-date -order-1 md:order-none'>{item.period}</p>
            </article>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-6'>
        <SectionHeader title='Technical Skills' />
        <div className='grid gap-4 md:grid-cols-2'>
          {skills.map((skill) => (
            <article
              key={skill.category}
              className='ac-plate p-6'
            >
              <h3 className='t-item'>{skill.category}</h3>
              <ul className='mt-4 flex flex-wrap gap-2'>
                {skill.items.map((item) => (
                  <li key={item} className='ac-tag'>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
