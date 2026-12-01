import type { CSSProperties, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../../lib/utils';

/** Titre en lignes voulues (tableau dans les textes ; une chaîne seule fait une ligne) */
export function useLignes(cle: string): string[] {
  const { t } = useTranslation();
  const valeur = t(cle, { returnObjects: true }) as string | string[];
  return Array.isArray(valeur) ? valeur : [valeur];
}

/**
 * Lignes d'un titre, chacune sous son masque (summit.css) : à l'arrivée de la section, elles montent l'une après
 * l'autre (étape 4). L'espace final sépare les lignes pour les lecteurs d'écran.
 */
export function Lignes({ lignes }: { lignes: string[] }) {
  return (
    <>
      {lignes.map((ligne, i) => (
        <span key={i} className="sm-ligne" style={{ '--rang': i } as CSSProperties}>
          <span>{ligne} </span>
        </span>
      ))}
    </>
  );
}

/** En-tête de section : surtitre (trait et capitales), titre h2 en lignes, phrase facultative */
export function Tete({
  id,
  cle,
  lead,
  center = false,
  children,
}: {
  id: string;
  /** Clé des textes : summit.<cle>.surtitre et summit.<cle>.titre */
  cle: string;
  lead?: ReactNode;
  center?: boolean;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  const lignes = useLignes(`summit.${cle}.titre`);
  return (
    <div className={cn('ev-head sm-tete', center && 'ev-head-center')} data-sm-arrivee="">
      <p className="ev-eyebrow">{t(`summit.${cle}.surtitre`)}</p>
      <h2 id={id} className="ev-h2">
        <Lignes lignes={lignes} />
      </h2>
      {lead && <p className="ev-lead">{lead}</p>}
      {children}
    </div>
  );
}

/** Badge « à confirmer » (développement seulement) sur un fait que l'organisation doit encore arrêter */
export function BadgeAConfirmer() {
  const { t } = useTranslation();
  return <span className="sm-a-confirmer">{t('summit.aConfirmer')}</span>;
}
