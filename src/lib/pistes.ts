/** [début en s, hauteur MIDI, durée en s] */
export type Note = [debut: number, hauteur: number, longueur: number];

export interface Morceau {
  id: string;
  titre: string;
  src: string;
  duree: number;
  notes: Note[];
}

// Notes relevées automatiquement sur les enregistrements (voir AGENTS.md)
const fichiers = import.meta.glob<Note[]>('../data/notes/*.json', { eager: true, import: 'default' });

export const notesDe = (id: string): Note[] => fichiers[`../data/notes/${id}.json`] ?? [];
