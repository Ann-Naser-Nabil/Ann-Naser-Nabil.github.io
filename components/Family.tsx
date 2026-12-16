// Family components, ported 1:1 from the kit's snippets/academic.html (class names, rel="me", aria kept identical).
import type { CSSProperties } from 'react';
import Glyph from './Glyph';
import { FAMILY, HERE, NEXT, PREV, chapterWords, onNight, type FamilyEntry } from '@/lib/family';

const cVar = (c: string) => ({ '--gs-c': c }) as CSSProperties;

/** N.2 opening line for the hero. */
export function Opening() {
  return (
    <p className='gs-opening'>
      <span className='gs-opening__mark'>
        Chapter {HERE.numeral} · {HERE.chapterTitle}
      </span>{' '}
      {HERE.opening}
    </p>
  );
}

/** N.3.1 chapter mark inside the header lockup. */
export function ChapterMark() {
  return (
    <span className='gs-chmark'>
      <b>Ch. {HERE.numeral}</b>
      <span className='gs-chmark__t'> · {HERE.chapterTitle}</span>
    </span>
  );
}

function Plate({ e, dir }: { e: FamilyEntry; dir: 'prev' | 'next' }) {
  return (
    <a className={`gs-plate gs-chapters__${dir}`} href={e.url} rel='me' style={cVar(onNight(e))}>
      <span className='gs-chapters__mark'>
        {dir === 'prev' && (
          <>
            <span className='gs-chapters__arrow' aria-hidden='true'>←</span>{' '}
          </>
        )}
        <span className='gs-vh'>{dir === 'prev' ? 'Previous' : 'Next'}: </span>
        <b>Chapter {e.numeral}</b> · {e.chapterTitle}
        {dir === 'next' && (
          <>
            {' '}
            <span className='gs-chapters__arrow' aria-hidden='true'>→</span>
          </>
        )}
      </span>
      <span className='gs-chapters__domain'>{e.domain}</span>
      <span className='gs-chapters__line'>{e.openingFirst}</span>
    </a>
  );
}

/** N.3.3 chapter handoff, directly above the footer on the home page. */
export function ChapterHandoff() {
  return (
    <nav className='gs-chapters' aria-label='Chapters of the story'>
      {PREV ? (
        <Plate e={PREV} dir='prev' />
      ) : (
        <div className='gs-plate gs-chapters__prev is-start'>
          <span className='gs-chapters__mark'>This is the first chapter</span>
        </div>
      )}
      <Plate e={NEXT} dir='next' />
    </nav>
  );
}

function Station({ e }: { e: FamilyEntry }) {
  const here = e === HERE;
  const heat = here ? 'is-heating' : e.chapter < HERE.chapter ? 'is-forged' : 'is-cold';
  const inner = (
    <>
      {e.hub ? <Glyph className='gs-map__s' /> : <span className={`gs-heat ${heat}`} aria-hidden='true' />}
      <span className='gs-map__n' aria-hidden='true'>Ch. {e.numeral}</span>
      <span className='gs-map__d' aria-hidden='true'>{e.domain}</span>
      {here ? (
        <span className='gs-map__here' aria-hidden='true'>you are here</span>
      ) : (
        <span className='gs-map__t' aria-hidden='true'>{e.chapterTitle}</span>
      )}
      <span className='gs-vh'>
        {chapterWords(e)}
        {here ? ', you are here' : ''}
      </span>
    </>
  );
  return (
    <li className={`gs-map__st ${heat}`} style={cVar(onNight(e))}>
      {here ? (
        <span aria-current='page'>{inner}</span>
      ) : (
        <a href={e.url} rel='me'>
          {inner}
        </a>
      )}
    </li>
  );
}

/** 1.3d hallmark footer with the N.3.4 story map. Contains every link of the former "My other sites" list. */
export function FamilyFooter() {
  return (
    <footer className='gs-foot'>
      <div className='gs-foot__in'>
        <a className='gs-foot__hub' href='https://glyphsmith.dev/' rel='me'>
          <Glyph />
          <span>
            <span className='gs-foot__kicker'>Part of the Glyphsmith family</span>
            <span className='gs-foot__hubline'>
              glyphsmith.dev — the research and engineering practice{' '}
              <span className='gs-foot__arrow' aria-hidden='true'>→</span>
            </span>
          </span>
        </a>
        <div className='gs-map'>
          <h2 className='gs-map__h'>The story so far</h2>
          <ol className='gs-map__list' aria-label='The story so far'>
            {FAMILY.map((e) => (
              <Station key={e.domain} e={e} />
            ))}
          </ol>
        </div>
        <div className='gs-foot__base'>
          <ul className='gs-legend' aria-label='Heat legend'>
            <li><span className='gs-heat is-cold' aria-hidden='true' />cold</li>
            <li><span className='gs-heat is-heating' aria-hidden='true' />heating</li>
            <li><span className='gs-heat is-forged' aria-hidden='true' />forged</li>
          </ul>
          <p className='gs-foot__legal'>© 2026 Ann Naser Nabil</p>
        </div>
      </div>
    </footer>
  );
}
