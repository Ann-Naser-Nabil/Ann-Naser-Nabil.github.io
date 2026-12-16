import bibtexParse from 'bibtex-parse-js';
import Image from 'next/image';
import { Fragment } from 'react';
import { personalInfo } from '@/data/website.config';
import AssayMark, { assayOf, type BibEntry } from './AssayMark';

const clean = (v?: string) => (v || '').replace(/[{}]/g, '').trim();

/** "Nabil, Ann Naser and Doe, Jane" -> ["Ann Naser Nabil", "Jane Doe"] */
function authorList(authorsStr: string): string[] {
  return authorsStr
    .split(/\s+and\s+/)
    .map((a) => a.trim().split(', ').reverse().join(' ').trim())
    .filter(Boolean);
}

interface ParsedBibtex extends BibEntry {
  citationKey: string;
}

interface PublicationsProps {
  bibtex: string;
}

export default function Publications({ bibtex }: PublicationsProps) {
  const parsed = bibtexParse.toJSON(bibtex) as ParsedBibtex[];

  return (
    <ol className='pub ac-plate divide-y divide-rule px-5 md:px-6'>
      {parsed.map((item) => {
        const tags = item.entryTags;
        const title = clean(tags.title);
        const venue = clean(tags.journal) || clean(tags.booktitle);
        const assay = assayOf(item);
        const authors = authorList(tags.author || '');
        const doi = clean(tags.doi);
        const actions = [
          tags.pdf && { label: 'PDF', href: clean(tags.pdf) },
          doi && { label: 'DOI', href: doi.startsWith('http') ? doi : `https://doi.org/${doi}` },
        ].filter(Boolean) as { label: string; href: string }[];
        return (
          <li key={title} className='pub-row grid grid-cols-[36px_1fr] gap-4 py-6 sm:grid-cols-[44px_1fr] md:gap-5'>
            <AssayMark assay={assay} />
            <div className='min-w-0'>
              <h3 className='text-[1.02rem] font-semibold leading-snug [font-family:var(--gs-display)]'>
                {tags.url ? (
                  <a href={clean(tags.url)} className='ac-link'>
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>

              <p className='mt-1 text-[.94rem] leading-6 text-ink-2'>
                {authors.map((a, i) => (
                  <Fragment key={a}>
                    {i > 0 && ', '}
                    {a === personalInfo.name ? <span className='font-semibold text-ink'>{a}</span> : a}
                  </Fragment>
                ))}
              </p>

              <div className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-[.94rem] text-ink-2'>
                {venue && <span className='italic'>{venue}</span>}
                {tags.year && <span className='t-date'>{clean(tags.year)}</span>}
                <span className={`gs-pill is-${assay.pill.heat}`}>{assay.pill.label}</span>
                {tags.award && (
                  <span className='inline-flex items-center gap-2 font-semibold text-ink'>
                    <Image
                      src={tags.award === 'Honorable Mention' ? '/honor.jpg' : '/best.jpg'}
                      alt=''
                      width={20}
                      height={20}
                      className='inline-block h-5 w-5'
                    />
                    {tags.award}
                  </span>
                )}
              </div>
              {actions.length > 0 && (
                <div className='mt-3 flex flex-wrap gap-2'>
                  {actions.map((a) => (
                    <a key={a.label} className='pub-act' href={a.href}>
                      {a.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
