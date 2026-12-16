import { researchFocus, researchInterests } from '@/data/profile';
import SectionHeader from './SectionHeader';

export default function ResearchFocusSection() {
  return (
    <section className='flex flex-col gap-6'>
      <SectionHeader
        title='Research Focus'
        description='Current themes connecting Bangla NLP, model evaluation, and computational social science.'
      />
      <div className='grid gap-4 md:grid-cols-3'>
        {researchFocus.map((item) => (
          <article key={item.title} className='ac-plate ac-plate--rule p-6'>
            <h3 className='t-item'>{item.title}</h3>
            <p className='mt-2 text-[.94rem] leading-6 text-ink-2'>
              {item.description}
            </p>
          </article>
        ))}
      </div>
      <ul className='flex flex-wrap gap-2' aria-label='Research interests'>
        {researchInterests.map((interest) => (
          <li key={interest} className='ac-tag'>
            {interest}
          </li>
        ))}
      </ul>
    </section>
  );
}
