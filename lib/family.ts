// The Glyphsmith family, read from the vendored kit (public/glyphsmith/family.json).
// Story copy (chapter marks, opening lines) lives only there: change it in the kit and re-copy.
import familyJson from '@/public/glyphsmith/family.json';

export interface FamilyEntry {
  chapter: number;
  numeral: string;
  chapterTitle: string;
  domain: string;
  url: string;
  site: string;
  workshop: string;
  role: string;
  accent: string;
  accentOnNight?: string;
  hub?: boolean;
  opening: string;
  openingFirst: string;
  mirrors?: string[];
}

export const SITE = 'academic';
export const FAMILY: FamilyEntry[] = [...(familyJson as FamilyEntry[])].sort((a, b) => a.chapter - b.chapter);
export const HERE: FamilyEntry = FAMILY.find((e) => e.site === SITE)!;

const i = FAMILY.indexOf(HERE);
export const PREV: FamilyEntry | null = i > 0 ? FAMILY[i - 1] : null;
export const NEXT: FamilyEntry = FAMILY[(i + 1) % FAMILY.length];

/** The academic oxide is for paper only; on night surfaces its diamond uses accentOnNight. */
export const onNight = (e: FamilyEntry) => e.accentOnNight || e.accent;

const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
export const chapterWords = (e: FamilyEntry) => `Chapter ${WORDS[e.chapter]}, ${e.chapterTitle.toLowerCase()}, ${e.domain}`;

/** Prefix for files under public/ (GitHub Pages base path, empty for the user site). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
