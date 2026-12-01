import type { TFunction } from 'i18next';
import i18n from '../i18n';
import { A_LA_UNE, EVENTS, type Event, type EventDomain, type EventSectionKey, type EventSectionText, type EventStatus } from '../data/events';
import { photoOrFallback } from './photos';
import { INTL_LOCALE, langOf, merge } from './localize';
import type { CatalogPhoto } from '../data/photos';
import { VISUELS, type Visuel } from '../data/visuels';

/** Aperçu de production avec les textes provisoires (captures, Lighthouse) : VITE_APERCU_EVENEMENTS=1 au build. */
const PREVIEW = import.meta.env.VITE_APERCU_EVENEMENTS === '1';
/** En développement et dans l'aperçu, les textes « TODO » s'affichent ; en ligne, jamais (contrôle T-01). */
export const SHOW_PROVISIONAL = !import.meta.env.PROD || PREVIEW;

/** Un texte confirmé (sans « TODO ») ; en développement, tout texte compte. */
export const isShown = (text: string | null | undefined): text is string =>
  !!text && (SHOW_PROVISIONAL || !/TODO/.test(text));

/** Les éléments d'une liste dont tous les textes sont affichables. */
export function shownItems<T>(items: readonly T[], texts: (item: T) => (string | null | undefined)[]): T[] {
  return items.filter((item) => texts(item).every((t) => t == null || isShown(t)));
}

/** Page de chaque domaine (comme DOMAINS_DATA, src/services/api.ts) : lien des cartes d'activité */
export const DOMAIN_LINKS: Record<EventDomain, string> = {
  education: '/nos-actions?domaine=education',
  health: '/nos-actions?domaine=sante',
  entrepreneurship: '/nos-actions?domaine=entrepreneuriat',
  environment: '/nos-actions?domaine=environnement',
  rights: '/nos-actions?domaine=droits-inclusion',
  mobility: '/mobilite-langues',
};

/** Statut réel : un événement « à venir » dont la fin est passée est passé ; sans date, il reste à venir. */
export function eventStatus(event: Event, now = Date.now()): EventStatus {
  const end = event.fin ?? event.date ?? finDuMois(event.mois);
  return event.statut === 'a-venir' && end && Date.parse(end) < now ? 'passe' : event.statut;
}

