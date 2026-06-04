import bibtexParse from 'bibtex-parse-js';
import Image from 'next/image';
import { personalInfo } from '@/data/website.config';
import { CustomMDX } from '@/components/mdx';

function authorProcess(authorsStr: string, personalInfoName: string): string {
  const authors = authorsStr.split('and');

  const boldedAuthors = authors.map((author) => {
    author = author.trim().split(', ').reverse().join(' ').trim();

    if (author === personalInfoName) {
      return `**${personalInfoName}**`;
    }

    return author;
  });

  return boldedAuthors.join(', ');
}

interface BibtexEntry {
  entryKey: string;
  entryTags: {
    author?: string;
    title?: string;
    url?: string;
    journal?: string;
    booktitle?: string;
    year?: string;
    award?: string;
  };
}

interface ParsedBibtex {
  entryKey: string;
  citationKey: string;
  entryType: string;
  entryTags: BibtexEntry['entryTags'];
}

interface PublicationsProps {
  bibtex: string;
}

export default function Publications({ bibtex }: PublicationsProps) {
  const parsed = bibtexParse.toJSON(bibtex) as ParsedBibtex[];

  return (
    <ol className='divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-800'>
      {parsed.map((item) => {
        const processedAuthors = authorProcess(
          item.entryTags.author || '',
          personalInfo.name
        );
        return (
          <li key={item.entryTags.title} className='py-5'>
            <h3 className='font-medium leading-6 dark:text-neutral-50'>
              {item.entryTags.url ? (
                <a href={item.entryTags.url} className='underline'>
                  {item.entryTags.title?.replace(/{|}/g, '')}
                </a>
              ) : (
                item.entryTags.title?.replace(/{|}/g, '')
              )}
            </h3>

            <div className='mt-1 text-sm text-neutral-500 dark:text-neutral-400'>
              {<CustomMDX source={processedAuthors} />}

              <span className='mr-2 italic'>
                {item.entryTags.journal?.replace(/{|}/g, '') ||
                  item.entryTags.booktitle?.replace(/{|}/g, '')}
              </span>
              <span className='mr-2'>{item.entryTags.year}</span>
              {item.entryTags.award &&
                (item.entryTags.award === 'Honorable Mention' ? (
                  <Image
                    src='/honor.jpg'
                    alt='Honorable Mention'
                    width={20}
                    height={20}
                    className=' h-5 w-5 inline-block mr-2'
                  />
                ) : (
                  <Image
                    src='/best.jpg'
                    alt='Honorable Mention'
                    width={20}
                    height={20}
                    className='h-5 w-5 inline-block mr-2'
                  />
                ))}
              <span className='font-bold h-5'>{item.entryTags.award}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
