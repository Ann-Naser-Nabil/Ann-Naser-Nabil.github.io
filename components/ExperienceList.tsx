interface ExperienceItem {
  title: string;
  organization?: string;
  period: string;
  description?: string;
}

interface ExperienceListProps {
  items: ExperienceItem[];
}

export default function ExperienceList({ items }: ExperienceListProps) {
  return (
    <div className='ac-plate divide-y divide-rule px-5 md:px-6'>
      {items.map((item) => (
        <article
          key={`${item.title}-${item.organization || ''}`}
          className='grid gap-2 py-6 md:grid-cols-[1fr_auto] md:gap-x-8'
        >
          <div>
            <h3 className='t-item'>{item.title}</h3>
            {item.organization && (
              <p className='mt-1 text-[.94rem] text-ink-3'>{item.organization}</p>
            )}
            {item.description && (
              <p className='mt-2 max-w-2xl text-[.94rem] leading-6 text-ink-2'>
                {item.description}
              </p>
            )}
          </div>
          <p className='t-date md:order-none -order-1'>{item.period}</p>
        </article>
      ))}
    </div>
  );
}
