interface ExperienceItem {
  title: string;
  organization?: string;
  period: string;
  description: string;
}

interface ExperienceListProps {
  items: ExperienceItem[];
}

export default function ExperienceList({ items }: ExperienceListProps) {
  return (
    <div className='divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-800'>
      {items.map((item) => (
        <article
          key={`${item.title}-${item.organization || ''}`}
          className='grid gap-2 py-5 md:grid-cols-[1fr_auto] md:gap-x-8'
        >
          <div>
            <h3 className='font-semibold'>{item.title}</h3>
            {item.organization && (
              <p className='text-sm text-neutral-500 dark:text-neutral-400'>
                {item.organization}
              </p>
            )}
            <p className='mt-2 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-300'>
              {item.description}
            </p>
          </div>
          <p className='text-sm text-neutral-500 dark:text-neutral-400'>
            {item.period}
          </p>
        </article>
      ))}
    </div>
  );
}