/** Mois seul ('2027-03') : son premier instant et son dernier, heure de Douala ; null sans mois. */
const debutDuMois = (mois: string | null | undefined) => (mois ? `${mois}-01T00:00:00+01:00` : null);
function finDuMois(mois: string | null | undefined): string | null {
  if (!mois) return null;
  const [a, m] = mois.split('-').map(Number);
  const suivant = m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, '0')}`;
  return new Date(Date.parse(`${suivant}-01T00:00:00+01:00`) - 1000).toISOString();
}

/** Instant de début (pour trier) ; sans date, le début du mois prévu ; sans mois non plus, après les autres. */
const startOf = (e: Event, missing: number) => {
  const debut = e.date ?? debutDuMois(e.mois);
  return debut ? Date.parse(debut) : missing;
};

/** Rang « à la une » (A_LA_UNE, src/data/events.ts) : ceux de la liste d'abord, dans son ordre ; les autres ensuite */
const rangUne = (e: Event) => {
  const i = A_LA_UNE.indexOf(e.slug);
  return i < 0 ? A_LA_UNE.length : i;
};

/**
 * Tous les événements : à venir, ceux « à la une » d'abord (lot 14), puis le plus proche ; passés, le plus récent
 * d'abord.
 */
export function upcomingEvents(now = Date.now()) {
  return EVENTS.filter((e) => eventStatus(e, now) === 'a-venir').sort(
    (a, b) => rangUne(a) - rangUne(b) || startOf(a, Infinity) - startOf(b, Infinity)
  );
}
export function pastEvents(now = Date.now()) {
  return EVENTS.filter((e) => eventStatus(e, now) === 'passe').sort((a, b) => startOf(b, -Infinity) - startOf(a, -Infinity));
}
export const eventBySlug = (slug: string | undefined) => EVENTS.find((e) => e.slug === slug) ?? null;

/**
 * Première photo publiable de la liste (repères du catalogue). Lot 14 : un repère de visuel d'illustration
 * (src/data/visuels.ts) donne ce visuel, avec son texte alternatif dans la langue de la page.
 */
export function eventPhoto(ids: readonly string[]): CatalogPhoto | Visuel | null {
  const [first, ...rest] = ids;
  if (!first) return null;
  const visuel = VISUELS[first];
  if (visuel) return { ...visuel, alt: visuel.alts[langOf(i18n.language)] };
  return photoOrFallback(first, ...rest);
}

const NB = ' ';
/** fr-FR, en-GB ou de-DE (src/lib/localize.ts) */
const locale = (lang: string) => INTL_LOCALE[langOf(lang)];
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** « Samedi 25 avril 2026 », « Saturday 25 April 2026 », « Samstag, 25. April 2026 » (heure de Douala), insécable
 *  entre le jour, le mois et l'année ; en milieu de phrase, capital = false garde la minuscule française (« le mardi
 *  19 janvier ») : en allemand, le jour garde sa majuscule. */
export function eventDate(event: Event, lang: string, withWeekday = true, capital = true): string | null {
  if (!event.date) return null;
  const text = new Intl.DateTimeFormat(locale(lang), {
    weekday: withWeekday ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: event.fuseau,
  }).format(new Date(event.date));
  return (capital ? capitalize(text) : text).replace(/(\d+\.?) (\p{L}+) (\d{4})/u, `$1${NB}$2${NB}$3`);
}

/** « Mars 2027 », « March 2027 », « März 2027 » (mois prévu, sans jour), insécable ; null sans mois. */
export function eventMonth(event: Event, lang: string, capital = true): string | null {
  if (!event.mois) return null;
  const text = new Intl.DateTimeFormat(locale(lang), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${event.mois}-15T12:00:00Z`));
  return (capital ? capitalize(text) : text).replace(/ (\d{4})$/, `${NB}$1`);
}

/** La date écrite, sinon « Mars 2027 · dates exactes annoncées très bientôt », sinon « Date annoncée très bientôt ». */
export function eventWhen(event: Event, lang: string, t: TFunction): string {
  const date = eventDate(event, lang);
  if (date) return date;
  const mois = eventMonth(event, lang);
  return mois ? t('events.faits.moisBientot', { mois }) : t('events.faits.dateBientot');
}

/** Une heure (heure de Douala) : « 8 h », « 8 h 30 » en français, « 8:00 » en anglais et en allemand. */
function clock(iso: string, event: Event, lang: string): string {
  const parts = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: event.fuseau })
    .formatToParts(new Date(iso));
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
  if (langOf(lang) !== 'fr') return `${h}:${m}`;
  return m === '00' ? `${h}${NB}h` : `${h}${NB}h${NB}${m}`;
}

/** « 8 h – 21 h » en français, « 8:00 – 21:00 » en anglais, « 8:00–21:00 Uhr » en allemand (heure de Douala) ; null
 *  sans date. */
export function eventHours(event: Event, lang: string): string | null {
  if (!event.date) return null;
  if (langOf(lang) === 'de') {
    // U+2060 (gluon) : la plage ne se coupe pas au tiret (« 8:00– » en fin de ligne)
    return `${event.fin ? `${clock(event.date, event, lang)}⁠–⁠${clock(event.fin, event, lang)}` : clock(event.date, event, lang)}${NB}Uhr`;
  }
  return event.fin ? `${clock(event.date, event, lang)} – ${clock(event.fin, event, lang)}` : clock(event.date, event, lang);
}

