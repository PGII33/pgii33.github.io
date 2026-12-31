// Un seul son pour tout le site : il continue quand on change de page.
// La page peut montrer un lecteur (src/components/Lecteur.astro) ; les boutons
// [data-choisir="id"] y lancent un morceau précis. Si elle ne montre pas le morceau
// en cours, src/components/MiniLecteur.astro prend le relais.
import type { Morceau } from '../lib/pistes';
import { aChaquePage } from './page';

interface Vue {
  racine: HTMLElement;
  morceaux: Morceau[];
  /** Le morceau montré : celui en cours s'il est dans la liste */
  affiche: Morceau;
  position: HTMLInputElement | null;
  touches: Map<number, HTMLElement>;
  allumees: Set<number>;
  choix: HTMLElement[];
}

const audio = new Audio();
audio.preload = 'none';
let courant: Morceau | null = null;
// Les morceaux qui s'enchaînent
let file: Morceau[] = [];
let vue: Vue | null = null;
// Position demandée avant que le fichier soit prêt
let attente: number | null = null;
let message = '';
let miniOuvert = false;

// Gardé d'une page à l'autre (transition:persist)
const mini = document.querySelector<HTMLElement>('[data-mini]')!;
const dansMini = (s: string) => mini.querySelector<HTMLElement>(s)!;

const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const enCours = (m: Morceau) => m.id === courant?.id;
const montre = () => !!vue && enCours(vue.affiche);
const temps = () => attente ?? audio.currentTime;

function ecrire(el: Element | null | undefined, texte: string) {
  if (el && el.textContent !== texte) el.textContent = texte;
}

function etat(texte: string) {
  message = texte;
  ecrire(vue?.racine.querySelector('[data-etat]'), montre() ? texte : '');
  ecrire(dansMini('[data-etat]'), montre() ? '' : texte);
}

function afficher() {
  if (courant) ecrire(dansMini('[data-temps]'), `${minutes(temps())} / ${minutes(courant.duree)}`);
  if (!vue) return;
  const { affiche, position, touches, allumees, racine } = vue;
  // Au repos, le clavier montre le premier accord
  const t = montre() ? temps() : 0;
  if (position) {
    position.max = String(affiche.duree);
    position.value = String(t);
    position.style.setProperty('--p', String(Math.min(1, t / affiche.duree)));
    position.setAttribute('aria-valuetext', `${minutes(t)} sur ${minutes(affiche.duree)}`);
  }
  ecrire(racine.querySelector('[data-temps]'), `${minutes(t)} / ${minutes(affiche.duree)}`);

  // Une note très courte reste allumée assez longtemps pour se voir
  const jouees = new Set(affiche.notes.filter(([d, , l]) => d <= t && t < d + Math.max(0.12, l - 0.05)).map((n) => n[1]));
  allumees.forEach((n) => jouees.has(n) || touches.get(n)?.removeAttribute('data-jouee'));
  jouees.forEach((n) => allumees.has(n) || touches.get(n)?.setAttribute('data-jouee', ''));
  vue.allumees = jouees;
}

function marquer() {
  const joue = !audio.paused;
  const action = (actif: boolean, m: Morceau) => `${actif ? 'Mettre en pause' : 'Lire'} ${m.titre}`;

  mini.hidden = !courant || montre() || !miniOuvert;
  if (courant) {
    ecrire(dansMini('[data-titre]'), courant.titre);
    mini.toggleAttribute('data-joue', joue);
    dansMini('[data-lire]').setAttribute('aria-label', action(joue, courant));
  }

  if (!vue) return;
  const actif = joue && montre();
  vue.racine.toggleAttribute('data-joue', actif);
  ecrire(vue.racine.querySelector('[data-titre]'), vue.affiche.titre);
  vue.racine.querySelector('[data-lire]')!.setAttribute('aria-label', action(actif, vue.affiche));
  for (const b of vue.choix) {
    const m = vue.morceaux.find((x) => x.id === b.dataset.choisir)!;
    b.toggleAttribute('data-joue', joue && enCours(m));
    b.closest('[data-piste]')?.toggleAttribute('data-courante', enCours(m));
    b.setAttribute('aria-label', action(joue && enCours(m), m));
  }
}

function aller(t: number) {
  if (audio.readyState >= 1) audio.currentTime = t;
  else attente = t;
  afficher();
}

