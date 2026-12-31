// Entre deux pages, l'image d'un projet passe de sa case à sa fiche (et retour),
// et le lecteur glisse de sa case à l'autre. Le reste du mouvement est dans global.css.
import { animer } from './page';

const fiche = (chemin: string) => /^\/projets\/[^/]+\/$/.test(chemin);
const premiere = (doc: Document) => doc.querySelector<HTMLElement>('[data-premiere]');
const lecteur = (doc: Document) => doc.querySelector<HTMLElement>('[data-lecteur]');
const tuile = (doc: Document, chemin: string) =>
  [...doc.querySelectorAll<HTMLElement>('[data-tuile-projet]')].find((t) => !t.hidden && t.dataset.tuileProjet === chemin);

type Paire = { nom: string; trouver: (doc: Document) => HTMLElement | null | undefined };
let nommes: HTMLElement[] = [];
let arrivees: Paire[] = [];

function effacer() {
  nommes.forEach((el) => (el.style.viewTransitionName = ''));
  nommes = [];
}

// Un élément hors de l'écran traverserait toute la page
function nommer(el: HTMLElement | null | undefined, nom: string) {
  if (!el) return false;
  const { top, bottom } = el.getBoundingClientRect();
  if (bottom <= 0 || top >= innerHeight) return false;
  el.style.viewTransitionName = nom;
  nommes.push(el);
  return true;
}

document.addEventListener('astro:before-preparation', (e) => {
  document.addEventListener(
    'astro:after-preparation',
    () => {
      effacer();
      arrivees = [];
      const vers = e.to.pathname;
      const de = e.from.pathname;
      if (!animer() || vers === de || !e.newDocument) return;
      const depart = (nom: string, el: HTMLElement | null | undefined, trouver: Paire['trouver']) => {
        if (trouver(e.newDocument) && nommer(el, nom)) arrivees.push({ nom, trouver });
      };
      if (fiche(vers) && tuile(document, vers)) depart('projet', tuile(document, vers), premiere);
      else if (fiche(de)) depart('projet', premiere(document), (doc) => tuile(doc, de));
      depart('lecteur', lecteur(document), lecteur);
    },
    { once: true }
  );
});

document.addEventListener('astro:before-swap', (e) => {
  e.viewTransition.finished.then(effacer, effacer);
});
document.addEventListener('astro:after-swap', () => {
  arrivees.forEach(({ nom, trouver }) => nommer(trouver(document), nom));
  arrivees = [];
});
