import './i18n';
import '../../../styles/summit.css';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import SEO from '../../../components/wahhf/SEO';
import type { Event } from '../../../data/events';
import { cn } from '../../../lib/utils';
import { PauseButton, useLoopControl } from '../motion';
import Hero from './Hero';
import Concept from './Concept';
import Programme from './Programme';
import PreInscription from './PreInscription';
import { Acteurs, Autres, Billetterie, Etapes, Faq, Intervenants, Lieu, Objectifs, Partenaires, Pourquoi } from './Sections';
import { useSummit } from './donnees';
import { useArrivee } from './arrivee';
import { AfterFirstDisplay, EventsFrise } from '../../../effects/DeferredMotion';

/**
 * Fiche de l'IROKO Innovation Summit 2027 (lot 14), /evenements/iroko-innovation-summit-2027. Le gabarit des pages
 * Événements (Jost et Barlow, tickets, page d'éphéméride, frise), au contenu du document de cadrage, dans l'ordre du
 * brief : en-tête, concept (avec la pièce fil rouge), pourquoi, objectifs, programme (onglets), acteurs, partenaires
 * clés, billetterie, intervenants, prochaines étapes, lieu, pré-inscription, FAQ, autres événements.
 * Fonds alternés : brume, sauge, brume, sauge, nuit, brume, sauge, brume, sauge, brume, sauge, forêt, sauge, brume.
 * Guide : docs/page-summit.md.
 */
export default function SummitSheet({ event }: { event: Event }) {
  const { t } = useTranslation();
  const summit = useSummit(event);
  const root = useRef<HTMLDivElement>(null);
  const loops = useLoopControl(root);
  useArrivee(root);
  const nom = event.nom ?? event.titre;

  return (
    <div ref={root} className={cn('ev sm', loops.paused && 'ev-pause')}>
      <SEO title={nom} description={t('summit.seoDescription')} />
      <Hero event={event} summit={summit} controls={<PauseButton paused={loops.paused} onToggle={loops.toggle} />} />
      <Concept summit={summit} />
      <Pourquoi summit={summit} />
      <Objectifs summit={summit} />
      <Programme summit={summit} />
      <Acteurs summit={summit} />
      <Partenaires summit={summit} />
      <Billetterie summit={summit} />
      <Intervenants summit={summit} />
      <Etapes summit={summit} />
      <Lieu summit={summit} />
      <PreInscription />
      <Faq summit={summit} />
      <Autres event={event} />
      {/* Le fil des prochaines étapes se remplit au défilement (la frise de Road to Europe), chargé après l'affichage */}
      <AfterFirstDisplay>
        <EventsFrise scope={root} />
      </AfterFirstDisplay>
    </div>
  );
}
