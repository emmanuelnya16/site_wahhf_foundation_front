import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Building2, CalendarDays, LayoutGrid, MapPin, Sparkles, Users } from 'lucide-react';
import type { Event, SummitContenu } from '../../../data/events';
import { eventMonth } from '../../../lib/events';
import { HeroBackdrop } from '../Hero';
import { EvButton } from '../ui';
import Couverture from './Couverture';
import { BadgeAConfirmer, Lignes } from './ui';
import { affichable, delai } from './donnees';

/** Logo du groupe IROKO (le même fichier que la section Partenaires de /accueil) */
export const LOGO_IROKO = '/logos-partenaires/iroko.webp';

/**
 * 1. En-tête de la fiche (lot 14) : le fond des pages Événements (grille, taches), le nom en h1 (deux lignes), le
 * sous-titre, le message, « Me pré-inscrire » et « Voir le programme », le logo IROKO « Organisé par le groupe IROKO » ;
 * à droite, la couverture graphique (la pièce fil rouge), une page d'éphéméride « Mars 2027 » et le liseré bicolore ;
 * dessous, la fiche technique en tickets. Dates exactes : « annoncées prochainement » en ligne ; la proposition du
 * document (16 au 19 mars) seulement en développement, avec le badge « à confirmer ».
 */
export default function Hero({ event, summit, controls }: { event: Event; summit: SummitContenu; controls?: ReactNode }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const mois = eventMonth(event, lang) ?? '';
  const [nom, pays] = event.titre.split(' — ');
  const proposition = affichable(summit.datesProposees) ? summit.datesProposees.texte : null;
  const [moisNom, annee] = mois.split(' ');

  const fiche: { id: string; icone: typeof CalendarDays; libelle: string; valeur: ReactNode }[] = [
    { id: 'format', icone: LayoutGrid, libelle: t('summit.hero.fiche.format'), valeur: summit.fiche.format },
    {
      id: 'date',
      icone: CalendarDays,
      libelle: t('summit.hero.fiche.date'),
      valeur: (
        <>
          {t('summit.hero.moisBientot', { mois })}
          {proposition && (
            <span className="sm-proposition">
              {t('summit.hero.proposition', { dates: proposition })} <BadgeAConfirmer />
            </span>
          )}
        </>
      ),
    },
    {
      id: 'lieu',
      icone: MapPin,
      libelle: t('summit.hero.fiche.lieu'),
      valeur: (
        <>
          {summit.fiche.lieu}
          <span className="sm-ticket-note">{summit.fiche.salle}</span>
        </>
      ),
    },
    { id: 'organisateur', icone: Building2, libelle: t('summit.hero.fiche.organisateur'), valeur: summit.fiche.organisateur },
    { id: 'participants', icone: Users, libelle: t('summit.hero.fiche.participants'), valeur: summit.fiche.participants },
  ];

  return (
    <section className="ev-hero sm-hero" aria-labelledby="sm-titre" data-ev-zone="">
      <HeroBackdrop />
      <div className="ev-container ev-hero-grid">
        <div className="relative grid justify-items-start gap-6">
          <p className="ev-pastille ev-entree" style={delai(0)}>
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            <span>
              {event.carte?.etiquette} · {mois}
            </span>
          </p>
          <h1 id="sm-titre" className="ev-h1 sm-h1">
            <Lignes lignes={[nom]} />
            {pays && (
              <span className="sm-ligne sm-h1-pays" style={{ '--rang': 1 } as React.CSSProperties}>
                <span className="ev-accent">{pays}</span>
              </span>
            )}
          </h1>
          <p className="ev-lead ev-entree" style={delai(0.2)}>
            {summit.sousTitre}
          </p>
          <p className="sm-message ev-entree" style={delai(0.28)}>
            {summit.message}
          </p>
          <div className="ev-entree flex flex-wrap items-center gap-4" style={delai(0.36)}>
            <EvButton to="#preinscription" variant="soleil" arrow className="ev-btn-reflet">
              {t('summit.hero.preinscrire')}
            </EvButton>
            <EvButton to="#programme" variant="contour">
              {t('summit.hero.programme')}
            </EvButton>
          </div>
          <p className="sm-organise ev-entree" style={delai(0.44)}>
            <span className="sm-organise-logo">
              <img src={LOGO_IROKO} alt="" width={44} height={51} />
            </span>
            <span>{t('summit.hero.organise')}</span>
          </p>
          {controls}
        </div>

        <div className="sm-hero-visuel ev-entree" style={delai(0.1)}>
          <div className="sm-hero-cadre">
            <Couverture message={summit.message} />
          </div>
          <span className="ev-lisere" aria-hidden="true">
            <span />
            <span />
          </span>
          {/* Page d'éphéméride : le mois prévu, sans faux jour */}
          <div className="sm-ephemeride" aria-hidden="true">
            <span className="sm-eph-haut">{t('summit.hero.aVenir')}</span>
            <span className="sm-eph-mois">{moisNom}</span>
            <span className="sm-eph-annee">{annee}</span>
          </div>
        </div>
      </div>

      <div className="ev-container sm-fiche-zone">
        <h2 className="sr-only">{t('summit.hero.fiche.titre')}</h2>
        <ul className="sm-fiche">
          {fiche.map(({ id, icone: Icone, libelle, valeur }) => (
            <li key={id} className={`sm-ticket sm-ticket-${id}`} data-reveal="ev">
              <span className="sm-ticket-souche">
                <Icone aria-hidden="true" />
                <span className="ev-label">{libelle}</span>
              </span>
              <span className="sm-ticket-valeur">{valeur}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
