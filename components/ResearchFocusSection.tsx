import { researchFocus, researchInterests } from '@/data/profile';
import SectionHeader from './SectionHeader';

export default function ResearchFocusSection() {
  return (
    <section className='flex flex-col gap-5'>
      <SectionHeader
        title='Research Focus'
        description='Current themes connecting Bangla NLP, model evaluation, and computational social science.'
      />
      <div className='grid gap-3 md:grid-cols-3'>
        {researchFocus.map((item) => (
          <article
            key={item.title}
            className='rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-800'
          >
            <h3 className='font-semibold'>{item.title}</h3>
            <p className='mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-300'>
              {item.description}
            </p>
          </article>
        ))}
      </div>
      <div className='flex flex-wrap gap-2'>
        {researchInterests.map((interest) => (
          <span
            key={interest}
            className='rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 dark:bg-neutral-700 dark:text-neutral-200'
          >
            {interest}
          </span>
        ))}
      </div>
    </section>
  );
}
