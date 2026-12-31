// Bouton de thème de l'en-tête. Le premier affichage est réglé par BaseLayout.astro.
import { aChaquePage, fondre } from './page';

const racine = document.documentElement;
const appareil = matchMedia('(prefers-color-scheme: dark)');
const estSombre = () => racine.dataset.theme === 'dark';

// Le choix du visiteur, sinon le réglage de son appareil
function voulu() {
  let choix: string | null = null;
  try {
    choix = localStorage.getItem('theme');
  } catch {}
  return choix ? choix === 'dark' : appareil.matches;
}

function appliquer(sombre: boolean, doc = document) {
  if (sombre) doc.documentElement.dataset.theme = 'dark';
  else delete doc.documentElement.dataset.theme;
  doc.querySelector<HTMLMetaElement>('[name=theme-color]')!.content = sombre ? '#10121e' : '#dfe3f3';
  doc.querySelector('[data-changer-theme]')!.setAttribute('aria-pressed', String(sombre));
}

aChaquePage(() => {
  document.querySelector('[data-changer-theme]')!.addEventListener('click', () => {
    const sombre = !estSombre();
    fondre(() => appliquer(sombre));
    // Navigation privée ou stockage bloqué : le choix vaut jusqu'au prochain chargement
    try {
      localStorage.setItem('theme', sombre ? 'dark' : 'light');
    } catch {}
  });
});

appliquer(estSombre());
// La page suivante arrive en clair : elle prend le thème avant d'être affichée
document.addEventListener('astro:before-swap', (e) => appliquer(estSombre(), e.newDocument));
appareil.addEventListener('change', () => appliquer(voulu()));
// Changé dans un autre onglet
addEventListener('storage', () => appliquer(voulu()));
// Page restaurée par « Retour »
addEventListener('pageshow', (e) => e.persisted && appliquer(voulu()));
