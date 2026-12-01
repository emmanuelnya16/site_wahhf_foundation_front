import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, Plus } from 'lucide-react';
import type { EventIcon, SummitActeur, SummitContenu } from '../../../data/events';
import { cn } from '../../../lib/utils';
import { ICONS, Lines, SectionHead, pad2 } from '../ui';
import Piece from './Piece';
import { plage } from './donnees';

/**
 * Blocs propres à l'IROKO Innovation Summit (lot 14, refonte au design de Road to Europe). La fiche de Road to Europe
 * n'a pas d'équivalent pour ces contenus : chaque bloc est construit avec ses formes et ses jetons (en-tête de section,
 * cartes ev-carte, mise en page « Pour les parents », carte de questions dépliables de la FAQ, coches soleil, boutons
 * pilules), pour qu'on ne voie pas la différence. Les contenus longs sont repliés : « Lire la suite » ou accordéon.
 */

/** « Lire la suite » : la suite d'un texte, repliée (<details> natif : clavier et lecteurs d'écran sans script) */
export function LireLaSuite({ children, className }: { children: ReactNode; className?: string }) {
  const { t } = useTranslation();
  return (
    <details className={cn('sm-suite', className)}>
      <summary className="ev-link">
        <span>{t('summit.lireSuite')}</span>
        <Plus aria-hidden="true" className="sm-suite-plus" />
      </summary>
      <div className="sm-suite-corps">{children}</div>
    </details>
  );
}

/** Liste à puces des contenus repliés */
function Points({ items }: { items: string[] }) {
  return (
    <ul className="sm-points">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

/** Première phrase d'un texte, et la suite (pour « Lire la suite ») */
function premierePhrase(texte: string): [string, string] {
  const [premiere, ...suite] = texte.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ«“„])/);
  return [premiere, suite.join(' ')];
}

/**
 * La pièce fil rouge (sur sauge, comme le déroulé) : la mise en page « Pour les parents » de Road to Europe, texte et
 * deux boutons pilules à gauche (aria-pressed), la pièce dans une carte à droite. Sa fonction : brevet ; sa forme :
 * dessin et modèle.
 */
export function PieceFilRouge() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'fonction' | 'forme'>('fonction');
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-piece">
      <div className="ev-container ev-parents">
        <div className="grid justify-items-start gap-5" data-reveal="ev">
          <p className="ev-eyebrow">{t('summit.piece.surtitre')}</p>
          <h2 id="sm-piece" className="ev-h2">
            <Lines text={t('summit.piece.titre')} />
          </h2>
          <p className="ev-lead">{t('summit.piece.intro')}</p>
          <div role="group" aria-label={t('summit.piece.choix')} className="mt-2 flex flex-wrap gap-3">
            {(['fonction', 'forme'] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={cn('ev-btn', mode === m ? 'ev-btn-nuit' : 'ev-btn-contour')}
              >
                {t(`summit.piece.${m}`)}
              </button>
            ))}
          </div>
        </div>
        <figure className="ev-carte sm-piece-carte" data-reveal="ev">
          <Piece mode={mode} titre={t(mode === 'fonction' ? 'summit.piece.altFonction' : 'summit.piece.altForme')} />
          <figcaption className="ev-text">{t('summit.piece.legende')}</figcaption>
        </figure>
      </div>
    </section>
  );
}

/**
 * Pourquoi ce sommet : la mise en page « Pour les parents » de Road to Europe (texte à gauche, carte de coches soleil à
 * droite). Le constat en une phrase, la suite repliée.
 */
