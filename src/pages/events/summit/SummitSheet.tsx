import './i18n';
import '../../../styles/summit.css';
import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import SEO from '../../../components/wahhf/SEO';
import type { Event, EventActivity, EventGuideCard, EventIcon, EventSupportCard, SummitContenu, SummitJour } from '../../../data/events';
import { eventStatus } from '../../../lib/events';
import { langOf } from '../../../lib/localize';
import { cn } from '../../../lib/utils';
import { AfterFirstDisplay, EventsFrise } from '../../../effects/DeferredMotion';
import { PauseButton, useLoopControl } from '../motion';
import Hero from '../Hero';
import Countdown from '../Countdown';
import { Activities, Organizers, Schedule, Ticker, Why } from '../Sections';
import { Program, Support } from '../Program';
import { Faq, FinalCta, LatestNews } from '../Families';
import { Acteurs, Constat, Objectifs, PieceFilRouge, ProgrammeComplet } from './Blocs';
import PreInscription from './PreInscription';
import { affichable, moisCourant, moisEcrit, useSummit } from './donnees';

const ICONES_JOURS: Record<SummitJour['id'], EventIcon> = { j1: 'presentation', j2: 'logiciel', j3: 'gratuit', j4: 'partenaires' };

/**
 * La fiche vue par les sections de Road to Europe : les champs communs (pastille, bandeau, pourquoi venir, déroulé,
 * activités, temps forts, soutien, FAQ, guides, textes des sections) remplis depuis le contenu du sommet et ses textes
 * fixes (src/locales/summit/*.json).
 */
function useVue(event: Event, summit: SummitContenu): Event {
  const { t, i18n } = useTranslation();
  const lang = langOf(i18n.language);
  return useMemo(() => {
    const s = (cle: string, options?: Record<string, unknown>) => t(`summit.${cle}`, options);
    const courant = moisCourant();
    // Le calendrier public sur la frise : le mois en guise d'horaire ; le mois en cours le dit
    const deroule = summit.etapes.map((e) => ({
      heure: e.mois === courant ? `${moisEcrit(e.mois, lang)} · ${s('etapes.enCours')}` : moisEcrit(e.mois, lang),
      titre: e.titre,
      // Les dates proposées par le document : en développement seulement, jamais en ligne avant confirmation
      texte:
        e.mois === event.mois && affichable(summit.datesProposees)
          ? `${e.texte} ${s('etapes.proposition', { dates: summit.datesProposees.texte })}`
          : e.texte,
    }));
    const activites: EventActivity[] = [
      ...summit.partenairesCles.map((p) => ({ icon: p.icon, titre: p.nom, texte: p.texte, etiquette: p.role, photo: [] })),
      // Les institutions n'apparaissent qu'une fois leur participation confirmée par écrit
      ...summit.institutionsConfirmees.map((nom) => ({ icon: 'partenaires' as const, titre: nom, etiquette: s('partenaires.institutions'), photo: [] })),
    ];
    // Billetterie : le Jour 3 gratuit en soleil, le pass en nuit (l'ordre des cartes de Road to Europe)
    const soutien: EventSupportCard[] = [...summit.billetterie]
      .sort((a, b) => Number(b.gratuit) - Number(a.gratuit))
      .map((b) => ({
        ton: b.gratuit ? 'soleil' : 'nuit',
        surtitre: b.jours,
        titre: b.titre,
        texte: b.prix?.[lang] ? `${b.prix[lang]}. ${b.detail}` : b.detail,
        to: '#preinscription',
      }));
    return {
      ...event,
      // Le formulaire est sur la page : les boutons y mènent directement
      lienInscription: '#preinscription',
      pastille: { texte: summit.message },
      bandeau: (s('bandeau', { returnObjects: true }) as unknown as string[]).map((mot) => ({ mot, lang })),
      bandeauLabel: s('bandeauLabel'),
      pourquoi: summit.pourquoi,
      deroule,
      activites,
      tempsForts: summit.programme.map((j, i) => ({
        icon: ICONES_JOURS[j.id],
        etiquette: s('programme.jour', { n: i + 1 }),
        titre: s('programme.carte', { titre: j.titre, devise: j.devise }),
        texte: j.theme,
      })),
      soutien,
      faq: summit.faq,
      blog: s('autres.guides', { returnObjects: true }) as unknown as EventGuideCard[],
      sections: {
        hero: { action: s('hero.preinscrire'), action2: s('hero.programme'), etiquette: s('hero.etiquette'), legende: s('hero.legende') },
        pourquoi: { surtitre: s('pourquoi.surtitre'), titre: s('pourquoi.titre'), intro: s('pourquoi.intro') },
        programme: {
          surtitre: s('programme.surtitre'),
          titre: s('programme.titre'),
          intro: s('programme.intro'),
          action: s('programme.action'),
          lien: '#programme-complet',
          // L'équipe de la fondation n'est pas celle du sommet : pas de second bouton
          lien2: null,
        },
        route: { surtitre: s('etapes.surtitre'), titre: s('etapes.titre'), intro: s('etapes.intro') },
        voies: { surtitre: s('partenaires.surtitre'), titre: s('partenaires.titre'), intro: s('partenaires.intro') },
        partenaires: { surtitre: s('billetterie.surtitre'), titre: s('billetterie.titre'), intro: s('billetterie.intro') },
        faq: { surtitre: s('faq.surtitre'), titre: s('faq.titre'), intro: s('faq.intro'), action: s('faq.action') },
        blog: { surtitre: s('autres.surtitre'), titre: s('autres.titre') },
        final: { titre: s('final.titre'), intro: s('final.intro'), action: s('final.action'), action2: s('final.action2') },
      },
    };
  }, [event, summit, t, lang]);
}

