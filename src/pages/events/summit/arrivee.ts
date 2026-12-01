import { useEffect, type RefObject } from 'react';
import { prefersReducedMotion } from '../../../lib/reducedMotion';

/** Un bloc est « arrivé » quand il entre dans les 88 premiers % de la hauteur de l'écran */
const PART_VUE = 0.88;

/**
 * Entrées de la fiche Summit (lot 14, étape 4), une seule fois, comme sur /accueil : un bloc [data-sm-arrivee] encore
 * sous l'écran reçoit .sm-attend (ses lignes de titre attendent, la pièce n'est pas dessinée), puis .sm-vu à son
 * arrivée (summit.css). Un bloc déjà à l'écran au chargement ne bouge pas. Mouvement réduit : rien de tout cela.
 * Bouton pause : summit.css affiche tout directement.
 */
export function useArrivee(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) return;
    const cibles = Array.from(el.querySelectorAll<HTMLElement>('[data-sm-arrivee]'));
    const relevees = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect: b, rootBounds } of entries) {
          if (!relevees.has(target)) {
            // Premier relevé : visible à l'écran (même tout en bas), le bloc reste en place ; plus bas, il attend
            relevees.add(target);
            const hauteurEcran = rootBounds ? rootBounds.height / PART_VUE : window.innerHeight;
            if (isIntersecting || b.top < hauteurEcran) {
              io.unobserve(target);
              continue;
            }
            target.classList.add('sm-attend');
          } else if (isIntersecting) {
            target.classList.replace('sm-attend', 'sm-vu');
            io.unobserve(target);
          }
        }
      },
      { rootMargin: `0px 0px -${Math.round((1 - PART_VUE) * 100)}% 0px` }
    );
    cibles.forEach((cible) => io.observe(cible));
    return () => {
      io.disconnect();
      cibles.forEach((cible) => cible.classList.remove('sm-attend', 'sm-vu'));
    };
  }, [root]);
}
