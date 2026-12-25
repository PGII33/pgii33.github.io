export type Taille = 'grande' | 'large' | 'petite' | 'entiere';

/**
 * Tailles des cases pour que n projets remplissent la grille sans trou.
 * Par quatre : une grande, deux petites, une large ; un groupe sur deux est retourné.
 */
export function tailles(n: number): Taille[] {
  const groupes: Taille[][] = [
    ['grande', 'petite', 'petite', 'large'],
    ['petite', 'petite', 'grande', 'large'],
  ];
  const sortie = Array.from({ length: Math.floor(n / 4) }, (_, i) => groupes[i % 2]).flat();
  const reste: Taille[][] = [[], ['entiere'], ['large', 'large'], ['grande', 'large', 'large']];
  return [...sortie, ...reste[n % 4]];
}
