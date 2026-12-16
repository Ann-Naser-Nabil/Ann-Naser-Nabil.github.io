import { GLYPH_PATH } from '@/lib/glyph';

/** The Glyphsmith S, decorative (its link carries the label). */
export default function Glyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 413.5 258' aria-hidden='true' focusable='false'>
      <path d={GLYPH_PATH} />
    </svg>
  );
}