/** Heure de début seule : « 9 h », « 9:00 », « 9:00 Uhr » (compte à rebours) ; null sans date. */
export function eventStartTime(event: Event, lang: string): string | null {
  if (!event.date) return null;
  const time = clock(event.date, event, lang);
  return langOf(lang) === 'de' ? `${time}${NB}Uhr` : time;
}

/** Temps restant avant le début, en jours, heures, minutes et secondes (0 partout une fois commencé) ; null sans date. */
export function timeLeft(event: Event, now = Date.now()) {
  if (!event.date) return null;
  let s = Math.max(0, Math.floor((Date.parse(event.date) - now) / 1000));
  const days = Math.floor(s / 86_400);
  s -= days * 86_400;
  const hours = Math.floor(s / 3_600);
  s -= hours * 3_600;
  const minutes = Math.floor(s / 60);
  return { days, hours, minutes, seconds: s - minutes * 60 };
}

/**
 * Phrases qui dépendent des faits (FAQ, appel final) : {{quandOu}}, {{prix}}, {{deVille}} sont remplacés par les faits
 * connus, ou par « annoncé(e) très bientôt » (events.faits.* dans src/locales/events/*.json), jamais par un faux chiffre.
 */
export function fillFacts(text: string, event: Event, t: TFunction, lang: string): string {
  const date = eventDate(event, lang, true, false);
  const mois = date ? null : eventMonth(event, lang, false);
  const ville = event.ville && isShown(event.ville) ? event.ville : null;
  const quandOu = mois
    ? ville
      ? t('events.faits.moisOu', { mois, ville, pays: event.pays })
      : t('events.faits.moisSansVille', { mois, pays: event.pays })
    : date && ville
    ? t('events.faits.quandOu', { date, ville, pays: event.pays })
    : date
      ? t('events.faits.quandSansVille', { date, pays: event.pays })
      : ville
        ? t('events.faits.ouSansDate', { ville, pays: event.pays })
        : t('events.faits.quandOuInconnus', { pays: event.pays });
  // Prix dans la langue de la page ; absent dans cette langue : « annoncé très bientôt », jamais le français
  const prixTexte = event.prix?.[langOf(lang)]?.trim();
  const prix = prixTexte ? t('events.faits.prix', { prix: prixTexte }) : t('events.faits.prixInconnu');
  return text
    .replace('{{quandOu}}', quandOu)
    .replace('{{prix}}', prix)
    .replace('{{deVille}}', ville ? t('events.faits.deVille', { ville }) : '');
}

/** Texte d'une section propre à l'événement, sinon celui de l'i18n (events.<défaut>) */
export function sectionText(event: Event, key: EventSectionKey, field: keyof EventSectionText): string | undefined {
  return event.sections?.[key]?.[field];
}

/** L'événement de démonstration reprend la journée du 25 avril (src/data/events.ts) : il part de sa surcouche. */
const OVERLAY_BASE: Record<string, string> = { 'exemple-a-venir': 'journee-2026-04-25' };

/**
 * Contenu dans la langue de l'interface : le français vient de src/data/events.ts ; l'anglais et l'allemand, de
 * events.contenu.<slug> dans src/locales/events/en.json et de.json (mêmes champs, fusionnés sur le français).
 */
export function localizeEvent(event: Event, lang: string): Event {
  const code = langOf(lang);
  if (code === 'fr') return event;
  let out = event;
  for (const slug of [OVERLAY_BASE[event.slug], event.slug]) {
    if (!slug) continue;
    const over = i18n.getResource(code, 'translation', `events.contenu.${slug}`);
    if (over) out = merge(out, over);
  }
  return out;
}

/** Le titre coupé autour du mot accent : [avant, accent, après] ; accent vide s'il n'est pas dans le titre. */
export function splitAccent(title: string, accent: string): [string, string, string] {
  const i = accent ? title.indexOf(accent) : -1;
  if (i < 0) return [title, '', ''];
  return [title.slice(0, i), accent, title.slice(i + accent.length)];
}
