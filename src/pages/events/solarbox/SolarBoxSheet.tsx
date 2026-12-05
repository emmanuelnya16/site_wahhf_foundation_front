import './i18n';
import '../../../styles/summit.css';
import '../../../styles/solarbox.css';
import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, MapPin, Presentation } from 'lucide-react';
import SEO from '../../../components/wahhf/SEO';
import { IROKO_SOLARBOX_URL } from '../../../config/contact';
import type { Event, EventGuideCard, EventSupportCard, SolarBoxContenu } from '../../../data/events';
import { DOMAIN_LINKS, eventStatus, eventWhen, isShown } from '../../../lib/events';
import { langOf } from '../../../lib/localize';
import { cn } from '../../../lib/utils';
import { AfterFirstDisplay, EventsFrise } from '../../../effects/DeferredMotion';
import { Ephemeride } from '../../accueil/CarteEvenement';
import { PauseButton, useLoopControl } from '../motion';
import Hero from '../Hero';
import { Activities, Schedule, Ticker, Why } from '../Sections';
import { Program, Support } from '../Program';
import { Faq, LatestNews, Parents } from '../Families';
import PreInscription from '../summit/PreInscription';
import { affichable } from '../summit/donnees';
import Boite from './Boite';

/** Profils du formulaire « Être prévenu » (clés solarbox.preinscription.profils) */
const PROFILS = ['ecole', 'sante', 'collectivite', 'entrepreneur', 'partenaire', 'autre'] as const;

/**
 * La fiche vue par les sections de Road to Europe (comme le Summit) : pastille, bandeau, constat (pourquoi), usages
 * (activités), les jeunes (pour les parents), qui porte le projet (soutien), le chemin (déroulé), programme, FAQ et
 * autres rendez-vous, remplis depuis le contenu du projet (src/data/events.ts) et ses textes fixes
 * (src/locales/solarbox/*.json).
 */
function useVue(event: Event, sb: SolarBoxContenu): Event {
  const { t, i18n } = useTranslation();
  const lang = langOf(i18n.language);
  return useMemo(() => {
    const s = (cle: string, options?: Record<string, unknown>) => t(`solarbox.${cle}`, options);
    const tete = ({ surtitre, titre, intro }: { surtitre: string; titre: string; intro?: string }) => ({ surtitre, titre, intro });
    const logoPorteur = event.organisateurs.find((o) => o.nom === sb.porteur)?.logo;
    // Le volet solidaire de WAHHF : à confirmer, jamais en ligne avant (docs/contenus-a-fournir.md, bloc « SolarBox »)
    const texteWahhf = affichable(sb.roles.wahhfDetail) ? `${sb.roles.wahhf.texte} ${sb.roles.wahhfDetail.texte}` : sb.roles.wahhf.texte;
    const soutien: EventSupportCard[] = [
      // IROKO Ventures : son logo ; un lien vers sa fiche SolarBox dès que l'adresse est renseignée (src/config/contact.ts)
      { ton: 'soleil', surtitre: sb.roles.iroko.surtitre, titre: sb.porteur, texte: sb.roles.iroko.texte, logo: logoPorteur, to: IROKO_SOLARBOX_URL || undefined },
      { ton: 'nuit', surtitre: sb.roles.wahhf.surtitre, titre: 'WAHHF Foundation', texte: texteWahhf, logo: 'wahhf', to: '/qui-sommes-nous' },
    ];
    return {
      ...event,
      // Le formulaire est sur la page : les boutons y mènent directement
      lienInscription: '#etre-prevenu',
      pastille: { texte: sb.etiquette },
      bandeau: sb.bandeau.map((mot) => ({ mot, lang })),
      bandeauLabel: s('bandeauLabel'),
      pourquoi: sb.constat.cartes,
      // Le chemin, sans dates (elles seront annoncées quand elles seront fixées)
      deroule: sb.chemin.etapes.map((e) => ({ titre: e.titre, texte: e.texte })),
      activites: sb.usages.cartes.map((c) => ({ icon: c.icon, titre: c.titre, texte: c.texte, domaine: c.domaine, photo: [] })),
      // Le programme proposé : en développement seulement, jamais en ligne avant confirmation
      tempsForts: affichable(sb.programme) ? sb.programme.temps : [],
      parents: { promesses: sb.jeunes.points, jamais: [], titrePromesses: sb.jeunes.titrePoints },
      soutien,
      faq: sb.faq.questions,
      blog: s('autres.guides', { returnObjects: true }) as unknown as EventGuideCard[],
      sections: {
        hero: { action: s('hero.action'), action2: s('hero.action2'), legende: event.sections?.hero?.legende },
        pourquoi: tete(sb.constat),
        voies: tete(sb.usages),
        parents: { ...tete(sb.jeunes), action: sb.jeunes.lien, lien: DOMAIN_LINKS.entrepreneurship },
        partenaires: tete(sb.roles),
        route: tete(sb.chemin),
        programme: { ...tete(sb.programme), action: s('hero.action'), lien: '#etre-prevenu', lien2: null },
        faq: { ...tete(sb.faq), action: sb.faq.action },
        blog: { surtitre: s('autres.surtitre'), titre: s('autres.titre') },
      },
    };
  }, [event, sb, t, lang]);
}

