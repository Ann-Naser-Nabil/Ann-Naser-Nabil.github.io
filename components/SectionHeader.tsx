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
        <h2 className='text-2xl font-semibold tracking-tight'>{title}</h2>
        {description && (
          <p className='mt-1 text-sm text-neutral-500 dark:text-neutral-400'>
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className='shrink-0 text-sm text-neutral-500 hover:text-neutral-900 hover:underline dark:hover:text-neutral-100'
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
