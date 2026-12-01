import { useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Gift, Info, Split } from 'lucide-react';
import type { SummitContenu } from '../../../data/events';
import { plage } from './donnees';
import { Tete } from './ui';

/**
 * 5. Le programme (nuit) : quatre onglets, Jour 1 ouvert par défaut. Motif « Tabs » de l'APG (WAI-ARIA) : un seul onglet
 * dans le parcours au clavier (tabindex roulant), flèches gauche et droite, Début et Fin ; l'onglet suit le focus
 * (activation automatique). Chaque panneau : titre et thème du jour, séquences en tickets (horaire, séquence, contenu),
 * l'encadré propre au jour ; la pastille « Gratuit pour les publics WAHHF » sur le Jour 3. Horaires indicatifs.
 */
export default function Programme({ summit }: { summit: SummitContenu }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const jours = summit.programme;
  const [actif, setActif] = useState(0);
  const onglets = useRef<(HTMLButtonElement | null)[]>([]);

  const aller = (i: number) => {
    const n = (i + jours.length) % jours.length;
    setActif(n);
    onglets.current[n]?.focus();
  };
  const clavier = (event: KeyboardEvent<HTMLButtonElement>) => {
    const cibles: Record<string, () => void> = {
      ArrowRight: () => aller(actif + 1),
      ArrowLeft: () => aller(actif - 1),
      Home: () => aller(0),
      End: () => aller(jours.length - 1),
    };
    const action = cibles[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    <section id="programme" className="ev-section ev-programme ev-on-nuit sm-programme scroll-mt-24" aria-labelledby="sm-programme">
      <div className="ev-halo ev-halo-soleil" aria-hidden="true" />
      <div className="ev-halo ev-halo-foret" aria-hidden="true" />
      <div className="ev-container relative grid gap-10">
        <Tete id="sm-programme" cle="programme" lead={summit.progression} />

        <div className="sm-onglets" role="tablist" aria-label={t('summit.programme.onglets')} data-reveal="ev">
          {jours.map((jour, i) => (
            <button
              key={jour.id}
              ref={(el) => {
                onglets.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`sm-onglet-${jour.id}`}
              aria-selected={i === actif}
              aria-controls={`sm-jour-${jour.id}`}
              tabIndex={i === actif ? 0 : -1}
              className="sm-onglet"
              onClick={() => setActif(i)}
              onKeyDown={clavier}
            >
              <span className="sm-onglet-jour">{t('summit.programme.jour', { n: i + 1 })}</span>
              <span className="sm-onglet-titre">{jour.titre}</span>
            </button>
          ))}
        </div>
        <p className="sm-horaires">
          <Clock aria-hidden="true" />
          <span>{t('summit.programme.horaires')}</span>
        </p>

        {jours.map((jour, i) => (
          <div
            key={jour.id}
            id={`sm-jour-${jour.id}`}
            role="tabpanel"
            aria-labelledby={`sm-onglet-${jour.id}`}
            tabIndex={0}
            hidden={i !== actif}
            className="sm-jour"
          >
            {/* Seul le panneau ouvert a son contenu (les autres restent, vides, pour aria-controls) : DOM plus léger */}
            {i === actif && (
              <>
            <div className="sm-jour-tete">
              <h3 className="ev-h3 sm-jour-titre">
                {t('summit.programme.titreJour', { jour: t('summit.programme.jour', { n: i + 1 }), titre: jour.titre, devise: jour.devise })}
              </h3>
              <p className="sm-jour-theme">{jour.theme}</p>
              {jour.gratuit && (
                <p className="sm-pastille-gratuit">
                  <Gift aria-hidden="true" />
                  {t('summit.programme.gratuit')}
                </p>
              )}
            </div>
            <ol className="sm-sequences">
              {jour.sequences.map((s) => (
                <li key={`${s.debut}-${s.titre}`} className={s.parallele ? 'sm-sequence is-parallele' : 'sm-sequence'}>
                  <span className="sm-sequence-heure">{plage(s.debut, s.fin, lang)}</span>
                  <span className="sm-sequence-corps">
                    {s.parallele && (
                      <span className="sm-sequence-parallele">
                        <Split aria-hidden="true" />
                        {t('summit.programme.parallele')}
                      </span>
                    )}
                    <span className="sm-sequence-titre">{s.titre}</span>
                    <span className="sm-sequence-contenu">{s.contenu}</span>
                  </span>
                </li>
              ))}
            </ol>
            {jour.encadre && (
              <aside className="sm-encadre" aria-label={jour.encadre.titre}>
                <Info aria-hidden="true" className="sm-encadre-icone" />
                <div>
                  <p className="sm-encadre-titre">{jour.encadre.titre}</p>
                  <p>{jour.encadre.texte}</p>
                </div>
              </aside>
            )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
