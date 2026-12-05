import { useEffect, useRef, useState, type RefObject } from 'react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { gsap, ScrollTrigger, useGSAP, MQ, GSAP_EASE } from '../../../lib/gsap';
import { requestScrollRefresh } from '../../../lib/afterFirstDisplay';
import { scrollToPosition } from '../../../lib/scroll';
import { PORTE_FERMEE, PORTE_OUVERTE } from './dessin';

// Plugin de cette section seulement : ce fichier est chargé à part, quand la section approche (Boite.tsx)
gsap.registerPlugin(DrawSVGPlugin);

/** Ordinateur : la scène entière (liste et dessin) collée sous l'en-tête */
const SCENE = '(min-width: 1024px) and (min-height: 700px)';
/** Téléphone, tablette : le dessin seul collé, parcours plus court ; en dessous de cette hauteur, pas de scène collée */
const ASSEZ_HAUT = '(min-height: 560px)';
/** Début de chaque étape sur la timeline (0 → 1) : panneaux, batteries, prises, éclairage, ce qu'elle alimente */
const ETAPES = [0.2, 0.36, 0.52, 0.66, 0.8];
/** Lecture dans le temps (boîte déjà à l'écran à l'arrivée, écran trop bas) : durée de l'ouverture, en secondes */
const DUREE_LECTURE = 3.2;

/** Hauteur de l'en-tête fixe (--header-height) : la scène se colle juste dessous */
function headerHeight() {
  const root = document.documentElement;
  const raw = getComputedStyle(root).getPropertyValue('--header-height').trim();
  const value = parseFloat(raw) || 0;
  return raw.endsWith('rem') ? value * parseFloat(getComputedStyle(root).fontSize) : value;
}

/**
 * La boîte s'ouvre (fiche SolarBox, lot 15 ; Boite.tsx), sur le modèle des Cinq principes (PrinciplesMotion).
 *
 * Ordinateur (SCENE) : la scène (liste et dessin) reste collée sous l'en-tête pendant 2,5 hauteurs d'écran ; tout suit
 * la molette (scrub 0,6, sans courbe), une fois par passage, à l'envers en remontant.
 * Téléphone et tablette (ASSEZ_HAUT) : le dessin seul, collé pendant 1,5 hauteur d'écran, l'étape en cours écrite dessous ;
 * la liste suit la scène.
 * - Le couvercle se lève, la porte s'ouvre ; puis les éléments sortent un à un : panneaux (reflet du soleil), batteries,
 *   prises et recharge, éclairage (halo), ce qu'elle alimente (le câble, puis les quatre lieux). Chaque étiquette
 *   apparaît, son fil se trace jusqu'à l'élément (DrawSVG). Le numéro de la liste se remplit à chaque étape.
 * - Seuls transform, opacité, tracé et points de la porte bougent.
 * Boîte déjà atteinte à l'arrivée du script (lien vers #la-boite, retour en arrière) : pas de scène collée, pour ne pas
 * faire sauter la page ; la boîte s'ouvre dans le temps quand elle entre à l'écran, ou reste ouverte si elle y est déjà.
 * Écran bas : même lecture dans le temps.
 * Mouvement réduit : ce fichier n'est pas chargé. Pause (bouton du hero) : tout est défait, la boîte reste ouverte.
 * Changement de langue, redimensionnement, polices : tout est défait puis recalculé.
 */
