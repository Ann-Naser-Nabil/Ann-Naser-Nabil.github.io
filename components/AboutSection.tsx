import Link from 'next/link';
import Image from 'next/image';
import AboutMd from '@/data/home/About.mdx';
import { personalInfo } from '@/data/website.config';
import {
  RiMailLine,
  RiGithubFill,
  RiLinkedinBoxFill,
  RiTwitterXLine,
  RiGoogleFill,
} from '@remixicon/react';
import { Opening } from './Family';

export default function AboutSection() {
  return (
    <section className='flex flex-col gap-8 border-b border-rule pb-12'>
      <div className='flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12'>
        {personalInfo.profilePicture && (
          <Image
            src={personalInfo.profilePicture}
            alt='profile image'
            width={112}
            height={112}
            priority
            className='ac-photo h-28 w-28 md:hidden'
          />
        )}
        <div className='flex max-w-2xl flex-col gap-3'>
          <p className='t-label'>Dhaka, Bangladesh</p>
          <h1 className='t-page'>{personalInfo.name}</h1>
          <p className='text-lg leading-snug text-ink-2'>
            {personalInfo.role}{' '}
            <a href={personalInfo.universityWebsite} className='ac-link'>
              @{personalInfo.university}
            </a>
          </p>
          <div className='pt-3'>
            <Opening />
          </div>
          <ul className='-ml-1 flex flex-wrap pt-2' aria-label='Profiles and contact'>
            {personalInfo.socialMedia.map((social) => {
              return (
                <li key={social.name}>
                  <Link
                    className='inline-grid h-11 w-11 place-items-center'
                    href={social.url}
                    target='_blank'
                    title={social.name}
                    rel={social.name === 'Glyphsmith' ? 'me' : undefined}
                    aria-label={social.name}
                  >
                    <span className='gs-stamp'>
                    {social.name === 'Email' ? (
                      <RiMailLine size={16} />
                    ) : social.name === 'GitHub' ? (
                      <RiGithubFill size={16} />
                    ) : social.name === 'Twitter' ? (
                      <RiTwitterXLine size={16} />
                    ) : social.name === 'Google Scholar' ? (
                      <RiGoogleFill size={16} />
                    ) : social.name === 'Glyphsmith' ? (
                      <svg viewBox='-42 0 210 210' fill='currentColor' width='16' height='16' aria-hidden='true'>
                        <path d='M0 63L84 147L63 168L42 147L42 115.5L36.75 110.25L0 147L63 210L126 147L42 63L63 42L84 63L84 94.5L89.25 99.75L126 63L63 0Z' />
                      </svg>
                    ) : social.name === 'ORCID' ? (
                      <svg
                        viewBox='0 0 24 24'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='currentColor'
                        width='16'
                        height='16'
                        aria-hidden='true'
                      >
                        <path d='m12 0c-6.628 0-12 5.372-12 12s5.372 12 12 12 12-5.372 12-12-5.372-12-12-12zm-4.631 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1 -.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041h-1.444zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722z' />
                      </svg>
                    ) : (
                      <RiLinkedinBoxFill size={16} />
                    )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        {personalInfo.profilePicture && (
          <Image
            src={personalInfo.profilePicture}
            alt='profile image'
            width={144}
            height={144}
            className='ac-photo hidden h-36 w-36 shrink-0 md:block'
          />
        )}
      </div>
      <article className='prose max-w-2xl text-pretty'>
        <AboutMd />
      </article>
    </section>
  );
}
