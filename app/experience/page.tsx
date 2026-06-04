import { Metadata } from 'next';
import ExperienceList from '@/components/ExperienceList';
import SectionHeader from '@/components/SectionHeader';
import {
  education,
  leadership,
  professionalExperience,
  researchExperience,
  skills,
} from '@/data/profile';

export const metadata: Metadata = {
  title: 'Experience',
};

export default function Page() {
  return (
    <main className='mx-auto mb-20 mt-32 flex w-full max-w-4xl flex-col gap-12 px-6 md:px-8'>
      <div>
        <p className='text-sm font-medium uppercase tracking-widest text-neutral-500'>
          Background
        </p>
        <h1 className='mt-2 text-4xl font-semibold tracking-tight'>
          Experience & Skills
        </h1>
        <p className='mt-3 max-w-2xl leading-7 text-neutral-600 dark:text-neutral-300'>
          Research, systems work, education, and technical capabilities across
          AI, NLP, economics, and backend engineering.
        </p>
      </div>

      <section className='flex flex-col gap-5'>
        <SectionHeader title='Research Experience' />
        <ExperienceList items={researchExperience} />
      </section>

      <section className='flex flex-col gap-5'>
        <SectionHeader title='Professional Experience' />
        <ExperienceList items={professionalExperience} />
      </section>

      <section className='flex flex-col gap-5'>
        <SectionHeader title='Leadership' />
        <ExperienceList items={leadership} />
      </section>

      <section className='flex flex-col gap-5'>
        <SectionHeader title='Education' />
        <div className='divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-800'>
          {education.map((item) => (
            <article
              key={`${item.degree}-${item.institution}`}
              className='grid gap-1 py-5 md:grid-cols-[1fr_auto] md:gap-x-8'
            >
              <div>
                <h3 className='font-semibold'>{item.degree}</h3>
                <p className='text-sm text-neutral-500 dark:text-neutral-400'>
                  {item.institution}
                </p>
              </div>
              <p className='text-sm text-neutral-500 dark:text-neutral-400'>
                {item.period}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className='flex flex-col gap-5'>
        <SectionHeader title='Technical Skills' />
        <div className='grid gap-3 md:grid-cols-2'>
          {skills.map((skill) => (
            <article
              key={skill.category}
              className='rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-800'
            >
              <h3 className='font-semibold'>{skill.category}</h3>
              <div className='mt-3 flex flex-wrap gap-2'>
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className='rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 dark:bg-neutral-700 dark:text-neutral-200'
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