export default function BoiteMotion({ scope, lang, paused }: { scope: RefObject<HTMLElement | null>; lang: string; paused: boolean }) {
  const [version, setVersion] = useState(0);
  const atteinte = useRef<boolean | null>(null);
  const pause = useRef(paused);
  pause.current = paused;

  // Fin d'un redimensionnement, polices arrivées : nouvelle mise en place
  useEffect(() => {
    let w = window.innerWidth;
    let h = window.innerHeight;
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.innerWidth === w && window.innerHeight === h) return;
        w = window.innerWidth;
        h = window.innerHeight;
        setVersion((v) => v + 1);
      }, 250);
    };
    window.addEventListener('resize', onResize);
    let active = true;
    if (document.fonts && document.fonts.status !== 'loaded') {
      document.fonts.ready.then(() => active && setVersion((v) => v + 1));
    }
    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timer);
    };
  }, []);

  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;
      if (paused) {
        // À la reprise, la position est réévaluée (la page a pu défiler pendant la pause)
        atteinte.current = null;
        return;
      }
      if (atteinte.current === null) atteinte.current = section.getBoundingClientRect().top < window.innerHeight;
      const mm = gsap.matchMedia();
      mm.add({ scene: SCENE, haut: ASSEZ_HAUT, motion: MQ.motionOk }, (context) => {
        const { scene, haut, motion } = context.conditions as { scene: boolean; haut: boolean; motion: boolean };
        if (!motion) return;
        if (haut && !atteinte.current) return colle(section, scene, () => pause.current);
        return lecture(section);
      });
      return () => mm.revert();
    },
    { scope, dependencies: [lang, version, paused], revertOnUpdate: true }
  );
  return null;
}

/**
 * La timeline de l'ouverture (durée 1), de la boîte fermée à la boîte ouverte ; ses valeurs de départ sont posées
 * aussitôt (fromTo). L'étape atteinte (-1 : aucune) est marquée sur la liste et la légende du téléphone.
 */
function ouverture(section: HTMLElement) {
  const q = gsap.utils.selector(section);
  const etiquettes = q('.sb-etiquette-corps');
  const fils = q('.sb-fil');
  const noeuds = q('.sb-noeud');
  const elements = q('.sb-element');
  const legendes = q('.sb-etape:not(.is-consigne)');
  const consigne = section.querySelector('.sb-etape.is-consigne');
  const [couvercle, montants, porte, reflet, rayons, batteries, prises, lampe, halo, cable, pictos] = [
    '.sb-couvercle',
    '.sb-montant',
    '.sb-porte',
    '.sb-reflet',
    '.sb-rayons',
    '.sb-batteries',
    '.sb-prises',
    '.sb-lampe',
    '.sb-halo',
    '.sb-cable',
    '.sb-picto',
  ].map((s) => q(s));
  let actuelle: number | null = null;

  const marquer = (i: number) => {
    if (i === actuelle) return;
    actuelle = i;
    elements.forEach((el, k) => {
      el.classList.toggle('is-atteint', k <= i);
      el.classList.toggle('is-actif', k === i);
    });
    legendes.forEach((el, k) => el.classList.toggle('is-actif', k === i));
    consigne?.classList.toggle('is-actif', i < 0);
  };

  const tl = gsap.timeline({
    defaults: { ease: GSAP_EASE.scrub },
    onUpdate: () => {
      const t = tl.time();
      let i = -1;
      ETAPES.forEach((debut, k) => {
        if (t >= debut) i = k;
      });
      marquer(i);
    },
  });

  // Le couvercle se lève (charnière à l'arrière), les montants apparaissent, la porte s'ouvre
  tl.fromTo(couvercle, { scaleY: 0.18, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.13, ease: GSAP_EASE.soft }, 0.03);
  tl.fromTo(montants, { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.08);
  tl.fromTo(porte, { attr: { points: PORTE_FERMEE } }, { attr: { points: PORTE_OUVERTE }, duration: 0.1, ease: GSAP_EASE.soft }, 0.09);

  const etape = (i: number, debut: number) => {
    tl.fromTo(etiquettes[i], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.05, ease: GSAP_EASE.soft }, debut);
    tl.fromTo(fils[i], { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.06, ease: GSAP_EASE.draw }, debut + 0.02);
    tl.fromTo(noeuds[i], { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.02, ease: GSAP_EASE.soft }, debut + 0.075);
  };

  // 1. Panneaux solaires : le reflet du soleil passe sur les cellules
  tl.fromTo(reflet, { opacity: 0 }, { opacity: 1, duration: 0.07 }, ETAPES[0]);
  tl.fromTo(rayons, { rotation: -22, svgOrigin: '650 64' }, { rotation: 0, svgOrigin: '650 64', duration: 0.14 }, ETAPES[0]);
  etape(0, ETAPES[0] + 0.02);
  // 2. Batteries : elles sortent de derrière la façade
  tl.fromTo(batteries, { x: 62 }, { x: 0, duration: 0.1, ease: GSAP_EASE.soft }, ETAPES[1]);
  etape(1, ETAPES[1] + 0.05);
  // 3. Prises et recharge : dans l'ouverture
  tl.fromTo(prises, { opacity: 0, scale: 0.9, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.06, ease: GSAP_EASE.soft }, ETAPES[2]);
  etape(2, ETAPES[2] + 0.03);
  // 4. Éclairage : le lampadaire monte, puis le halo s'allume
  tl.fromTo(lampe, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.07, ease: GSAP_EASE.soft }, ETAPES[3]);
  tl.fromTo(halo, { opacity: 0 }, { opacity: 1, duration: 0.04 }, ETAPES[3] + 0.06);
  etape(3, ETAPES[3] + 0.04);
  // 5. Ce qu'elle alimente : le câble se tire, les quatre lieux apparaissent
  tl.fromTo(cable, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.08, ease: GSAP_EASE.draw }, ETAPES[4]);
  // Un tween par lieu (un décalage « stagger » ne poserait l'état de départ que sur le premier)
  pictos.forEach((picto, k) =>
    tl.fromTo(picto, { opacity: 0, scale: 0.6, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 0.04, ease: GSAP_EASE.soft }, ETAPES[4] + 0.03 + k * 0.015)
  );
  etape(4, ETAPES[4] + 0.06);
  // Temps d'arrêt sur la boîte ouverte avant la sortie
  tl.set({}, {}, 1);
  marquer(-1);

  const defaire = () => {
    elements.forEach((el) => el.classList.remove('is-atteint', 'is-actif'));
    legendes.forEach((el) => el.classList.remove('is-actif'));
    consigne?.classList.remove('is-actif');
  };
  return { tl, defaire };
}

