import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Cpu, Share2, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { SummitContenu } from '../../../data/events';
import Piece from './Piece';
import { Tete } from './ui';

const ICONES: Record<SummitContenu['concept'][number]['id'], LucideIcon> = {
  concevoir: Cpu,
  proteger: ShieldCheck,
  partager: Share2,
};

type Mode = 'fonction' | 'forme';

/**
 * 2. Le concept (sauge) : Concevoir / Protéger / Partager en trois cartes. Puis la signature de la fiche : la pièce fil
 * rouge, et deux boutons à bascule (aria-pressed, un seul enfoncé) : « Sa fonction → brevet » allume les ailettes,
 * « Sa forme → dessin et modèle » allume le contour extérieur. Le nom du dessin dit ce qui est mis en évidence ; le
 * changement est annoncé poliment. Mouvement réduit : changement instantané (summit-couverture.css).
 */
export default function Concept({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('fonction');
  const description = mode === 'fonction' ? t('summit.concept.piece.altFonction') : t('summit.concept.piece.altForme');

  return (
    <section className="ev-section ev-alt sm-concept" aria-labelledby="sm-concept">
      <div className="ev-container grid gap-12">
        <Tete id="sm-concept" cle="concept" lead={summit.synthese} />
        <ul className="sm-grille-3">
          {summit.concept.map((c) => {
            const Icone = ICONES[c.id];
            return (
              <li key={c.id} className="ev-carte sm-carte-coin" data-reveal="ev">
                <span className="ev-icone" aria-hidden="true">
                  <Icone />
                </span>
                <h3 className="ev-h3">{c.titre}</h3>
                <p className="ev-text">{c.texte}</p>
              </li>
            );
          })}
        </ul>

        <div className="sm-piece-bloc" data-sm-arrivee="">
          <div className="sm-piece-texte">
            <p className="ev-label sm-piece-surtitre">{t('summit.concept.piece.surtitre')}</p>
            <h3 className="ev-h3 sm-piece-titre">{t('summit.concept.piece.titre')}</h3>
            <div className="sm-bascule" role="group" aria-label={t('summit.concept.piece.choix')}>
              {(['fonction', 'forme'] as const).map((m) => (
                <button key={m} type="button" className="sm-bascule-bouton" aria-pressed={mode === m} onClick={() => setMode(m)}>
                  <span className="sm-bascule-voyant" aria-hidden="true" />
                  {t(`summit.concept.piece.${m}`)}
                </button>
              ))}
            </div>
            <p className="sm-piece-legende">{t('summit.concept.piece.legende')}</p>
            {/* Ce que montre le dessin, annoncé à chaque changement */}
            <p className="sr-only" aria-live="polite">
              {description}
            </p>
          </div>
          <div className="sm-piece-scene">
            <Piece mode={mode} titre={description} className="sm-piece-grande" />
          </div>
        </div>
      </div>
    </section>
  );
}
