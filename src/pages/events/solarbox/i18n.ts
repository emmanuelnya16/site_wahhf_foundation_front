import { registerBundle } from '../../../i18n';
import solarboxFr from '../../../locales/solarbox/fr.json';

/**
 * Textes fixes de la fiche SolarBox (lot 15), chargés avec elle seulement (clés solarbox.*). Le contenu du projet est
 * dans src/data/events.ts ; sa traduction (en, de) dans src/locales/events/*.json, sous contenu.solarbox.
 */
registerBundle('solarbox', solarboxFr, {
  en: () => import('../../../locales/solarbox/en.json'),
  de: () => import('../../../locales/solarbox/de.json'),
});
