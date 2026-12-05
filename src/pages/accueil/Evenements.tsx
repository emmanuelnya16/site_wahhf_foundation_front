import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Photo from '../../components/wahhf/Photo';
import type { Event } from '../../data/events';
import { eventPhoto, localizeEvent, pastEvents, upcomingEvents } from '../../lib/events';
import { INTL_LOCALE, langOf } from '../../lib/localize';
import { CarteEvenement, CarteSansEvenement, lieuDe, partieDate } from './CarteEvenement';
import Entree from './Entree';
import Lignes from './Lignes';

const delai = (s: number) => ({ '--delai': `${s}s` }) as CSSProperties;

/** Lot 15 : mois prévu ('2027-03') d'un événement sans jour : « mars » et « 2027 », comme une date de ticket */
const partieMois = (mois: string, lang: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(INTL_LOCALE[langOf(lang)], { ...options, timeZone: 'UTC' }).format(new Date(`${mois}-15T12:00:00Z`));

/**
 * Un événement passé, en ticket : date en colonne, titre, lieu, flèche, petite photo ronde ; lien vers sa fiche.
 * Lot 15 : aussi les événements à venir après celui de la grande carte. Sans jour : le mois prévu (« mars 2027 ») ;
 * sans mois non plus : « Bientôt ». Étiquette et format de la carte sous le titre. Pas de petite photo pour une image
 * d'illustration (trop petite pour porter sa mention).
 */
function Ticket({ event, lang, rang }: { event: Event; lang: string; rang: number }) {
  const { t } = useTranslation();
  const titre = event.nom ?? event.titre.replace(/\n/g, ' ');
  const photo = event.sections?.hero?.legende ? null : eventPhoto(event.photoHero);
  return (
    <li className="ac-ev-ticket-place" style={{ '--rang': rang } as CSSProperties}>
      <Link to={`/evenements/${event.slug}`} className="ac-ev-ticket" aria-label={t('accueil.evenements.voir', { titre })}>
        {event.date ? (
          <span className="ac-ev-ticket-date" aria-hidden="true">
            <b>{partieDate(event, lang, { day: 'numeric' }) ?? '–'}</b>
            <span>{partieDate(event, lang, { month: 'short' })}</span>
            <span>{partieDate(event, lang, { year: 'numeric' })}</span>
          </span>
        ) : event.mois ? (
          <span className="ac-ev-ticket-date" aria-hidden="true">
            <span>{partieMois(event.mois, lang, { month: 'short' })}</span>
            <b>{partieMois(event.mois, lang, { year: 'numeric' })}</b>
          </span>
        ) : (
          <span className="ac-ev-ticket-date ac-ev-ticket-bientot" aria-hidden="true">
            <span>{t('events.list.upcoming')}</span>
            <b>{t('events.faits.bientot')}</b>
          </span>
        )}
        <span className="ac-ev-ticket-corps">
          <span className="ac-ev-ticket-titre">{titre}</span>
          {event.carte && (
            <span className="ac-ev-ticket-lieu">
              {event.carte.etiquette} · {event.carte.pastille}
            </span>
          )}
          <span className="ac-ev-ticket-lieu">{event.pays ? lieuDe(event, t('events.faits.villeBientot')) : t('events.faits.lieuProchainement')}</span>
          <ArrowRight aria-hidden="true" className="ac-fleche" />
        </span>
        {photo && (
          <span className="ac-ev-ticket-photo">
            <Photo photo={photo} sizes="5rem" fit="cover" radius="none" decorative />
          </span>
        )}
      </Link>
    </li>
  );
}

/**
 * 9. Événements (lot 11.6), sur brume : au plus trois rendez-vous de src/data/events.ts. Le prochain à venir en grande
 * carte (CarteEvenement), puis les plus récents des passés en tickets. Aucun à venir : la carte invite à être prévenu.
 * Entrées en CSS (Entree) : la carte se pose, sa page d'éphéméride se rabat, les tickets arrivent de la droite.
 */
export default function Evenements({ paused }: { paused: boolean }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [prochain, ...suivants] = upcomingEvents();
  const passes = pastEvents()
    .slice(0, prochain ? 2 : 3)
    .map((e) => localizeEvent(e, lang));
  // Lot 15 : les autres événements à venir (SolarBox, puis Road to Europe), en tickets au-dessus des éditions passées
  const aussi = suivants.slice(0, 2).map((e) => localizeEvent(e, lang));
  const colonne = aussi.length > 0 || passes.length > 0;

  return (
    <section id="evenements" className="ac-evenements" aria-labelledby="ac-evenements-titre">
      <div className="container-page">
        <Entree className="ac-ev-entete">
          <p className="ac-surtitre ac-app">{t('events.list.title')}</p>
          <h2 id="ac-evenements-titre" className="ac-h2">
            <Lignes lignes={t('accueil.evenements.titre', { returnObjects: true }) as string[]} />
          </h2>
          <p className="ac-paragraphe ac-app" style={delai(0.3)}>
            {t('accueil.evenements.intro')}
          </p>
        </Entree>
        <Entree className={colonne ? 'ac-ev-grille' : 'ac-ev-grille ac-ev-grille-seule'}>
          {prochain ? <CarteEvenement event={localizeEvent(prochain, lang)} paused={paused} /> : <CarteSansEvenement />}
          {colonne && (
            <div className="ac-ev-passes">
              {aussi.length > 0 && (
                <>
                  <h3 className="ac-ev-passes-titre">{t('accueil.evenements.aussi')}</h3>
                  <ul className="ac-ev-tickets">
                    {aussi.map((e, i) => (
                      <Ticket key={e.slug} event={e} lang={lang} rang={i} />
                    ))}
                  </ul>
                </>
              )}
              {passes.length > 0 && (
                <>
                  <h3 className={aussi.length > 0 ? 'ac-ev-passes-titre ac-ev-passes-suite' : 'ac-ev-passes-titre'}>{t('events.list.past')}</h3>
                  <ul className="ac-ev-tickets">
                    {passes.map((e, i) => (
                      <Ticket key={e.slug} event={e} lang={lang} rang={aussi.length + i} />
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </Entree>
        <Link to="/evenements" className="ac-lien ac-ev-tous">
          <span>{t('accueil.evenements.lien')}</span>
          <ArrowRight aria-hidden="true" className="ac-fleche" />
        </Link>
      </div>
    </section>
  );
}
