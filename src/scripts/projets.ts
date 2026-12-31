// Les filtres de la page Projets, et le retour des fiches vers la liste filtrée.
import { tailles } from '../lib/tuiles';
import { aChaquePage, fondre } from './page';

let relire = () => {};

aChaquePage(() => {
  relire = () => {};
  const form = document.querySelector<HTMLFormElement>('[data-filtres]')!;
  if (!form) return;
  const tuiles = [...document.querySelectorAll<HTMLElement>('[data-projet]')];
  const compte = document.querySelector('[data-compte]')!;
  const vide = document.querySelector<HTMLElement>('[data-vide]')!;

  function appliquer() {
    const f = new FormData(form);
    const domaine = f.get('domaine');
    const contexte = f.get('contexte');
    const gardes = tuiles.filter((t) => {
      const garde = (!domaine || t.dataset.domaine === domaine) && (!contexte || t.dataset.contexte === contexte);
      t.hidden = !garde;
      return garde;
    });
    const total = gardes.length;
    // La grille se recompose pour rester pleine
    tailles(total).forEach((taille, i) => (gardes[i].dataset.taille = taille));
    compte.textContent = total > 1 ? `${total} projets` : `${total} projet`;
    vide.hidden = total > 0;
    const url = new URL(location.href);
    for (const [cle, v] of [['domaine', domaine], ['contexte', contexte]] as const) {
      if (v) url.searchParams.set(cle, String(v));
      else url.searchParams.delete(cle);
    }
    history.replaceState(history.state, '', url);
    // Les fiches y lisent où revenir
    try {
      sessionStorage.setItem('liste-projets', url.search);
    } catch {}
  }

  function depuisUrl() {
    const q = new URLSearchParams(location.search);
    for (const nom of ['domaine', 'contexte']) {
      const boutons = [...form.querySelectorAll<HTMLInputElement>(`[name="${nom}"]`)];
      (boutons.find((b) => b.value === q.get(nom)) ?? boutons[0]).checked = true;
    }
    appliquer();
  }

  // Les cases gardées glissent vers leur nouvelle place
  let tour = 0;
  function filtrer() {
    const ce = ++tour;
    tuiles.forEach((t) => (t.style.viewTransitionName = `tuile-${t.dataset.projet}`));
    fondre(appliquer, () => {
      if (ce === tour) tuiles.forEach((t) => (t.style.viewTransitionName = ''));
    });
  }

  form.addEventListener('change', filtrer);
  document.querySelector('[data-raz]')!.addEventListener('click', () => {
    form.reset();
    filtrer();
    form.querySelector('input')!.focus();
  });
  depuisUrl();
  relire = depuisUrl;
});
// pageshow passe après la restauration des champs par le navigateur
addEventListener('pageshow', () => relire());

// Revient à la liste telle qu'elle était filtrée
aChaquePage(() => {
  const retour = document.querySelector<HTMLAnchorElement>('[data-retour]');
  try {
    const filtre = sessionStorage.getItem('liste-projets');
    if (retour && filtre) retour.search = filtre;
  } catch {}
});