/** La scène collée : la boîte s'ouvre au défilement. Renvoie le nettoyage (appelé par gsap.matchMedia). */
function colle(section: HTMLElement, scene: boolean, enPause: () => boolean) {
  const zone = section.querySelector<HTMLElement>(scene ? '.sb-scene' : '.sb-figure-zone');
  const colleEl = section.querySelector<HTMLElement>(scene ? '.sb-scene-colle' : '.sb-figure');
  if (!zone || !colleEl) return;
  section.classList.add('is-pinned', scene ? 'is-pinned-scene' : 'is-pinned-figure');

  const { tl, defaire } = ouverture(section);
  ScrollTrigger.create({
    animation: tl,
    trigger: zone,
    start: () => `top ${headerHeight()}px`,
    end: () => `+=${zone.offsetHeight - colleEl.offsetHeight}`,
    scrub: 0.6,
    invalidateOnRefresh: true,
  });
  requestScrollRefresh();

  return () => {
    defaire();
    const haut = zone.getBoundingClientRect().top;
    const avant = zone.offsetHeight;
    section.classList.remove('is-pinned', 'is-pinned-scene', 'is-pinned-figure');
    // Pause pendant le parcours : la scène reste à l'écran ; après le parcours, le contenu à l'écran ne bouge pas
    if (enPause() && haut < 0) {
      const dedans = haut + avant > 0;
      const y = dedans ? window.scrollY + haut - headerHeight() : window.scrollY - (avant - zone.offsetHeight);
      scrollToPosition(Math.max(0, y), { immediate: true });
    }
  };
}

/** Sans scène collée : l'ouverture se joue dans le temps, une fois, quand le dessin entre à l'écran */
function lecture(section: HTMLElement) {
  const figure = section.querySelector<HTMLElement>('.sb-dessin');
  // Déjà à l'écran : la boîte reste ouverte (rien de visible ne se referme sous les yeux du visiteur)
  if (!figure || figure.getBoundingClientRect().top < window.innerHeight) return;
  const { tl, defaire } = ouverture(section);
  tl.pause(0).timeScale(1 / DUREE_LECTURE);
  ScrollTrigger.create({ trigger: figure, start: 'top 75%', once: true, onEnter: () => tl.play() });
  return defaire;
}
