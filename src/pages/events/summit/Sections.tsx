import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Briefcase, Check, Globe, GraduationCap, MapPin, Plus, Ticket, UserRound, type LucideIcon } from 'lucide-react';
import type { Event, SummitContenu } from '../../../data/events';
import { WAHHF_LOGO_URL } from '../../../services/api';
import { eventDate, eventMonth, localizeEvent, pastEvents, upcomingEvents } from '../../../lib/events';
import { langOf } from '../../../lib/localize';
import { cn } from '../../../lib/utils';
import { EvButton } from '../ui';
import { moisCourant, moisEcrit } from './donnees';
import { Lignes, Tete } from './ui';

/** 3. Pourquoi ce sommet (brume) : le constat, puis la valeur ajoutée en trois points */
export function Pourquoi({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section" aria-labelledby="sm-pourquoi">
      <div className="ev-container sm-deux-colonnes">
        <Tete id="sm-pourquoi" cle="pourquoi" lead={summit.constat} />
        <div className="sm-valeur" data-reveal="ev">
          <h3 className="ev-h3">{t('summit.pourquoi.valeur')}</h3>
          <ul className="sm-liste-coche">
            {summit.valeurAjoutee.map((v) => (
              <li key={v}>
                <Check aria-hidden="true" />
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ICONES_OBJECTIFS: Record<SummitContenu['objectifs'][number]['id'], LucideIcon> = {
  business: Briefcase,
  competences: GraduationCap,
  reseau: Globe,
};

/** 4. Les objectifs (sauge) : trois cartes, sans aucun chiffre (les indicateurs du document restent internes) */
export function Objectifs({ summit }: { summit: SummitContenu }) {
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-objectifs">
      <div className="ev-container grid gap-12">
        <Tete id="sm-objectifs" cle="objectifs" />
        <ul className="sm-grille-3">
          {summit.objectifs.map((o) => {
            const Icone = ICONES_OBJECTIFS[o.id];
            return (
              <li key={o.id} className="ev-carte sm-carte-coin sm-objectif" data-reveal="ev">
                <span className="ev-icone" aria-hidden="true">
                  <Icone />
                </span>
                <h3 className="ev-h3">{o.titre}</h3>
                <p className="sm-objectif-sous">{o.sousTitre}</p>
                <ul className="sm-liste-points">
                  {o.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** 6. Les acteurs (brume) : cinq cartes (rôle, contributions, interventions par jour) ; WAHHF Foundation mène à la Simulation */
export function Acteurs({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section" aria-labelledby="sm-acteurs">
      <div className="ev-container grid gap-12">
        <Tete id="sm-acteurs" cle="acteurs" lead={t('summit.acteurs.intro')} />
        <ul className="sm-acteurs">
          {summit.acteurs.map((a) => (
            <li key={a.id} className={cn('ev-carte sm-acteur', a.id === 'wahhf' && 'is-wahhf')} data-reveal="ev">
              <p className="sm-acteur-role ev-label">{a.role}</p>
              <h3 className="ev-h3">{a.nom}</h3>
              <dl className="sm-acteur-faits">
                <div>
                  <dt>{t('summit.acteurs.contributions')}</dt>
                  <dd>{a.contributions}</dd>
                </div>
                <div>
                  <dt>{t('summit.acteurs.interventions')}</dt>
                  <dd>{a.interventions}</dd>
                </div>
              </dl>
              {a.points.length > 0 && (
                <ul className="sm-liste-points">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {a.lien && (
                <Link to={a.lien.to} className="ev-link sm-acteur-lien">
                  {a.lien.libelle}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * 7. Partenaires clés (sauge) : les quatre du document. Le bloc « Partenaires institutionnels » n'apparaît qu'avec des
 * institutions confirmées par écrit (institutionsConfirmees) : jamais un logo ni un « avec le soutien de » avant.
 */
export function Partenaires({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-partenaires">
      <div className="ev-container grid gap-12">
        <Tete id="sm-partenaires" cle="partenaires" />
        <ul className="sm-partenaires">
          {summit.partenairesCles.map((p) => (
            <li key={p.id} className="sm-partenaire" data-reveal="ev">
              {p.logo && (
                <span className="sm-partenaire-logo">
                  <img src={p.logo === 'wahhf' ? WAHHF_LOGO_URL : p.logo} alt="" width={48} height={48} />
                </span>
              )}
              <span>
                <span className="sm-partenaire-nom">{p.nom}</span>
                <span className="sm-partenaire-texte">{p.texte}</span>
              </span>
            </li>
          ))}
        </ul>
        {summit.institutionsConfirmees.length > 0 && (
          <div className="grid gap-4" data-reveal="ev">
            <h3 className="ev-h3">{t('summit.partenaires.institutions')}</h3>
            <ul className="sm-institutions">
              {summit.institutionsConfirmees.map((nom) => (
                <li key={nom}>{nom}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** 8. Billetterie (brume) : deux tickets ; le prix du pass n'est jamais inventé (« annoncé prochainement ») */
export function Billetterie({ summit }: { summit: SummitContenu }) {
  const { t, i18n } = useTranslation();
  const lang = langOf(i18n.language);
  return (
    <section className="ev-section" aria-labelledby="sm-billetterie">
      <div className="ev-container grid gap-12">
        <Tete id="sm-billetterie" cle="billetterie" />
        <ul className="sm-billets">
          {summit.billetterie.map((b) => {
            const prix = b.prix?.[lang]?.trim();
            return (
              <li key={b.id} className={cn('sm-billet', b.gratuit && 'is-gratuit')} data-reveal="ev">
                <span className="sm-billet-souche" aria-hidden="true">
                  <Ticket />
                  <span>{b.gratuit ? t('summit.billetterie.gratuit') : t('summit.billetterie.pass')}</span>
                </span>
                <span className="sm-billet-corps">
                  <span className="sm-billet-titre">{b.titre}</span>
                  <span className="sm-billet-jours">{b.jours}</span>
                  <span className="sm-billet-detail">{prix ?? b.detail}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div data-reveal="ev">
          <EvButton to="#preinscription" variant="nuit" arrow>
            {t('summit.hero.preinscrire')}
          </EvButton>
        </div>
      </div>
    </section>
  );
}

/** 9. Intervenants (sauge) : quatre places « révélé en janvier », silhouette neutre : jamais le visage d'une vraie personne */
export function Intervenants({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-intervenants">
      <div className="ev-container grid gap-12">
        <Tete id="sm-intervenants" cle="intervenants" />
        <ul className="sm-intervenants">
          {summit.intervenantsAVenir.map((p) => (
            <li key={p.id} className="sm-intervenant" data-reveal="ev">
              <span className="sm-silhouette" aria-hidden="true">
                <UserRound strokeWidth={1.25} />
              </span>
              <span className="ev-label sm-intervenant-domaine">{p.domaine}</span>
              <span className="sm-intervenant-texte">{t('summit.intervenants.carte')}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * 10. Prochaines étapes (brume) : le calendrier public, sur la frise des pages Événements (remplie au défilement,
 * étape 4). L'étape du mois en cours est en soleil (« En ce moment ») ; les suivantes restent claires.
 */
export function Etapes({ summit }: { summit: SummitContenu }) {
  const { t, i18n } = useTranslation();
  const courant = moisCourant();
  const enCours = summit.etapes.reduce((dernier, e, i) => (e.mois <= courant ? i : dernier), -1);
  return (
    <section className="ev-section sm-etapes" aria-labelledby="sm-etapes">
      <div className="ev-container">
        <Tete id="sm-etapes" cle="etapes" center />
        <div className="ev-frise">
          <div className="ev-frise-piste" aria-hidden="true">
            <span className="ev-frise-rempli" />
          </div>
          <ol className="ev-frise-liste">
            {summit.etapes.map((e, i) => (
              <li
                key={e.mois}
                className={cn('ev-etape', i === enCours && 'is-en-cours', i < enCours && 'is-passee')}
                aria-current={i === enCours ? 'step' : undefined}
                data-reveal="ev"
              >
                <span className="ev-cercle" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="ev-etape-carte">
                  <p className="ev-etape-heure">
                    {moisEcrit(e.mois, i18n.language)}
                    {i === enCours && <span className="sm-en-cours">{t('summit.etapes.enCours')}</span>}
                  </p>
                  <h3 className="ev-h3">{e.titre}</h3>
                  <p className="ev-text">{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** 11. Le lieu (sauge) : la ville seulement ; pas de carte tant que la salle n'est pas confirmée */
export function Lieu({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-lieu">
      <div className="ev-container sm-lieu">
        <div className="ev-head sm-tete" data-sm-arrivee="">
          <p className="ev-eyebrow">{t('summit.lieu.surtitre')}</p>
          <h2 id="sm-lieu" className="ev-h2">
            <Lignes lignes={[summit.fiche.lieu]} />
          </h2>
        </div>
        <p className="sm-lieu-salle" data-reveal="ev">
          <MapPin aria-hidden="true" />
          <span>{summit.fiche.salle}</span>
        </p>
      </div>
    </section>
  );
}

/** 13. FAQ (sauge) : les sept questions du brief, réponses tirées du document, prudentes sur ce qui n'est pas arrêté */
export function Faq({ summit }: { summit: SummitContenu }) {
  const { t } = useTranslation();
  return (
    <section className="ev-section ev-alt" aria-labelledby="sm-faq">
      <div className="ev-container ev-faq">
        <div className="grid justify-items-start gap-5">
          <Tete id="sm-faq" cle="faq" lead={t('summit.faq.intro')} />
          <EvButton to="/contact" variant="contour" arrow className="mt-2">
            {t('summit.faq.action')}
          </EvButton>
        </div>
        <div className="ev-faq-carte" data-reveal="ev">
          {summit.faq.map((f) => (
            <details key={f.question}>
              <summary>
                <span>{f.question}</span>
                <span className="ev-plus" aria-hidden="true">
                  <Plus className="h-5 w-5" />
                </span>
              </summary>
              <p className="ev-faq-reponse ev-text">{f.reponse}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 14. Autres événements (brume) : les autres fiches, à venir puis passées, en tickets */
export function Autres({ event }: { event: Event }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const autres = [...upcomingEvents(), ...pastEvents()].filter((e) => e.slug !== event.slug).map((e) => localizeEvent(e, lang));
  if (!autres.length) return null;
  return (
    <section className="ev-section" aria-labelledby="sm-autres">
      <div className="ev-container grid gap-12">
        <Tete id="sm-autres" cle="autres" />
        <ul className="sm-autres">
          {autres.map((e) => {
            const nom = e.nom ?? e.titre.replace(/\n/g, ' ');
            const quand = eventDate(e, lang, false) ?? eventMonth(e, lang) ?? t('events.faits.dateBientot');
            const ou = [e.ville, e.pays].filter(Boolean).join(', ');
            return (
              <li key={e.slug} data-reveal="ev">
                <Link to={`/evenements/${e.slug}`} className="sm-autre">
                  <span className="sm-autre-quand ev-label">{quand}</span>
                  <span className="sm-autre-nom">{nom}</span>
                  <span className="sm-autre-ou">{ou}</span>
                  <span className="sm-autre-voir">
                    {t('summit.autres.voir')}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
