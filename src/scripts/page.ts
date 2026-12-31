// La navigation (ClientRouter) remplace le contenu sans recharger : les modules
// ne s'exécutent qu'une fois. Ce qui touche au contenu passe par aChaquePage.

/** Lance fn maintenant, puis à chaque changement de page, avant le premier affichage. */
export function aChaquePage(fn: () => void) {
  fn();
  document.addEventListener('astro:after-swap', fn);
}

const reduit = matchMedia('(prefers-reduced-motion: reduce)');
export const animer = () => !reduit.matches;

/** Applique un changement en fondu, d'un coup si le navigateur ou le visiteur n'en veut pas. */
export function fondre(changer: () => void, fini = () => {}) {
  if (!document.startViewTransition || !animer()) {
    changer();
    return fini();
  }
  const transition = document.startViewTransition(changer);
  // Interrompue par une autre : le changement a lieu quand même
  transition.ready.catch(() => {});
  transition.finished.then(fini, fini);
}
