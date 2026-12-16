// Assay marks (docs/family-redesign.md 7.3): each publication is stamped by kind, read from its BibTeX entry.
// Shapes follow the forge hallmarks (forge spec 4.2): oval = preprint, shield = peer-reviewed journal,
// octagon = presented at a conference, plate = working paper (drawn cold: not yet assayed).
import { heatOf, type Heat } from '@/lib/heat';

export type AssayKind = 'preprint' | 'journal' | 'presented' | 'working';

export interface BibEntry {
  entryType: string;
  entryTags: Record<string, string | undefined>;
}

const clean = (v?: string) => (v || '').replace(/[{}]/g, '').trim();

export const KIND_LABEL: Record<AssayKind, string> = {
  preprint: 'preprint',
  journal: 'peer-reviewed',
  presented: 'presented',
  working: 'working paper',
};

/** Short code for a venue: the parenthesised acronym + 2-digit year ("SAEC 2024" -> "SAEC 24"), else initials. */
function venueCode(venue: string, year?: string): string {
  const paren = venue.match(/\(([^)]+)\)/)?.[1] || '';
  const acr = (paren.match(/[A-Z][A-Za-z&-]*[A-Z]/) || [])[0] || paren.split(/\s+/)[0] || '';
  const yy = (paren.match(/\b(?:19|20)(\d\d)\b/) || [])[1] || (year || '').slice(-2);
  if (acr) return `${acr.slice(0, 6)}${yy ? ` ${yy}` : ''}`;
  const initials = venue
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join('')
    .slice(0, 4);
  return initials || 'J';
}

export interface Assay {
  kind: AssayKind;
  code: string;
  pill: { label: string; heat: Heat };
}

/** Everything comes from the .bib: entry type, journal/booktitle, eprint/archivePrefix, note/howpublished. */
export function assayOf(e: BibEntry): Assay {
  const t = e.entryType.toLowerCase();
  const tags = e.entryTags;
  const journal = clean(tags.journal);
  const status = clean(tags.note) || clean(tags.howpublished);
  const archive = `${clean(tags.archiveprefix)} ${clean(tags.eprint) ? 'arxiv' : ''} ${journal}`;

  let kind: AssayKind;
  let code: string;
  if (/arxiv/i.test(archive)) {
    kind = 'preprint';
    code = 'arXiv';
  } else if (/ssrn/i.test(archive)) {
    kind = 'preprint';
    code = 'SSRN';
  } else if (['misc', 'unpublished', 'techreport'].includes(t) || /working paper/i.test(`${status} ${journal}`)) {
    kind = 'working';
    code = 'WP';
  } else if (t === 'inproceedings' || t === 'conference') {
    kind = 'presented';
    code = venueCode(clean(tags.booktitle), clean(tags.year));
  } else {
    kind = 'journal';
    code = venueCode(journal, clean(tags.year));
  }

  const derived: Record<AssayKind, { label: string; heat: Heat }> = {
    preprint: { label: 'Preprint', heat: 'forged' },
    journal: { label: 'Published', heat: 'forged' },
    presented: { label: 'Presented', heat: 'forged' },
    working: { label: 'Working paper', heat: 'heating' },
  };
  const statusHeat = heatOf(status);
  // a status that reads as in progress / under review overrides the derived state
  const pill =
    statusHeat && statusHeat !== 'forged'
      ? { label: /under review/i.test(status) ? 'Under review' : status, heat: statusHeat }
      : derived[kind];
  return { kind, code, pill };
}

const S = 56;
const C = 12;
export function shapePath(kind: AssayKind): string {
  switch (kind) {
    case 'journal':
      return `M2 2H${S - 2}V30Q${S - 2} 48 ${S / 2} ${S - 2}Q2 48 2 30Z`;
    case 'presented':
      return `M${C} 2H${S - C}L${S - 2} ${C}V${S - C}L${S - C} ${S - 2}H${C}L2 ${S - C}V${C}Z`;
    case 'working':
      return `M${C} 2H${S - 2}V${S - C}L${S - C} ${S - 2}H2V${C}Z`;
    default:
      return '';
  }
}

function Shape({ kind, className }: { kind: AssayKind; className: string }) {
  return kind === 'preprint' ? (
    <ellipse className={className} cx={S / 2} cy={S / 2} rx={S / 2 - 2} ry={S / 2 - 8} />
  ) : (
    <path className={className} d={shapePath(kind)} />
  );
}

/** 44x44 struck cartouche; working papers stay hollow and cold. Codes longer than 4 letters set on two lines. */
export default function AssayMark({ assay }: { assay: Assay }) {
  const { kind, code } = assay;
  const lines = code.length > 5 && code.includes(' ') ? code.split(' ') : [code];
  const cy = kind === 'journal' ? S / 2 - 3 : S / 2;
  const struck = kind !== 'working';
  const text = (cls: string, dy = 0) =>
    lines.map((l, i) => (
      <text key={i} className={cls} x={S / 2} y={cy + dy + (i - (lines.length - 1) / 2) * 14}>
        {l}
      </text>
    ));
  return (
    <svg className={`assay ${struck ? '' : 'is-cold'}`} viewBox={`0 0 ${S} ${S}`} role='img' aria-label={`${KIND_LABEL[kind]}: ${code}`}>
      <Shape kind={kind} className='assay__field' />
      {struck && <g transform='translate(0 1.2)'><Shape kind={kind} className='assay__sunk' /></g>}
      {struck && text('assay__code assay__shade', -1)}
      {text('assay__code')}
    </svg>
  );
}

/** The shape key under the publications title. */
export function AssayKey() {
  const order: AssayKind[] = ['preprint', 'journal', 'presented', 'working'];
  return (
    <ul className='assay-key t-label' aria-label='Assay mark key'>
      {order.map((k) => (
        <li key={k}>
          <svg viewBox={`0 0 ${S} ${S}`} aria-hidden='true' className={`assay-key__s ${k === 'working' ? 'is-cold' : ''}`}>
            <Shape kind={k} className='assay__field' />
          </svg>
          {KIND_LABEL[k]}
        </li>
      ))}
    </ul>
  );
}