/**
 * La fiche pratique du hero, en tickets (la forme des tickets de /accueil, jetons des pages Événements) : type, date et
 * lieu (« annoncé prochainement » tant qu'ils ne sont pas dans les données), porté par (le logo d'IROKO Ventures).
 */
function Tickets({ event, sb }: { event: Event; sb: SolarBoxContenu }) {
  const { t, i18n } = useTranslation();
  const logo = event.organisateurs.find((o) => o.nom === sb.porteur)?.logo;
  const quand = event.date || event.mois ? eventWhen(event, i18n.language, t) : t('events.faits.dateProchainement');
  const ou = event.pays
    ? [event.lieu, isShown(event.ville) ? event.ville : null, event.pays].filter(Boolean).join(', ')
    : t('events.faits.lieuProchainement');
  const tickets = [
    { cle: 'type', icone: <Presentation />, valeur: sb.type },
    { cle: 'date', icone: <CalendarDays />, valeur: quand },
    { cle: 'lieu', icone: <MapPin />, valeur: ou },
    { cle: 'porte', icone: logo ? <img src={logo} alt="" width={40} height={40} /> : <Presentation />, valeur: sb.porteur },
  ];
  return (
    <ul className="sb-tickets" aria-label={t('solarbox.hero.fiche')}>
      {tickets.map((k) => (
        <li key={k.cle} className={cn('sb-ticket', k.cle === 'porte' && logo && 'is-logo')}>
          <span className="sb-ticket-icone" aria-hidden="true">
            {k.icone}
          </span>
          <span className="sb-ticket-corps">
            <span className="ev-label sb-ticket-label">{t(`solarbox.hero.${k.cle}`)}</span>
            <span className="sb-ticket-valeur">{k.valeur}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Fiche SolarBox (lot 15), /evenements/solarbox : la présentation d'un projet porté par IROKO Ventures, au design exact
 * des fiches Road to Europe et Summit (leurs sections, leurs jetons ; IROKO n'apparaît que par son logo). Un seul bloc
 * nouveau, la signature : la boîte qui s'ouvre au défilement (Boite.tsx), construite avec les mêmes formes et jetons.
 * Ordre : en-tête, bandeau, constat, la boîte, usages, les jeunes, qui porte, le chemin, (programme : à confirmer),
 * Être prévenu, FAQ, autres rendez-vous. Tableau de correspondance : docs/page-solarbox.md.
 */
export default function SolarBoxSheet({ event }: { event: Event }) {
  const { t, i18n } = useTranslation();
  const sb = event.solarbox as SolarBoxContenu;
  const vue = useVue(event, sb);
  const status = eventStatus(vue);
  const root = useRef<HTMLDivElement>(null);
  const loops = useLoopControl(root);

  return (
    <div ref={root} className={cn('ev sb', loops.paused && 'ev-pause')}>
      <SEO title={vue.titre.replace(/\n/g, ' ')} description={t('solarbox.seoDescription')} />
      <Hero
        event={vue}
        status={status}
        programAnchor="#la-boite"
        photosHref={null}
        controls={<PauseButton paused={loops.paused} onToggle={loops.toggle} />}
        infos={<Tickets event={vue} sb={sb} />}
        surPhoto={
          <div className="sb-eph">
            <Ephemeride event={vue} lang={i18n.language} />
          </div>
        }
      />
      <Ticker words={vue.bandeau} label={vue.bandeauLabel} />
      <div className="sb-constat">
        <Why event={vue} />
      </div>
      <Boite boite={sb.boite} paused={loops.paused} />
      <Activities event={vue} />
      <Parents event={vue} />
      <Support event={vue} />
      <Schedule event={vue} />
      {affichable(sb.programme) && <Program event={vue} status={status} scheduleShown />}
      <PreInscription ns="solarbox" id="etre-prevenu" profils={PROFILS} interets={null} pays={false} />
      <Faq event={vue} />
      <LatestNews event={vue} />
      {/* Le chemin se remplit au défilement, comme le déroulé de Road to Europe */}
      <AfterFirstDisplay>
        <EventsFrise scope={root} />
      </AfterFirstDisplay>
    </div>
  );
}
