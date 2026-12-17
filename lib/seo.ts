// Search and AI-assistant metadata: one canonical per page, one site-wide cover plate, and JSON-LD that
// reuses the family's Person and Organization (@id on glyphsmith.dev). Nothing here is shown on the page.
import type { Metadata } from 'next';
import bibtexParse from 'bibtex-parse-js';
import { websiteInfo } from '@/data/website.config';
import { assayOf, type BibEntry } from '@/components/AssayMark';

export const SITE_URL = 'https://ann-naser-nabil.github.io';
export const SITE_NAME = 'Ann Naser Nabil';
export const SUFFIX = ' · Ann Naser Nabil';
export const PERSON_ID = 'https://glyphsmith.dev/#person';
export const ORG_ID = 'https://glyphsmith.dev/#org';
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: 'Ann Naser Nabil · The economics · ann-naser-nabil.github.io',
};

/** Absolute URL of a route, with the trailing slash the static export (and the sitemap) uses. */
export const abs = (p: string) => `${SITE_URL}${p === '/' ? '/' : `/${p.replace(/^\/+|\/+$/g, '')}/`}`;

/** "<title> · Ann Naser Nabil" when it fits in 65 characters, else the title alone. */
export const fullTitle = (t: string) => (t.length + SUFFIX.length <= 65 ? `${t}${SUFFIX}` : t);

export function pageMeta({
  title,
  description = websiteInfo.description,
  path,
  type = 'website',
  published,
}: {
  title: string;
  description?: string;
  path: string;
  type?: 'website' | 'article';
  published?: string;
}): Metadata {
  const url = abs(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      title,
      description,
      images: [OG_IMAGE],
      ...(type === 'article' && published ? { publishedTime: published } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@ann_naser',
      creator: '@ann_naser',
      title,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

/* ---------------- JSON-LD ---------------- */

const person = { '@id': PERSON_ID };

export function breadcrumbs(trail: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, p], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(p),
    })),
  };
}

/** A WebPage node for a route, part of this website, about/by the family Person. */
export function webPage(p: string, name: string, description: string, type = 'WebPage') {
  return {
    '@type': type,
    '@id': `${abs(p)}#webpage`,
    url: abs(p),
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height },
    inLanguage: 'en',
  };
}

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Ann Naser Nabil · The economics',
  alternateName: 'Ann Naser Nabil academic homepage',
  description: websiteInfo.description,
  inLanguage: 'en',
  author: person,
  publisher: person,
  isPartOf: { '@type': 'WebSite', url: 'https://glyphsmith.dev/', name: 'Glyphsmith' },
};

export const graph = (...nodes: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });

/* ---------------- publications, read from the same .bib the page renders ---------------- */

const clean = (v?: string) => (v || '').replace(/[{}]/g, '').trim();

/** "Nabil, Ann Naser and Doe, Jane" -> ["Ann Naser Nabil", "Jane Doe"] (as components/Publications.tsx) */
const authorList = (s: string) =>
  s
    .split(/\s+and\s+/)
    .map((a) => a.trim().split(', ').reverse().join(' ').trim())
    .filter(Boolean);

export interface Pub {
  key: string;
  type: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  status: string;
  url: string;
  doi: string;
  eprint: string;
  note: string;
}

export function parsePubs(bibtex: string): Pub[] {
  return (bibtexParse.toJSON(bibtex) as (BibEntry & { citationKey: string })[]).map((e) => {
    const t = e.entryTags;
    return {
      key: e.citationKey,
      type: e.entryType.toLowerCase(),
      title: clean(t.title),
      authors: authorList(t.author || ''),
      venue: clean(t.journal) || clean(t.booktitle),
      year: clean(t.year),
      status: assayOf(e).pill.label,
      url: clean(t.url),
      doi: clean(t.doi),
      eprint: clean(t.eprint),
      note: clean(t.note),
    };
  });
}

// the two items the family records as datasets (glyphsmith.dev/llms.txt: "Dataset · Paper"), described in
// their own words (BENI Global 10: data/news/beni-global-10-arxiv.mdx; FinFact-BD: its title)
const DATASETS: Record<string, string> = {
  'BENI Global 10': 'A dataset of economic news narratives in 10 languages, 7 language families and 5 regions.',
  'FinFact-BD': 'A benchmark for Bengali financial misinformation detection.',
};
const datasetOf = (title: string) => Object.keys(DATASETS).find((k) => title.startsWith(k));

export function pubLd(p: Pub) {
  const isPosted = p.status === 'Preprint' || p.status === 'Published';
  const identifier = [
    p.eprint && { '@type': 'PropertyValue', propertyID: 'arXiv', value: `arXiv:${p.eprint}` },
    p.doi && { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi },
  ].filter(Boolean);
  const dataset = datasetOf(p.title);
  return {
    '@type': dataset ? 'Dataset' : 'ScholarlyArticle',
    '@id': `${abs('/publications/')}#${p.key}`,
    name: p.title,
    ...(dataset ? { description: DATASETS[dataset] } : {}),
    author: p.authors.map((a) => (a === SITE_NAME ? person : { '@type': 'Person', name: a })),
    ...(p.url ? { url: p.url } : {}),
    ...(p.doi ? { sameAs: p.doi.startsWith('http') ? p.doi : `https://doi.org/${p.doi}` } : {}),
    ...(identifier.length ? { identifier: identifier.length === 1 ? identifier[0] : identifier } : {}),
    ...(isPosted && p.year ? { datePublished: p.year } : {}),
    creativeWorkStatus: p.status,
    ...(p.type === 'inproceedings' && p.venue ? { description: `Presented at the ${p.venue}.` } : {}),
  };
}

/* ---------------- MDX items ---------------- */

/** The links an MDX body carries: [text](https://...) and bare <https://...>. */
export const linksIn = (md: string) => Array.from(md.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g), (m) => m[1]);

/** An MDX body without its leading H1 (the item's title is printed above it). */
export const stripH1 = (md: string) => md.replace(/^#\s+.*\n+/, '').trim();

/** A frontmatter date schema.org accepts as-is: a year, a year-month or a full ISO date. */
export const isDate = (d?: string): d is string => !!d && /^\d{4}(-\d{2}(-\d{2})?)?$/.test(d);
