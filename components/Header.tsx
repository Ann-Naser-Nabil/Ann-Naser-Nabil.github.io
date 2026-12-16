'use client';

import React, { useState, useEffect } from 'react';
import { personalInfo, navigations } from '@/data/website.config';
import {
  RiMenuLine,
  RiCloseLine,
  RiSunLine,
  RiMoonLine,
} from '@remixicon/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import Glyph from './Glyph';
import { ChapterMark } from './Family';

export default function Header() {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const nav = navigations.map((navigation) => (
    <Button asChild variant='ghost' key={navigation.name}>
      <Link href={navigation.route} className='font-normal'>
        {navigation.name}
      </Link>
    </Button>
  ));

  return (
    <header className='site-header fixed top-0 z-20 flex w-full flex-col border-b border-rule bg-page'>
      <nav
        aria-label='Main'
        className='mx-auto flex h-16 w-full max-w-4xl items-center justify-between gap-4 px-6 md:px-8'
      >
        <div className='gs-lockup'>
          <a
            className='gs-lockup__s'
            href='https://glyphsmith.dev/'
            rel='me'
            aria-label='Glyphsmith: the hub and the last chapter'
          >
            <Glyph />
          </a>
          <Link className='gs-lockup__name' href='/'>
            {personalInfo.name}
          </Link>
          <ChapterMark />
        </div>
        <div className='flex items-center'>
          <div className='hidden md:flex'>{nav}</div>

          <Button
            variant='ghost'
            size='icon'
            className='md:hidden'
            aria-label={menuIsOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuIsOpen}
            onClick={() => {
              setMenuIsOpen(!menuIsOpen);
            }}
          >
            {menuIsOpen ? (
              <RiCloseLine className='h-5 w-5' />
            ) : (
              <RiMenuLine className='h-5 w-5' />
            )}
          </Button>

          <Button
            variant='ghost'
            size='icon'
            aria-label='Toggle dark mode'
            onClick={() =>
              theme === 'dark' ? setTheme('light') : setTheme('dark')
            }
          >
            {mounted && theme === 'dark' ? (
              <RiMoonLine className='h-5 w-5' />
            ) : (
              <RiSunLine className='h-5 w-5' />
            )}
          </Button>
        </div>
      </nav>

      <div
        className={`m-auto mt-4 h-lvh w-3/4 flex-col gap-2 md:hidden ${
          menuIsOpen ? 'flex' : 'hidden'
        }`}
        onClick={() => setMenuIsOpen(false)}
      >
        {nav}
      </div>
    </header>
  );
}
