// Agrandit les images d'une fiche (src/components/Galerie.astro).
// Sans JavaScript, chaque vignette ouvre simplement l'image.
import { aChaquePage, animer } from './page';

aChaquePage(() => {
  const liens = [...document.querySelectorAll<HTMLAnchorElement>('[data-agrandir]')];
  const dialogue = document.querySelector('dialog')!;
  if (!dialogue) return;
  const image = dialogue.querySelector('img')!;
  const legende = dialogue.querySelector('p')!;
  const original = dialogue.querySelector<HTMLAnchorElement>('[data-original]')!;
  const pas = dialogue.querySelectorAll<HTMLButtonElement>('[data-pas]');
  let i = 0;

  function montrer(n: number) {
    const sens = n - i;
    i = (n + liens.length) % liens.length;
    const { href, dataset } = liens[i];
    image.src = href;
    image.alt = dataset.alt!;
    // L'image arrive du côté demandé, une fois prête
    if (animer()) {
      const arriver = () => image.animate({ opacity: [0, 1], translate: [`${Math.sign(sens) * 32}px`, '0'] }, { duration: 260, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      image.decode().then(arriver, () => {});
    }
    original.href = href;
    legende.textContent = liens.length > 1 ? `${dataset.alt} (${i + 1} sur ${liens.length})` : dataset.alt!;
  }

  liens.forEach((lien, n) =>
    lien.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      i = n;
      montrer(n);
      dialogue.showModal();
      document.documentElement.style.overflow = 'hidden';
    })
  );
  pas.forEach((b) => {
    b.hidden = liens.length < 2;
    b.addEventListener('click', () => montrer(i + Number(b.dataset.pas)));
  });
  dialogue.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    liens[i].focus();
  });
  dialogue.addEventListener('keydown', (e) => {
    if (liens.length < 2) return;
    if (e.key === 'ArrowLeft') montrer(i - 1);
    if (e.key === 'ArrowRight') montrer(i + 1);
  });
  dialogue.addEventListener('click', (e) => {
    if ((e.target as Element).matches('dialog, .scene')) dialogue.close();
  });

  // Balayage au doigt, sauf pendant un zoom
  let depart: number | null = null;
  dialogue.addEventListener('touchstart', (e) => {
    depart = e.touches.length === 1 && (visualViewport?.scale ?? 1) === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  dialogue.addEventListener('touchend', (e) => {
    if (depart === null || liens.length < 2) return;
    const d = e.changedTouches[0].clientX - depart;
    if (Math.abs(d) > 50) montrer(i + (d < 0 ? 1 : -1));
  });
});
