// Pilote src/components/Lecteur.astro : un son, un clavier. Les boutons
// [data-choisir="id"] de la page lancent un morceau précis.
import type { Morceau } from '../lib/pistes';

const racine = document.querySelector<HTMLElement>('[data-lecteur]')!;
const trouver = <T extends HTMLElement>(s: string) => racine.querySelector<T>(s);
const morceaux: Morceau[] = JSON.parse(trouver('[data-morceaux]')!.textContent!);
const position = trouver<HTMLInputElement>('[data-position]');
const boutonLire = trouver('[data-lire]')!;
const choix = [...document.querySelectorAll<HTMLElement>('[data-choisir]')];
const touches = new Map([...racine.querySelectorAll<HTMLElement>('[data-touche]')].map((t) => [Number(t.dataset.touche), t]));

const audio = new Audio();
audio.preload = 'none';
let courant = morceaux[0];
// Position demandée avant que le fichier soit prêt
let attente: number | null = null;
let allumees = new Set<number>();

const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const etat = (texte: string) => {
  const el = trouver('[data-etat]')!;
  if (el.textContent !== texte) el.textContent = texte;
};

function afficher(t: number) {
  if (position) {
    position.value = String(t);
    position.style.setProperty('--p', String(Math.min(1, t / courant.duree)));
    position.setAttribute('aria-valuetext', `${minutes(t)} sur ${minutes(courant.duree)}`);
  }
  const temps = trouver('[data-temps]');
  const texte = `${minutes(t)} / ${minutes(courant.duree)}`;
  if (temps && temps.textContent !== texte) temps.textContent = texte;

  // Une note très courte reste allumée assez longtemps pour se voir
  const jouees = new Set(courant.notes.filter(([d, , l]) => d <= t && t < d + Math.max(0.12, l - 0.05)).map((n) => n[1]));
  allumees.forEach((n) => jouees.has(n) || touches.get(n)?.removeAttribute('data-jouee'));
  jouees.forEach((n) => allumees.has(n) || touches.get(n)?.setAttribute('data-jouee', ''));
  allumees = jouees;
}

function marquer() {
  const joue = !audio.paused;
  racine.toggleAttribute('data-joue', joue);
  boutonLire.setAttribute('aria-label', `${joue ? 'Mettre en pause' : 'Lire'} ${courant.titre}`);
  for (const b of choix) {
    const m = morceaux.find((x) => x.id === b.dataset.choisir)!;
    const actif = m === courant && joue;
    b.toggleAttribute('data-joue', actif);
    b.closest('[data-piste]')?.toggleAttribute('data-courante', m === courant && !!audio.src);
    b.setAttribute('aria-label', `${actif ? 'Mettre en pause' : 'Lire'} ${m.titre}`);
  }
}

function aller(t: number) {
  if (audio.readyState >= 1) audio.currentTime = t;
  else attente = t;
  afficher(t);
}

function choisir(m: Morceau) {
  courant = m;
  audio.src = m.src;
  const titre = trouver('[data-titre]');
  if (titre) titre.textContent = m.titre;
  if (position) position.max = String(m.duree);
  aller(0);
}

function lire() {
  if (!audio.src) audio.src = courant.src;
  if (audio.error) {
    attente = audio.currentTime;
    audio.load();
  }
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

function voisin(pas: number) {
  choisir(morceaux[(morceaux.indexOf(courant) + pas + morceaux.length) % morceaux.length]);
  lire();
}

boutonLire.addEventListener('click', basculer);
trouver('[data-precedent]')?.addEventListener('click', () => (audio.currentTime > 3 ? aller(0) : voisin(-1)));
trouver('[data-suivant]')?.addEventListener('click', () => voisin(1));
position?.addEventListener('input', () => aller(Number(position.value)));
for (const b of choix) {
  b.addEventListener('click', () => {
    const m = morceaux.find((x) => x.id === b.dataset.choisir)!;
    if (m === courant) return basculer();
    choisir(m);
    lire();
  });
}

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
  if (courant === morceaux.at(-1)) aller(0);
  else voisin(1);
});

// Les touches suivent le son à chaque image
let image = 0;
const suivre = () => {
  if (attente === null) afficher(audio.currentTime);
  if (!audio.paused) image = requestAnimationFrame(suivre);
};
audio.addEventListener('playing', () => {
  etat('');
  cancelAnimationFrame(image);
  suivre();
});

// Au repos, le clavier montre le premier accord. Sur « Retour », le navigateur
// peut restaurer une ancienne position.
addEventListener('pageshow', () => afficher(audio.src ? audio.currentTime : 0));
