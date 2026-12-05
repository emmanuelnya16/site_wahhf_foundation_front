import { lazy, useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import type { SolarBoxContenu } from '../../../data/events';
import { useMediaQuery } from '../../../lib/useMediaQuery';
import { AfterFirstDisplay } from '../../../effects/DeferredMotion';
import { SectionHead } from '../ui';
import { CADRE, CELLULES, HAUTEUR, LARGEUR, PORTE_OUVERTE, REFLET, REPERES, fil } from './dessin';

/** Le mouvement de la boîte (GSAP, ScrollTrigger, DrawSVG) : un fichier à part, chargé quand la section approche */
const BoiteMotion = lazy(() => import('./BoiteMotion'));

/** Vrai dès que l'élément arrive à une demi-hauteur d'écran de la vue (comme les Cinq principes) */
function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, near]);
  return near;
}

/** Les quatre lieux que la boîte alimente, en pictogrammes (école, centre de santé, maison, atelier), posés sur le câble */
function Pictos() {
  return (
    <g className="sb-pictos">
      {/* École : toit, porte, drapeau */}
      <g className="sb-picto">
        <path className="sb-picto-mat" d="M248 424 V412" />
        <path className="sb-picto-drapeau" d="M248 412 h10 l-3 4 l3 4 h-10 z" />
        <polygon className="sb-picto-toit" points="230,440 248,424 266,440" />
        <rect className="sb-picto-corps" x="233" y="440" width="30" height="22" />
        <rect className="sb-picto-detail" x="244" y="450" width="8" height="12" />
      </g>
      {/* Centre de santé : la croix (forêt, jamais rouge) */}
      <g className="sb-picto">
        <rect className="sb-picto-corps" x="311" y="428" width="34" height="34" rx="5" />
        <rect className="sb-picto-croix" x="324" y="434" width="8" height="22" rx="1.5" />
        <rect className="sb-picto-croix" x="317" y="441" width="22" height="8" rx="1.5" />
      </g>
      {/* Maison du village */}
      <g className="sb-picto">
        <polygon className="sb-picto-toit" points="388,444 408,426 428,444" />
        <rect className="sb-picto-corps" x="392" y="444" width="32" height="18" />
        <rect className="sb-picto-detail" x="403" y="449" width="10" height="8" />
      </g>
      {/* Atelier, petit commerce : l'auvent */}
      <g className="sb-picto">
        <rect className="sb-picto-corps" x="470" y="438" width="34" height="24" />
        <path className="sb-picto-auvent" d="M467 430 h40 v8 a5 5 0 0 1 -10 0 a5 5 0 0 1 -10 0 a5 5 0 0 1 -10 0 a5 5 0 0 1 -10 0 z" />
        <rect className="sb-picto-detail" x="481" y="447" width="12" height="15" />
      </g>
    </g>
  );
}

/** La SolarBox dessinée, OUVERTE (src/pages/events/solarbox/dessin.ts) ; le mouvement part de la boîte fermée */
function Dessin({ alt }: { alt: string }) {
  return (
    <svg className="sb-svg" viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`} role="img" aria-labelledby="sb-boite-alt" focusable="false">
      <title id="sb-boite-alt">{alt}</title>
      {/* Le soleil */}
      <g className="sb-soleil">
        <circle cx="650" cy="64" r="22" />
        <g className="sb-rayons">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return (
              <line key={i} x1={650 + Math.cos(a) * 32} y1={64 + Math.sin(a) * 32} x2={650 + Math.cos(a) * 44} y2={64 + Math.sin(a) * 44} />
            );
          })}
        </g>
      </g>
      <ellipse className="sb-sol" cx="365" cy="390" rx="300" ry="15" />

      {/* Ce qu'elle alimente : le câble, puis les quatre lieux */}
      <path className="sb-cable" d="M347 386 V466 M224 466 H512" />
      <Pictos />

      {/* Les batteries : derrière la façade quand la boîte est fermée, elles en sortent vers la gauche */}
      <g className="sb-batteries">
        {[194, 221].map((x) => (
          <g key={x}>
            <rect className="sb-borne" x={x + 6} y="319" width="10" height="8" rx="2" />
            <rect className="sb-batterie" x={x} y="325" width="22" height="58" rx="4" />
            <path className="sb-plus" d={`M${x + 6} ${345} h10 M${x + 11} ${340} v10`} />
            <rect className="sb-niveau" x={x + 5} y="360" width="12" height="16" rx="1.5" />
          </g>
        ))}
      </g>

      {/* L'éclairage : un lampadaire à droite de la boîte, et son halo */}
      <circle className="sb-halo" cx="498" cy="238" r="36" />
      <g className="sb-lampe">
        <rect className="sb-lampe-pied" x="510" y="383" width="20" height="6" rx="2" />
        <path className="sb-lampe-mat" d="M520 386 V205 H498 V214" />
        <polygon className="sb-lampe-abat" points="487,214 509,214 513,227 483,227" />
        <circle className="sb-lampe-ampoule" cx="498" cy="231" r="6" />
      </g>

      {/* Les montants du couvercle */}
      <line className="sb-montant" x1="252" y1="232" x2="267" y2="153" />
      <line className="sb-montant" x1="446" y1="232" x2="463" y2="153" />

      {/* La boîte : côté, dessus, façade, ouverture */}
      <polygon className="sb-face-cote" points="450,235 485,213 485,363 450,385" />
      <polygon className="sb-face-haut" points="245,235 280,213 485,213 450,235" />
      <rect className="sb-face-avant" x="245" y="235" width="205" height="150" rx="6" />
      <rect className="sb-ouverture" x="265" y="255" width="165" height="110" rx="4" />

      {/* Les prises et la recharge, dans l'ouverture */}
      <g className="sb-prises">
        <rect className="sb-plaque" x="288" y="280" width="56" height="42" rx="8" />
        <circle className="sb-trou" cx="305" cy="301" r="4.5" />
        <circle className="sb-trou" cx="327" cy="301" r="4.5" />
        <rect className="sb-plaque" x="356" y="280" width="56" height="42" rx="8" />
        <rect className="sb-trou" x="366" y="296" width="14" height="6" rx="1.5" />
        <rect className="sb-trou" x="386" y="296" width="14" height="6" rx="1.5" />
        <path className="sb-cordon" d="M384 322 C384 340 300 330 300 342" />
        <rect className="sb-telephone" x="291" y="338" width="18" height="24" rx="3" />
        <rect className="sb-ecran" x="294" y="342" width="12" height="14" rx="1" />
      </g>

      {/* La porte (ouverte) */}
      <polygon className="sb-porte" points={PORTE_OUVERTE} />

      {/* Le couvercle relevé, panneaux solaires au soleil */}
      <g className="sb-couvercle">
        <polygon className="sb-cadre" points={CADRE} />
        {CELLULES.map((points) => (
          <polygon key={points} className="sb-cellule" points={points} />
        ))}
        <polygon className="sb-reflet" points={REFLET} />
      </g>
    </svg>
  );
}

/** Les fils des étiquettes (tracés au défilement) et leur nœud sur le dessin */
function Fils({ ids }: { ids: SolarBoxContenu['boite']['elements'][number]['id'][] }) {
  return (
    <svg className="sb-svg sb-svg-fils" viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`} aria-hidden="true" focusable="false">
      {ids.map((id) => (
        <path key={id} className="sb-fil" d={fil(REPERES[id])} />
      ))}
      {ids.map((id) => (
        <circle key={id} className="sb-noeud" cx={REPERES[id].cx} cy={REPERES[id].cy} r="4.5" />
      ))}
    </svg>
  );
}

