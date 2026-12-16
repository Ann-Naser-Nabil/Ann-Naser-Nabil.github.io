import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}

export default function SectionHeader({
  title,
  description,
  href,
  linkLabel = 'View all',
}: SectionHeaderProps) {
  return (
    <div className='flex items-end justify-between gap-6'>
      <div>
        <h2 className='t-section'>{title}</h2>
        {description && (
          <p className='mt-2 text-[.94rem] leading-6 text-ink-3'>{description}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className='ac-link inline-flex min-h-11 shrink-0 items-center font-mono text-[.68rem] font-medium uppercase tracking-[.14em]'
        >
          {linkLabel}
          <span aria-hidden='true' className='ml-2'>→</span>
        </Link>
      )}
    </div>
  );
}
