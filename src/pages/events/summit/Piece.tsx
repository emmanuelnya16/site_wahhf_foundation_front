import '../../../styles/summit-couverture.css';
import { useId } from 'react';
import { cn } from '../../../lib/utils';

/**
 * La pièce mécanique « fil rouge » de l'IROKO Innovation Summit (lot 14) : un dissipateur à ailettes, dessiné pour le
 * site (aucune photo du sommet : jamais de fausse photo). Le document de cadrage s'en sert pour expliquer les deux
 * protections : sa fonction (des ailettes qui refroidissent) relève du brevet, sa forme (la couronne courbe, le
 * contour) relève du dessin et modèle industriel.
 * - mode 'fonction' : les ailettes s'allument et l'air chaud monte entre elles ;
 * - mode 'forme' : le contour extérieur s'allume ;
 * - contraintes : les zones de contrainte, en soleil, au pied des ailettes (comme un résultat de simulation).
 * Couleurs : jetons du site (summit-couverture.css). Décorative sans titre ; avec un titre, role="img".
 */

/** Repère 320 × 220 : semelle de 30 à 290 (y 160 à 190), 7 ailettes de 16 de large, couronne courbe */
const SEMELLE = { x: 30, y: 160, l: 260, h: 30 };
const AILETTES = Array.from({ length: 7 }, (_, i) => {
  const x = 38 + i * 38;
  const d = Math.abs(i - 3);
  // Couronne courbe : la plus haute au centre (y 42), la plus basse aux bords (y 78)
  const haut = 42 + 4 * d * d;
  return { x, haut, milieu: x + 8 };
});

/** Une ailette : légèrement effilée, sommet arrondi */
const ailette = ({ x, haut }: { x: number; haut: number }) =>
  `M${x} ${SEMELLE.y}L${x + 2} ${haut + 6}Q${x + 8} ${haut - 2} ${x + 14} ${haut + 6}L${x + 16} ${SEMELLE.y}Z`;

/** Le contour extérieur de la pièce : semelle et silhouette des ailettes, d'un seul trait */
const CONTOUR = (() => {
  const { x, y, l, h } = SEMELLE;
  let d = `M${x} ${y + h}L${x} ${y}`;
  for (const a of AILETTES) {
    d += `L${a.x} ${y}L${a.x + 2} ${a.haut + 6}Q${a.x + 8} ${a.haut - 2} ${a.x + 14} ${a.haut + 6}L${a.x + 16} ${y}`;
  }
  return `${d}L${x + l} ${y}L${x + l} ${y + h}Z`;
})();

/** L'air chaud qui monte entre deux ailettes (ondulation) */
const FLUX = AILETTES.slice(0, -1).map((a) => {
  const x = a.x + 27;
  return `M${x} 150c-6-10 6-18 0-28s6-18 0-28s6-16 0-26`;
});

export default function Piece({
  mode = null,
  contraintes = false,
  titre,
  className,
}: {
  mode?: 'fonction' | 'forme' | null;
  contraintes?: boolean;
  titre?: string;
  className?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg
      viewBox="0 0 320 220"
      className={cn('sm-piece', mode && `is-${mode}`, className)}
      role={titre ? 'img' : undefined}
      aria-label={titre}
      aria-hidden={titre ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-chaud`}>
          <stop offset="0" stopColor="var(--color-soleil)" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="var(--color-soleil)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--color-soleil)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="sm-piece-flux">
        {FLUX.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
      <g className="sm-piece-ailettes">
        {AILETTES.map((a) => (
          <path key={a.x} d={ailette(a)} pathLength={1} />
        ))}
      </g>
      <rect className="sm-piece-semelle" x={SEMELLE.x} y={SEMELLE.y} width={SEMELLE.l} height={SEMELLE.h} rx="5" pathLength={1} />
      {contraintes && (
        <g className="sm-piece-contraintes">
          {AILETTES.map((a) => (
            <ellipse key={a.x} cx={a.milieu} cy={SEMELLE.y + 1} rx={a.haut < 50 ? 19 : 14} ry={a.haut < 50 ? 11 : 8} fill={`url(#${id}-chaud)`} />
          ))}
        </g>
      )}
      <path className="sm-piece-contour" d={CONTOUR} pathLength={1} />
    </svg>
  );
}