/**
 * La boîte (signature de la fiche SolarBox, lot 15) : une SolarBox dessinée aux couleurs WAHHF (forêt, nuit, soleil,
 * brume ; jamais cœur), qui s'ouvre au défilement dans une scène collée (position: sticky, comme les Cinq principes) :
 * le couvercle se lève, les éléments sortent un à un, chacun avec son étiquette reliée par le fil.
 * - Texte : la même liste (numéro, nom, phrase) à côté du dessin ; le dessin a son texte de remplacement ; étiquettes,
 *   fils et légende d'étape sont aria-hidden. Rien de focalisable dans la scène.
 * - Sans mouvement (mouvement réduit, bouton pause, avant l'arrivée du script) : la boîte ouverte, toutes les étiquettes.
 * - Mouvement : BoiteMotion.tsx, chargé quand la section approche (jamais en mouvement réduit).
 * - Mention « Illustration de principe » : toujours visible, sous le dessin.
 */
export default function Boite({ boite, paused }: { boite: SolarBoxContenu['boite']; paused: boolean }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const ref = useRef<HTMLElement>(null);
  const near = useNear(ref);
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)');
  const ids = boite.elements.map((e) => e.id);

  return (
    <section ref={ref} id="la-boite" className="ev-section ev-alt sb-boite scroll-mt-24" aria-labelledby="sb-boite">
      <div className="ev-container">
        <SectionHead id="sb-boite" eyebrow={boite.surtitre} title={boite.titre} lead={boite.intro} />
      </div>
      <div className="sb-scene">
        <div className="sb-scene-colle">
          <div className="ev-container sb-scene-grille">
            <div className="sb-liste-zone">
              <p className="ev-label sb-liste-titre">{t('solarbox.boite.liste')}</p>
              <ol className="sb-liste">
                {boite.elements.map((el, i) => (
                  <li key={el.id} className="sb-element">
                    <span className="sb-element-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="sb-element-nom">{el.nom}</h3>
                      <p className="ev-text">{el.texte}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="sb-consigne" aria-hidden="true">
                {t('solarbox.boite.consigne')}
              </p>
            </div>
            <div className="sb-figure-zone">
              <figure className="sb-figure">
                <div className="sb-dessin-carte">
                  <div className="sb-dessin">
                    <Dessin alt={t('solarbox.boite.alt')} />
                    <Fils ids={ids} />
                    {boite.elements.map((el, i) => {
                      const r = REPERES[el.id];
                      const style = { '--x': `${(r.x / LARGEUR) * 100}%`, '--y': `${(r.y / HAUTEUR) * 100}%` } as CSSProperties;
                      return (
                        <span key={el.id} className={`sb-etiquette is-${r.cote}`} style={style} aria-hidden="true">
                          <span className="sb-etiquette-corps">
                            <span className="sb-etiquette-num">{i + 1}</span>
                            <span className="sb-etiquette-nom">{el.nom}</span>
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
                {/* Téléphone, scène collée : l'étape en cours sous le dessin (la liste suit la scène) */}
                <div className="sb-etapes" aria-hidden="true">
                  <p className="sb-etape is-consigne">{t('solarbox.boite.consigne')}</p>
                  {boite.elements.map((el, i) => (
                    <p key={el.id} className="sb-etape">
                      <span className="sb-etiquette-num">{i + 1}</span>
                      <span>
                        <strong>{el.nom}</strong> {el.texte}
                      </span>
                    </p>
                  ))}
                </div>
                <figcaption className="sb-mention">{t('solarbox.boite.mention')}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
      {near && !reduce && (
        <AfterFirstDisplay>
          <BoiteMotion scope={ref} lang={lang} paused={paused} />
        </AfterFirstDisplay>
      )}
    </section>
  );
}