function choisir(m: Morceau) {
  courant = m;
  audio.src = m.src;
  attente = 0;
  if (vue) vue.affiche = vue.morceaux.find(enCours) ?? vue.affiche;
  etat('');
  marquer();
  afficher();
}

function lire() {
  if (audio.error) {
    attente = temps();
    audio.load();
  }
  miniOuvert = true;
  etat(audio.readyState >= 3 ? '' : 'Chargement…');
  // Un changement de morceau interrompt la lecture précédente : sans gravité.
  // Les vraies pannes passent par l'événement « error ».
  audio.play().catch((e: DOMException) => {
    if (e.name === 'NotAllowedError') etat('Lecture bloquée par le navigateur. Appuyez sur lecture.');
  });
}

function basculer() {
  if (audio.paused || audio.error) lire();
  else audio.pause();
}

/** Lance un morceau de la page, ou le met en pause s'il est en cours */
function lancer(v: Vue, m: Morceau) {
  if (enCours(m)) return basculer();
  file = v.morceaux;
  choisir(m);
  lire();
}

function voisin(liste: Morceau[], depuis: Morceau, pas: number) {
  file = liste;
  const i = liste.findIndex((m) => m.id === depuis.id);
  choisir(liste[(i + pas + liste.length) % liste.length]);
  lire();
}

function ouvrirVue(racine: HTMLElement): Vue {
  const morceaux: Morceau[] = JSON.parse(racine.querySelector('[data-morceaux]')!.textContent!);
  const v: Vue = {
    racine,
    morceaux,
    affiche: morceaux.find(enCours) ?? morceaux[0],
    position: racine.querySelector<HTMLInputElement>('[data-position]'),
    touches: new Map([...racine.querySelectorAll<HTMLElement>('[data-touche]')].map((t) => [Number(t.dataset.touche), t])),
    allumees: new Set(),
    choix: [...document.querySelectorAll<HTMLElement>('[data-choisir]')],
  };
  racine.querySelector('[data-lire]')!.addEventListener('click', () => lancer(v, v.affiche));
  racine.querySelector('[data-precedent]')?.addEventListener('click', () =>
    enCours(v.affiche) && audio.currentTime > 3 ? aller(0) : voisin(v.morceaux, v.affiche, -1)
  );
  racine.querySelector('[data-suivant]')?.addEventListener('click', () => voisin(v.morceaux, v.affiche, 1));
  v.position?.addEventListener('input', () => {
    const t = Number(v.position!.value);
    if (!enCours(v.affiche)) {
      const jouait = !audio.paused;
      file = v.morceaux;
      choisir(v.affiche);
      if (jouait) lire();
    }
    aller(t);
  });
  for (const b of v.choix) {
    b.addEventListener('click', () => lancer(v, morceaux.find((x) => x.id === b.dataset.choisir)!));
  }
  return v;
}

aChaquePage(() => {
  const racine = document.querySelector<HTMLElement>('[data-lecteur]');
  vue = racine && ouvrirVue(racine);
  // Une page plus complète prolonge la lecture avec les morceaux suivants
  if (vue && montre() && vue.morceaux.length > file.length) file = vue.morceaux;
  // En pause, le mini-lecteur ne suit pas
  miniOuvert = !audio.paused;
  etat(message);
  marquer();
  afficher();
});

dansMini('[data-lire]').addEventListener('click', basculer);
dansMini('[data-fermer]').addEventListener('click', () => {
  audio.pause();
  miniOuvert = false;
  marquer();
  document.getElementById('contenu')!.focus({ preventScroll: true });
});

audio.addEventListener('loadedmetadata', () => {
  if (attente !== null) audio.currentTime = attente;
  attente = null;
});
audio.addEventListener('play', marquer);
audio.addEventListener('pause', marquer);
audio.addEventListener('waiting', () => etat('Chargement…'));
audio.addEventListener('error', () => {
  marquer();
  etat('Lecture impossible. Vérifiez la connexion, puis réessayez.');
});
audio.addEventListener('ended', () => {
  if (courant!.id !== file.at(-1)!.id) return voisin(file, courant!, 1);
  miniOuvert = false;
  aller(0);
  marquer();
});

// Les touches suivent le son à chaque image
let image = 0;
const suivre = () => {
  if (attente === null) afficher();
  if (!audio.paused) image = requestAnimationFrame(suivre);
};
audio.addEventListener('playing', () => {
  etat('');
  cancelAnimationFrame(image);
  suivre();
});

// Sur « Retour », le navigateur peut restaurer une ancienne position
addEventListener('pageshow', afficher);
