// Shared family status -> heat mapping (docs/family-redesign.md 1.3a). Same regex on every site.
export type Heat = 'cold' | 'heating' | 'forged';

const HEATING = /in (progress|development|revision)|prepar(ing|ation)|draft|prototyp|building|wip|under review|submitted/i;
const COLD = /archiv|retired|deprecated|planning|planned|upcoming|idea/i;

export function heatOf(status?: string | null): Heat | null {
  if (!status) return null;
  if (HEATING.test(status)) return 'heating';
  if (COLD.test(status)) return 'cold';
  return 'forged';
}
