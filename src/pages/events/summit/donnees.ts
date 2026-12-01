import { useMemo, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../../../i18n';
import type { Event, SummitContenu } from '../../../data/events';
import { SHOW_PROVISIONAL } from '../../../lib/events';
import { INTL_LOCALE, langOf, merge } from '../../../lib/localize';

/** Un fait non confirmé (confirme: false) ne s'affiche qu'en développement et dans l'aperçu, jamais en ligne */
export const affichable = (item: { confirme: boolean }) => item.confirme || SHOW_PROVISIONAL;

/** Le contenu de la fiche dans la langue de la page : le français, avec la surcouche summit.contenu (en, de) */
export function useSummit(event: Event): SummitContenu {
  const { i18n: instance } = useTranslation();
  const lang = langOf(instance.language);
  return useMemo(() => {
    const base = event.summit as SummitContenu;
    if (lang === 'fr') return base;
    const over = i18n.getResource(lang, 'translation', 'summit.contenu');
    return over ? merge(base, over) : base;
  }, [event, lang]);
}

const NB = ' ';
/** Une heure du programme (« 08:00 ») : « 8 h », « 10 h 45 » en français, « 8:00 » en anglais et en allemand */
export function heure(hhmm: string, lang: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  if (langOf(lang) !== 'fr') return `${h}:${String(m).padStart(2, '0')}`;
  return m ? `${h}${NB}h${NB}${String(m).padStart(2, '0')}` : `${h}${NB}h`;
}
/** Une plage horaire : « 8 h – 9 h », « 8:00 – 9:00 », « 8:00–9:00 Uhr » */
export function plage(debut: string, fin: string | undefined, lang: string): string {
  const a = heure(debut, lang);
  if (langOf(lang) === 'de') return `${fin ? `${a}⁠–⁠${heure(fin, lang)}` : a}${NB}Uhr`;
  return fin ? `${a} – ${heure(fin, lang)}` : a;
}

/** Un mois 'AAAA-MM' : « Décembre 2026 », « December 2026 », « Dezember 2026 » (insécable avant l'année) */
export function moisEcrit(mois: string, lang: string): string {
  const texte = new Intl.DateTimeFormat(INTL_LOCALE[langOf(lang)], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${mois}-15T12:00:00Z`)
  );
  return (texte.charAt(0).toUpperCase() + texte.slice(1)).replace(/ (\d{4})$/, `${NB}$1`);
}

/** Le mois en cours, 'AAAA-MM' (heure locale du visiteur) */
export function moisCourant(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/** Décalage d'entrée d'un bloc (keyframes « entree », events-motion.css) */
export const delai = (s: number) => ({ '--delai': `${s}s` }) as CSSProperties;
