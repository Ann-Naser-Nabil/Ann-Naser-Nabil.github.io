// llms.txt and llms-full.txt, written at build time from the same data the pages render
// (data/home, data/profile.ts, data/publications, data/news, data/projects), so they never drift.
import fs from 'fs';
import path from 'path';
import bibtex from '@/data/publications/Publications.bib';
import { personalInfo } from '@/data/website.config';
import { education, leadership, professionalExperience, researchExperience, researchFocus, researchInterests, skills } from '@/data/profile';
import { getNews } from '@/app/news/utils';
import { getProjects } from '@/app/projects/utils';
import { HERE } from '@/lib/family';
import { abs, parsePubs, stripH1, SITE_URL, type Pub } from '@/lib/seo';
import type { MDXDataItem } from '@/lib/mdx-utils';

const byDate = (a: MDXDataItem, b: MDXDataItem) => new Date(b.metadata.date || '').getTime() - new Date(a.metadata.date || '').getTime();
const about = () => fs.readFileSync(path.join(process.cwd(), 'data', 'home', 'About.mdx'), 'utf8').trim();

function pubLine(p: Pub, full = false): string {
  const head = p.url ? `[${p.title}](${p.url})` : p.title;
  const where = [p.venue, p.year].filter(Boolean).join(', ');
  const bits = [`${p.status}${where ? ` (${where})` : ''}.`, `Authors: ${p.authors.join(', ')}.`];
  if (p.eprint && !p.venue.includes(p.eprint)) bits.push(`arXiv: ${p.eprint}.`);
  if (p.doi) bits.push(`DOI: ${p.doi}.`);
  if (full && p.note && p.note !== p.status) bits.push(`Note: ${p.note}.`);
  return `- ${head}: ${bits.join(' ')}`;
}

function header(): string {
  return [
    `# ${personalInfo.name} · ${HERE.numeral ? `Chapter ${HERE.numeral} · ` : ''}${HERE.chapterTitle}`,
    '',
    `> ${SITE_URL.replace('https://', '')} is the academic homepage of ${personalInfo.name}, a ${personalInfo.role.charAt(0).toLowerCase()}${personalInfo.role.slice(1)} based in Dhaka, Bangladesh, working on narrative economics, computational social science, Bangla NLP and AI systems. It holds the experience, publications, updates and projects.`,
    '',
    `${HERE.opening} It is one chapter of the Glyphsmith family of sites; the hub, and the best place to start, is https://glyphsmith.dev/ (its own summary: https://glyphsmith.dev/llms.txt). Contact: ann.n.nabil@gmail.com.`,
  ].join('\n');
}

const elsewhere = () =>
  personalInfo.socialMedia
    .filter((s) => s.url.startsWith('http'))
    .map((s) => `- ${s.name}: ${s.url}`)
    .join('\n');

const pages = () =>
  [
    `- [Home](${abs('/')}): About, research focus, selected research, products and recent updates`,
    `- [Experience](${abs('/experience/')}): Research and professional experience, leadership, education and skills`,
    `- [Publications](${abs('/publications/')}): Preprints, conference work and working papers`,
    `- [Updates](${abs('/news/')}): News items`,
    `- [Products & Projects](${abs('/projects/')}): Applied AI systems and open-source tools`,
    `- [CV (PDF)](${SITE_URL}/cv/cv.pdf)`,
  ].join('\n');

export function llmsTxt(): string {
  const pubs = parsePubs(bibtex);
  const news = getNews().sort(byDate);
  const projects = getProjects().sort(byDate);
  return [
    header(),
    '',
    '## Publications and working papers',
    pubs.map((p) => pubLine(p)).join('\n'),
    '',
    '## Updates',
    news.map((n) => `- [${n.metadata.title}](${abs(`/news/${n.slug}/`)}): ${n.metadata.description || ''} (${n.metadata.date})`).join('\n'),
    '',
    '## Products and projects',
    projects.map((p) => `- [${p.metadata.title}](${abs(`/projects/${p.slug}/`)}): ${p.metadata.description || ''}`).join('\n'),
    '',
    '## Pages',
    pages(),
    '',
    '## Elsewhere',
    elsewhere(),
    '',
    '## Optional',
    `- [Full text](${SITE_URL}/llms-full.txt): Experience, publications, every update and every project page as Markdown`,
    '',
  ].join('\n');
}

const expBlock = (items: { title: string; organization?: string; period: string; description?: string }[]) =>
  items
    .map((e) => `- **${e.title}**${e.organization ? `, ${e.organization}` : ''} (${e.period})${e.description ? `. ${e.description}` : ''}`)
    .join('\n');

export function llmsFullTxt(): string {
  const pubs = parsePubs(bibtex);
  const news = getNews().sort(byDate);
  const projects = getProjects().sort(byDate);
  return [
    header(),
    '',
    '## About',
    about(),
    '',
    '## Research focus',
    researchFocus.map((f) => `- **${f.title}.** ${f.description}`).join('\n'),
    '',
    `Research interests: ${researchInterests.join(', ')}.`,
    '',
    '## Experience',
    '### Research experience',
    expBlock(researchExperience),
    '',
    '### Professional experience',
    expBlock(professionalExperience),
    '',
    '### Leadership',
    expBlock(leadership),
    '',
    '### Education',
    education.map((e) => `- **${e.degree}**, ${e.institution} (${e.period})`).join('\n'),
    '',
    '### Technical skills',
    skills.map((s) => `- ${s.category}: ${s.items.join(', ')}`).join('\n'),
    '',
    '## Publications and working papers',
    pubs.map((p) => pubLine(p, true)).join('\n'),
    '',
    '## Updates',
    news
      .map((n) => [`### ${n.metadata.title}`, `${n.metadata.date} · ${abs(`/news/${n.slug}/`)}`, '', stripH1(n.content)].join('\n'))
      .join('\n\n'),
    '',
    '## Products and projects',
    projects
      .map((p) =>
        [`### ${p.metadata.title}`, `${p.metadata.date} · ${abs(`/projects/${p.slug}/`)}`, '', p.metadata.description || '', '', stripH1(p.content).replace(/^## /gm, '#### ')].join('\n'),
      )
      .join('\n\n'),
    '',
    '## Pages',
    pages(),
    '',
    '## Elsewhere',
    elsewhere(),
    '',
  ].join('\n');
}