/**
 * Fiche de l'IROKO Innovation Summit 2027 (lot 14), /evenements/iroko-innovation-summit-2027, au design exact de la
 * fiche Road to Europe (règle du 1er décembre 2026) : ses sections (src/pages/events/), dans son ordre, avec en plus
 * les blocs propres au sommet (Blocs.tsx), construits avec ses formes et ses jetons. IROKO n'apparaît que par son logo
 * (Organisé par). Fonds : brume et sauge en alternance, une section nuit (le programme en un coup d'œil), le bloc
 * soleil final. Guide : docs/page-summit.md (tableau de correspondance des sections).
 */
export default function SummitSheet({ event }: { event: Event }) {
  const { t } = useTranslation();
  const summit = useSummit(event);
  const vue = useVue(event, summit);
  const status = eventStatus(vue);
  const root = useRef<HTMLDivElement>(null);
  const loops = useLoopControl(root);
  const nom = event.nom ?? event.titre.replace(/\n/g, ' ');

  return (
    <div ref={root} className={cn('ev', loops.paused && 'ev-pause')}>
      <SEO title={nom} description={t('summit.seoDescription')} />
      <Hero event={vue} status={status} programAnchor="#programme" photosHref={null} controls={<PauseButton paused={loops.paused} onToggle={loops.toggle} />} />
      <Countdown event={vue} status={status} photosHref={null} />
      <Organizers event={vue} />
      <Ticker words={vue.bandeau} label={vue.bandeauLabel} />
      <Why event={vue} />
      <PieceFilRouge />
      <Constat summit={summit} />
      <Objectifs summit={summit} />
      <Program event={vue} status={status} scheduleShown />
      <ProgrammeComplet summit={summit} />
      <Schedule event={vue} />
      <Activities event={vue} />
      <Acteurs summit={summit} />
      <Support event={vue} />
      <PreInscription />
      <Faq event={vue} />
      <LatestNews event={vue} />
      <FinalCta event={vue} status={status} photosHref={null} />
      {/* La frise du calendrier se remplit au défilement, comme le déroulé de Road to Europe */}
      <AfterFirstDisplay>
        <EventsFrise scope={root} />
      </AfterFirstDisplay>
    </div>
  );
}
