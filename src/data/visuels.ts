import type { PhotoLike } from '../components/wahhf/Photo';
import type { TexteTraduit } from './events';

/**
 * Visuels d'illustration fournis par la fondation pour un événement à venir (lot 14). Ce ne sont pas des photos de
 * terrain : ils ne vont ni dans le catalogue (docs/photos-catalogue.md), ni dans la galerie, ni dans le compte des
 * photos ; la page qui les montre dit « Visuel d'illustration ». Un événement les cite comme une photo du catalogue,
 * par leur repère dans photoHero (src/lib/events.ts, eventPhoto).
 * Fichiers : public/visuels/<événement>/visuel-<largeur>.avif | .webp, et un .jpg de 800 px.
 */
export interface Visuel extends PhotoLike {
  id: string;
  /** Texte alternatif dans les trois langues du site */
  alts: TexteTraduit;
}

function visuel(id: string, dossier: string, alts: TexteTraduit, width: number, height: number, focus: string, dominantColor: string, widths: number[]): Visuel {
  const base = `/visuels/${dossier}/visuel`;
  const set = (format: string) => widths.map((w) => `${base}-${w}.${format} ${w}w`).join(', ');
  return {
    id,
    alt: alts.fr,
    alts,
    width,
    height,
    focus,
    dominantColor,
    sources: { avif: set('avif'), webp: set('webp'), jpeg: `${base}-800.jpg`, widths },
  };
}

export const VISUELS: Record<string, Visuel> = {
  // Envoyé par la fondation le 1er décembre 2026 pour l'IROKO Innovation Summit 2027 (image de synthèse)
  'visuel-summit-2027': visuel(
    'visuel-summit-2027',
    'iroko-summit-2027',
    {
      fr: 'Visuel d’illustration du sommet : une pièce à ailettes en simulation numérique, un plan et un certificat, au-dessus d’un événement en plein air à Abidjan, à la tombée de la nuit.',
      en: 'Illustration of the summit: a finned part under numerical simulation, a drawing and a certificate, above an open-air event in Abidjan at dusk.',
      de: 'Illustration des Gipfels: ein Bauteil mit Kühlrippen in der numerischen Simulation, eine Zeichnung und ein Zertifikat über einer Veranstaltung im Freien in Abidjan in der Abenddämmerung.',
    },
    1408,
    768,
    '54% 55%',
    '#26364a',
    [480, 800, 1200, 1408]
  ),
  // Lot 15 : image jointe au brief SolarBox (image de synthèse, référence : docs/references/evenement/solarbox/solarbox-wahhf.jpg)
  'visuel-solarbox': visuel(
    'visuel-solarbox',
    'solarbox',
    {
      fr: 'Image d’illustration de SolarBox : un conteneur vert, des panneaux solaires sur le toit ; porte ouverte, des batteries, des prises, un téléphone en charge et un éclairage.',
      en: 'Illustration of SolarBox: a green container with solar panels on the roof; through the open door, batteries, sockets, a phone charging and a light.',
      de: 'Illustration der SolarBox: ein grüner Container mit Solarmodulen auf dem Dach; durch die offene Tür Batterien, Steckdosen, ein ladendes Telefon und eine Lampe.',
    },
    1536,
    1024,
    '40% 50%',
    '#f8f8f8',
    [480, 800, 1200, 1536]
  ),
};
