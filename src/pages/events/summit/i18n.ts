import { registerBundle } from '../../../i18n';
import summitFr from '../../../locales/summit/fr.json';

/**
 * Textes de la fiche IROKO Innovation Summit (lot 14), chargés avec elle seulement : les textes fixes (summit.*) et, en
 * anglais et en allemand, la traduction de son contenu (summit.contenu, fusionné sur le français de src/data/events.ts).
 */
registerBundle('summit', summitFr, {
  en: () => import('../../../locales/summit/en.json'),
  de: () => import('../../../locales/summit/de.json'),
});
