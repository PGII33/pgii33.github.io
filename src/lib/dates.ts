const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

interface DateLue {
  annee: number;
  mois?: number;
}

/** Lit "AAAA", "MM/AAAA" ou "JJ/MM/AAAA". Rend null pour un statut comme "En cours". */
export function lire(texte?: string): DateLue | null {
  const m = texte?.match(/^(?:(?:\d{1,2}\/)?(\d{1,2})\/)?(\d{4})$/);
  return m ? { annee: Number(m[2]), mois: m[1] ? Number(m[1]) : undefined } : null;
}

const ecrire = (d: DateLue) => (d.mois ? `${MOIS[d.mois - 1]} ${d.annee}` : `${d.annee}`);

/** "janv. 2025", "févr. à juin 2024", "sept. 2024 à avr. 2025", "2026, en cours" */
export function periode(debut: string, fin?: string): string {
  const a = lire(debut);
  const b = lire(fin);
  if (!a) return debut;
  if (!b) return `depuis ${ecrire(a)}${fin && fin !== 'En cours' ? `, ${fin.toLowerCase()}` : ''}`;
  if (a.annee === b.annee && a.mois === b.mois) return ecrire(b);
  if (a.annee === b.annee && a.mois) return `${MOIS[a.mois - 1]} à ${ecrire(b)}`;
  return `${ecrire(a)} à ${ecrire(b)}`;
}

/** Position dans le temps, en années décimales. Une date en cours vaut aujourd'hui. */
export function position(texte?: string): number {
  const jma = texte?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (jma) return Number(jma[3]) + (Number(jma[2]) - 1 + (Number(jma[1]) - 1) / 31) / 12;
  const d = lire(texte);
  if (d) return d.annee + (d.mois ? (d.mois - 1) / 12 : 0);
  const j = new Date();
  return j.getFullYear() + (j.getMonth() + j.getDate() / 31) / 12;
}

export const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
