import type { SolarBoxElementId } from '../../../data/events';

/**
 * Géométrie de la SolarBox dessinée (Boite.tsx), partagée avec son mouvement (BoiteMotion.tsx). Repère : 720 × 480.
 * Le dessin est tracé OUVERT (l'état sans mouvement : mouvement réduit, pause, avant l'arrivée du script) ; le mouvement
 * part de la boîte fermée.
 */
export const LARGEUR = 720;
export const HAUTEUR = 480;

/** La porte de la façade : fermée (elle couvre l'ouverture), puis ouverte vers la gauche, vue de biais */
export const PORTE_FERMEE = '265,255 430,255 430,365 265,365';
export const PORTE_OUVERTE = '265,255 240,263 240,373 265,365';

type Point = [number, number];
/** Le couvercle relevé, les panneaux solaires dessus : coins haut gauche, haut droit, bas droit, bas gauche (charnière en bas) */
const COUVERCLE: [Point, Point, Point, Point] = [
  [262, 150],
  [467, 150],
  [485, 213],
  [280, 213],
];
const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Un point du couvercle en coordonnées relatives (u : de gauche à droite, v : de haut en bas) */
const sur = (u: number, v: number): Point => mix(mix(COUVERCLE[0], COUVERCLE[1], u), mix(COUVERCLE[3], COUVERCLE[2], u), v);
const polygone = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

export const CADRE = polygone(COUVERCLE);
/** Huit cellules (4 × 2), séparées d'un joint */
export const CELLULES = Array.from({ length: 8 }, (_, i) => {
  const c = i % 4;
  const r = Math.floor(i / 4);
  const [u0, u1, v0, v1] = [c / 4 + 0.018, (c + 1) / 4 - 0.018, r / 2 + 0.06, (r + 1) / 2 - 0.06];
  return polygone([sur(u0, v0), sur(u1, v0), sur(u1, v1), sur(u0, v1)]);
});
/** Le reflet du soleil sur les panneaux : une bande en biais */
export const REFLET = polygone([sur(0.5, 0.06), sur(0.66, 0.06), sur(0.44, 0.94), sur(0.28, 0.94)]);

/**
 * Repère de chaque élément : l'étiquette (x, y, côté) et la cible du fil sur le dessin (cx, cy). Les étiquettes de gauche
 * s'alignent sur leur bord droit, celles de droite sur leur bord gauche.
 */
export const REPERES: Record<SolarBoxElementId, { cote: 'g' | 'd'; x: number; y: number; cx: number; cy: number }> = {
  panneaux: { cote: 'g', x: 192, y: 118, cx: 300, cy: 166 },
  batteries: { cote: 'g', x: 192, y: 296, cx: 231, cy: 322 },
  prises: { cote: 'd', x: 548, y: 300, cx: 412, cy: 304 },
  eclairage: { cote: 'd', x: 548, y: 192, cx: 508, cy: 222 },
  usages: { cote: 'd', x: 548, y: 440, cx: 512, cy: 440 },
};

/** Le fil d'une étiquette à son élément : un coude arrondi (horizontal, puis vers la cible) */
export const fil = ({ x, y, cx, cy }: { x: number; y: number; cx: number; cy: number }) => `M${x} ${y} Q${cx} ${y} ${cx} ${cy}`;
