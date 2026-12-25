import type { CollectionEntry } from 'astro:content';

type Projet = CollectionEntry<'projets'>;

export const DOMAINES = [
  { id: 'optimisation', nom: 'Optimisation', court: 'Optimisation' },
  { id: 'jeux', nom: 'Jeux vidéo', court: 'Jeux vidéo' },
  { id: 'logiciel', nom: 'Web, logiciels et données', court: 'Web et logiciels' },
] as const;

export const CONTEXTES = { pro: 'Professionnel', academique: 'Universitaire', independant: 'Personnel' } as const;

export const parOrdre = (a: Projet, b: Projet) => a.data.ordre - b.data.ordre;

type Lien = Projet['data']['liens'][number];

const LIBELLES = { jouer: 'Jouer en ligne', site: 'Ouvrir le site', telecharger: 'Télécharger', code: 'Voir le code' };
const ACCES = { prive: 'Code (dépôt privé)', connexion: 'Code (connexion requise)' };

export const libelleLien = (l: Lien) => l.label ?? (l.acces === 'public' ? LIBELLES[l.type] : ACCES[l.acces]);