export function Constat({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  const [premiere, suite] = premierePhrase(summit.constat);
  return (
    <section className="ev-section" aria-labelledby="sm-constat">
      <div className="ev-container ev-parents">
        <div className="grid justify-items-start gap-5" data-reveal="ev">
          <p className="ev-eyebrow">{t('summit.constat.surtitre')}</p>
          <h2 id="sm-constat" className="ev-h2">
            <Lines text={t('summit.constat.titre')} />
          </h2>
          <p className="ev-lead">{premiere}</p>
          {suite && (
            <LireLaSuite>
              <p className="ev-text">{suite}</p>
            </LireLaSuite>
          )}
        </div>
        <div className="ev-engagement is-promesse" data-reveal="ev">
          <h3>{t('summit.constat.valeur')}</h3>
          <ul>
            {summit.valeurAjoutee.map((v) => (
              <li key={v}>
                <span className="ev-coche" aria-hidden="true">
                  <Check strokeWidth={3} />
                </span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ICONES_OBJECTIFS: Record<SummitContenu['objectifs'][number]['id'], EventIcon> = {
  business: 'emploi',
  competences: 'education',
  reseau: 'pays',
};

/** Les objectifs (sur sauge) : trois cartes « Pourquoi venir » (icône, numéro, titre, phrase), les points repliés */
export function Objectifs({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-objectifs">
      <div className="ev-container">
        <SectionHead id="sm-objectifs" eyebrow={t('summit.objectifs.surtitre')} title={t('summit.objectifs.titre')} />
        <ul className="ev-grille-3">
          {summit.objectifs.map((o, i) => {
            const Icon = ICONS[ICONES_OBJECTIFS[o.id]];
            return (
              <li key={o.id} className="ev-carte" data-reveal="ev">
                <div className="ev-carte-haut">
                  <span className="ev-icone" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="ev-carte-num" aria-hidden="true">
                    {pad2(i + 1)}
                  </span>
                </div>
                <h3 className="ev-h3">{o.titre}</h3>
                <p className="ev-text">{o.sousTitre}</p>
                <LireLaSuite>
                  <Points items={o.points} />
                </LireLaSuite>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/**
 * Le programme complet (après le programme en un coup d'œil, nuit) : la carte de questions dépliables de la FAQ de Road
 * to Europe, un jour par ligne, le premier ouvert. Dans chaque jour : le thème, les séquences (horaire, titre,
 * contenu ; « En parallèle »), l'encadré du jour dans une carte de coches.
 */
export function ProgrammeComplet({ summit }: { summit: SummitContenu }) {
  const { t, i18n } = useTranslation();
  return (
    <section id="programme-complet" className="ev-section scroll-mt-24" aria-labelledby="sm-programme-complet">
      <div className="ev-container">
        <SectionHead
          id="sm-programme-complet"
          eyebrow={t('summit.programme.completSurtitre')}
          title={t('summit.programme.completTitre')}
          lead={summit.horairesIndicatifs ? t('summit.programme.horaires') : undefined}
        />
        <div className="ev-faq-carte" data-reveal="ev">
          {summit.programme.map((jour, i) => (
            <details key={jour.id} open={i === 0}>
              <summary>
                <span>
                  {t('summit.programme.titreJour', {
                    jour: t('summit.programme.jour', { n: i + 1 }),
                    titre: jour.titre,
                    devise: jour.devise,
                  })}
                </span>
                <span className="ev-plus" aria-hidden="true">
                  <Plus className="h-5 w-5" />
                </span>
              </summary>
              <div className="sm-jour">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="ev-text">{jour.theme}</p>
                  {jour.gratuit && <p className="ev-reperes-pastille">{t('summit.programme.gratuit')}</p>}
                </div>
                <ol className="sm-sequences">
                  {jour.sequences.map((s) => (
                    <li key={`${s.debut}-${s.titre}`} className="sm-sequence">
                      <p className="sm-sequence-heure">
                        <span>{plage(s.debut, s.fin, i18n.language)}</span>
                        {s.parallele && <span className="ev-label sm-parallele">{t('summit.programme.parallele')}</span>}
                      </p>
                      <div className="grid gap-1">
                        <p className="sm-sequence-titre">{s.titre}</p>
                        <p className="ev-text">{s.contenu}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {jour.encadre && (
                  <div className="ev-engagement is-promesse sm-encadre">
                    <h3>{jour.encadre.titre}</h3>
                    <p className="ev-text">{jour.encadre.texte}</p>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const ICONES_ACTEURS: Record<SummitActeur['id'], EventIcon> = {
  engineering: 'logiciel',
  pi: 'ecoute',
  wahhf: 'communaute',
  allemagne: 'professeur',
  'cote-ivoire': 'pays',
};

/**
 * Les acteurs (sur sauge) : cartes « Pourquoi venir » (icône, rôle à la place du numéro, nom, contributions) ; leurs
 * interventions au programme et ce qu'ils préparent, repliés.
 */
export function Acteurs({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-acteurs">
      <div className="ev-container">
        <SectionHead id="sm-acteurs" eyebrow={t('summit.acteurs.surtitre')} title={t('summit.acteurs.titre')} lead={t('summit.acteurs.intro')} />
        <ul className="ev-grille-3">
          {summit.acteurs.map((a) => {
            const Icon = ICONS[ICONES_ACTEURS[a.id]];
            return (
              <li key={a.id} className="ev-carte" data-reveal="ev">
                <div className="ev-carte-haut">
                  <span className="ev-icone" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="ev-label sm-role">{a.role}</span>
                </div>
                <h3 className="ev-h3">{a.nom}</h3>
                <p className="ev-text">{a.contributions}</p>
                <LireLaSuite>
                  <p className="ev-label sm-suite-label">{t('summit.acteurs.interventions')}</p>
                  <p className="ev-text">{a.interventions}</p>
                  {a.points.length > 0 && <Points items={a.points} />}
                </LireLaSuite>
                {a.lien && (
                  <Link to={a.lien.to} className="ev-link">
                    {a.lien.libelle}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
