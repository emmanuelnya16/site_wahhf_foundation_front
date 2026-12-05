import type { PhotoAlbumId } from './photos';

/**
 * Événements de la fondation (lot 7.9) : pages /evenements et /evenements/:slug (src/pages/events/).
 *
 * Règles de contenu (src/lib/events.ts) :
 * - un texte qui contient « TODO » est provisoire : il s'affiche en développement (et dans l'aperçu
 *   VITE_APERCU_EVENEMENTS=1), jamais sur le site en ligne ;
 * - une section ne s'affiche que si elle a au moins un élément confirmé ; une fiche sans programme n'a pas de section
 *   programme vide ;
 * - les photos sont des repères du catalogue (docs/photos-catalogue.md), dans l'ordre de préférence : la première
 *   publiable est prise (photoOrFallback), les suivantes remplacent une photo qui attend l'accord des parents.
 * Questions à la fondation : docs/contenus-a-fournir.md, questions 156 et suivantes.
 */

export type EventStatus = 'a-venir' | 'passe';

/** Icônes disponibles pour les cartes (associées à lucide-react dans src/pages/events/ui.tsx) */
export type EventIcon =
  | 'emploi'
  | 'boussole'
  | 'pays'
  | 'alerte'
  | 'gratuit'
  | 'reseau'
  | 'professeur'
  | 'voyage'
  | 'logiciel'
  | 'startup'
  | 'hopital'
  | 'subvention'
  | 'transfert'
  | 'ecoute'
  | 'parcours'
  | 'partenaires'
  | 'temoignages'
  | 'presentation'
  | 'echange'
  | 'atelier'
  | 'rencontre'
  | 'education'
  | 'sante'
  | 'langues'
  | 'communaute'
  // Lot 15 (SolarBox) : la nuit, le froid, la recharge, l'école, le village, la boutique, le soleil
  | 'lune'
  | 'froid'
  | 'recharge'
  | 'ecole'
  | 'village'
  | 'boutique'
  | 'soleil';

/** Carte à icône : « Pourquoi venir », « Le programme en un coup d'œil » */
export interface EventCard {
  icon: EventIcon;
  titre: string;
  texte: string;
  /** Petit libellé à la place du numéro de la carte (« Jour 1 ») */
  etiquette?: string;
}

/** Un temps du déroulé de la journée */
export interface EventStep {
  /** « 8 h 00 » ; absent pour une étape de parcours (Road to Europe) */
  heure?: string;
  titre: string;
  texte: string;
  lien?: { libelle: string; to: string };
}

/** Domaines de la fondation (clés de nav.domains dans src/locales/*.json) */
export type EventDomain = 'education' | 'health' | 'entrepreneurship' | 'environment' | 'rights' | 'mobility';

/**
 * Une activité (cartes couleur, 4 ou 6) : titre, et au choix un texte, une étiquette libre ou un domaine (étiquette =
 * nom du domaine, lien vers sa page). Photo du catalogue, ou aucune : la carte montre alors une grande icône sur aplat.
 */
export interface EventActivity {
  icon: EventIcon;
  titre: string;
  /** Facultatif : sans texte, la carte n'a pas de paragraphe */
  texte?: string;
  etiquette?: string;
  domaine?: EventDomain;
  /** Repères du catalogue, par ordre de préférence ; [] : variante sans photo (grande icône sur aplat) */
  photo: readonly string[];
  /** Lien de la carte (rond flèche) ; par défaut, la page du domaine */
  to?: string;
}

export interface EventOrganizer {
  nom: string;
  /** Logo (adresse d'image), ou null : le nom s'écrit en texte */
  logo: string | null;
  url?: string;
}

export interface EventFaq {
  question: string;
  /** Peut contenir {{quandOu}}, {{prix}} : remplacés par les faits, ou par « annoncé très bientôt » (src/lib/events.ts) */
  reponse: string;
}

/** Textes propres à une section (surtitre, titre, phrase, boutons) ; à défaut, ceux de src/locales/events/*.json */
export interface EventSectionText {
  surtitre?: string;
  /** \n : retour à la ligne voulu (titres sur 2 ou 3 lignes, comme la référence) */
  titre?: string;
  intro?: string;
  action?: string;
  action2?: string;
  /** Libellé du panneau lieu (hero) */
  etiquette?: string;
  /** Lot 14 : mention posée sur la photo du hero (« Visuel d'illustration ») */
  legende?: string;
  /** Lot 14 : cible du premier bouton (programme : « #deroule » par défaut) */
  lien?: string;
  /** Lot 14 : cible du second bouton ; null : pas de second bouton */
  lien2?: string | null;
}
export type EventSectionKey = 'hero' | 'compte' | 'pourquoi' | 'route' | 'voies' | 'programme' | 'partenaires' | 'parents' | 'faq' | 'blog' | 'final';

/** Carte « Sponsors et partenaires » */
export interface EventSupportCard {
  ton: 'soleil' | 'nuit';
  surtitre: string;
  titre: string;
  texte: string;
  /** Lot 15 : facultatif ; sans adresse, la carte n'est pas un lien (pas de flèche) */
  to?: string;
  /** Lot 15 : logo (adresse d'image, ou 'wahhf'), sur une pastille papier en haut de la carte */
  logo?: string;
}

/** Carte « À lire avant de partir » : complète les actualités publiées (moins de 3) avec les guides du site */
export interface EventGuideCard {
  icon: EventIcon;
  surtitre: string;
  titre: string;
  texte: string;
  lien: string;
  to: string;
}

/** Un texte écrit par la fondation dans les trois langues du site (prix d'un événement…) */
export interface TexteTraduit {
  fr: string;
  en: string;
  de: string;
}

/**
 * Lot 14 : contenu d'une fiche « sommet » (IROKO Innovation Summit 2027), au gabarit propre
 * (src/pages/events/summit/). Tiré du document de cadrage (sections 0 à 4 et calendrier public de la section 6),
 * sans ce qui est interne à l'organisation : budget, indicateurs chiffrés, sponsoring, feuille de route, signatures.
 * confirme: false : affiché seulement en développement (et dans l'aperçu VITE_APERCU_EVENEMENTS=1), jamais en ligne.
 */
export interface SummitSequence {
  /** « 08:00 » (heure locale) ; affichée « 8 h » en français, « 8:00 » en anglais et en allemand */
  debut: string;
  fin?: string;
  titre: string;
  contenu: string;
  /** Séquence qui a lieu en même temps que la précédente (ateliers, formations) */
  parallele?: boolean;
}
export interface SummitJour {
  id: 'j1' | 'j2' | 'j3' | 'j4';
  /** « Ouverture » */
  titre: string;
  /** « De l'idée au brevet » */
  devise: string;
  theme: string;
  sequences: SummitSequence[];
  /** Encadré propre au jour : focus du panel, format des ateliers, Clinique de l'Innovation */
  encadre?: { titre: string; texte: string };
  /** Pastille « Gratuit pour les publics WAHHF » */
  gratuit?: boolean;
}
export interface SummitActeur {
  id: 'engineering' | 'pi' | 'wahhf' | 'allemagne' | 'cote-ivoire';
  nom: string;
  role: string;
  contributions: string;
  /** Interventions au programme, jour par jour */
  interventions: string;
  /** Ce que l'acteur prépare pour le sommet (section 4 du document) */
  points: string[];
  /** Lien vers une page du site (la Simulation solidaire pour la WAHHF Foundation) */
  lien?: { libelle: string; to: string };
}
export interface SummitContenu {
  /** « Concevez-le. Simulez-le. Protégez-le. » : la pastille du hero et l'appel final */
  message: string;
  /** Dates proposées par le document : jamais en ligne tant qu'elles ne sont pas confirmées */
  datesProposees: { texte: string; confirme: boolean };
  /** « Pourquoi venir » : les 4 cartes de la fiche Road to Europe */
  pourquoi: EventCard[];
  constat: string;
  valeurAjoutee: string[];
  objectifs: { id: 'business' | 'competences' | 'reseau'; titre: string; sousTitre: string; points: string[] }[];
  /** true : « Horaires indicatifs, ajustés selon la disponibilité des intervenants » */
  horairesIndicatifs: boolean;
  programme: SummitJour[];
  acteurs: SummitActeur[];
  /** Partenaires clés : les cartes couleur de la fiche Road to Europe (Activities) */
  partenairesCles: { id: string; nom: string; role: string; texte: string; icon: EventIcon }[];
  /** Institutions confirmées par écrit ; vide : le bloc « Partenaires institutionnels » ne s'affiche pas */
  institutionsConfirmees: string[];
  /** Billetterie : les deux cartes couleur de la fiche Road to Europe (Support) */
  billetterie: { id: 'pass' | 'jour3'; titre: string; jours: string; detail: string; prix: TexteTraduit | null; gratuit: boolean }[];
  /** Calendrier public (section 6 du document), sur la frise : mois 'AAAA-MM' */
  etapes: { mois: string; titre: string; texte: string }[];
  faq: EventFaq[];
}

/**
 * Lot 15 : contenu de la fiche SolarBox (projet en préparation, porté par IROKO Ventures, présenté avec WAHHF
 * Foundation ; src/pages/events/solarbox/). Les textes de vision sont des intentions, au futur ou au conditionnel,
 * affichés en ligne ; ce qui attend une confirmation porte confirme: false (développement et aperçu seulement).
 * Anglais et allemand : events.contenu.solarbox.solarbox dans src/locales/events/en.json et de.json.
 */
export interface SolarBoxTete {
  surtitre: string;
  /** \n : retour à la ligne voulu */
  titre: string;
  intro?: string;
}
/** Les éléments de la boîte, dans l'ordre où ils sortent (la signature de la fiche) */
export type SolarBoxElementId = 'panneaux' | 'batteries' | 'prises' | 'eclairage' | 'usages';
export interface SolarBoxContenu {
  /** Pastille de l'en-tête : « Projet IROKO Ventures · présenté avec WAHHF Foundation » */
  etiquette: string;
  /** Ticket « Type » : « Présentation du projet » */
  type: string;
  /** Ticket « Porté par » */
  porteur: string;
  /** Mots du bandeau, dans la langue de la page */
  bandeau: string[];
  /** Le constat : trois cartes coin feuille (la nuit sans lumière, les médicaments sans froid, le téléphone sans recharge) */
  constat: SolarBoxTete & { cartes: EventCard[] };
  /** La boîte : intro = la vision ; les éléments étiquetés (illustration de principe) */
  boite: SolarBoxTete & { elements: { id: SolarBoxElementId; nom: string; texte: string }[] };
  /** Ce qu'elle pourra alimenter : 4 usages, chacun relié à un domaine de la fondation */
  usages: SolarBoxTete & { cartes: { id: 'ecole' | 'sante' | 'village' | 'entrepreneur'; icon: EventIcon; titre: string; texte: string; domaine: EventDomain }[] };
  /** Les jeunes au cœur du projet : intro, points (intentions), lien vers le domaine Entrepreneuriat des jeunes */
  jeunes: SolarBoxTete & { titrePoints: string; points: string[]; lien: string };
  /** Qui porte le projet : « présenté avec WAHHF Foundation » est confirmé ; le rôle détaillé de la fondation ne l'est pas */
  roles: SolarBoxTete & {
    iroko: { surtitre: string; texte: string };
    wahhf: { surtitre: string; texte: string };
    wahhfDetail: { texte: string; confirme: boolean };
  };
  /** Le chemin, sans dates : prototype, premier site pilote, d'autres lieux */
  chemin: SolarBoxTete & { etapes: { titre: string; texte: string }[] };
  /** Programme de la présentation : à confirmer */
  programme: SolarBoxTete & { confirme: boolean; temps: EventCard[] };
  faq: SolarBoxTete & { action: string; questions: EventFaq[] };
}

export interface Event {
  slug: string;
  /** Nom court de l'événement (liste, titre de l'onglet) ; à défaut, le titre */
  nom?: string;
  /** Texte de la pastille du hero (à la place du libellé par défaut), et sa langue s'il n'est pas en français */
  pastille?: { texte: string; lang?: string };
  /** Statut saisi ; un événement « à venir » dont la fin est passée est traité comme passé (src/lib/events.ts) */
  statut: EventStatus;
  /** Titre (h1), écrit tel qu'il doit se lire */
  titre: string;
  /** Partie du titre soulignée d'un trait soleil (mot accent) ; doit figurer telle quelle dans le titre (\n : ligne) */
  motAccent: string;
  accroche: string;
  /** Début, ISO 8601 avec le décalage du fuseau Africa/Douala (+01:00, pas d'heure d'été) ; null : « annoncée très bientôt » */
  date: string | null;
  /** Fin, même format ; null si inconnue */
  fin: string | null;
  /** Mois prévu quand le jour n'est pas encore fixé (date null) : 'AAAA-MM'. Affiché « mars 2027 », jamais un faux jour */
  mois?: string | null;
  /** Fuseau du lieu : Douala (UTC+1), Abidjan (UTC+0) */
  fuseau: 'Africa/Douala' | 'Africa/Abidjan';
  /** Lot 14 : false : pas de drapeau du Cameroun sur le panneau lieu (événement hors du Cameroun) */
  drapeau?: boolean;
  /** Nom de la salle ; null : inconnu */
  lieu: string | null;
  /** null tant qu'elle n'est pas confirmée */
  ville: string | null;
  pays: string;
  /** null : jamais affiché (seulement si le chiffre vient d'une vraie source) */
  placesRestantes: number | null;
  /** Adresse du formulaire d'inscription, ou null */
  lienInscription: string | null;
  /**
   * Prix dans les trois langues (lot 7.10 : jamais de français sur les pages anglaise et allemande) ; null, ou texte
   * vide dans une langue : « annoncé très bientôt » dans cette langue.
   */
  prix?: TexteTraduit | null;
  /** Textes propres aux sections */
  sections?: Partial<Record<EventSectionKey, EventSectionText>>;
  /** Mots du bandeau, chacun dans sa langue ; à défaut, les six domaines en allemand */
  bandeau?: { mot: string; lang: string }[];
  /** Nom du bandeau pour les lecteurs d'écran, quand il a ses propres mots ; à défaut, events.ticker.label (six domaines) */
  bandeauLabel?: string;
  /** Cartes « Sponsors et partenaires » ; à défaut, celles de l'i18n (Agir) */
  soutien?: EventSupportCard[];
  /** « À lire avant de partir » : guides qui complètent les actualités publiées */
  blog?: EventGuideCard[];
  photoHero: readonly string[];
  organisateurs: EventOrganizer[];
  pourquoi: EventCard[];
  deroule: EventStep[];
  activites: EventActivity[];
  tempsForts: EventCard[];
  /** Identifiants de src/data/team.ts */
  intervenants: string[];
  /** Listes des parents ; titrePromesses / titreJamais remplacent les intitulés par défaut de l'i18n */
  parents: { promesses: string[]; jamais: string[]; titrePromesses?: string; titreJamais?: string };
  photoParents: readonly string[];
  faq: EventFaq[];
  photoFinale: readonly string[];
  /** Album de la galerie (src/data/photos.ts), ou null */
  galerieAlbum: PhotoAlbumId | null;
  /** Événement de démonstration (développement seulement) */
  demo?: boolean;
  /** Lot 14 : fiche au gabarit propre (src/pages/events/summit/) à la place de la fiche commune ; lot 15 : SolarBox */
  gabarit?: 'summit' | 'solarbox';
  /** Lot 14 : couverture graphique en SVG à la place d'une photo (aucune photo de l'événement : jamais de fausse photo) */
  couverture?: 'summit' | 'solarbox';
  /** Lot 14 : sur les cartes (liste, /accueil) : étiquette (l'organisateur) et pastille (la durée) */
  carte?: { etiquette: string; pastille: string };
  /** Libellé du bouton d'inscription des cartes, à la place de « S'inscrire » (« Me pré-inscrire ») */
  libelleInscription?: string;
  /** Lot 14 : contenu de la fiche « sommet » */
  summit?: SummitContenu;
  /** Lot 15 : contenu de la fiche SolarBox */
  solarbox?: SolarBoxContenu;
}

/**
 * Journée du 25 avril 2026 à l'Albatros Hotel. Faits sûrs : ceux de la banderole (photo A02) : WAHHF Foundation,
 * « Sowing hope harvesting change », « Bâtir l'Afrique qui nourrit, soigne et instruit sa jeunesse », Albatros Hotel,
 * 25 avril 2026, 8 h à 21 h ; ses « Activités » (six) et ses « Points forts » (quatre), publiés le 20 novembre 2026 à
 * la demande de la fondation (phrases des points forts fournies par elle). Le reste (déroulé, temps forts, parents,
 * FAQ) attend ses réponses (TODO) et reste masqué en ligne.
 */
const JOURNEE_2026_04_25: Event = {
  slug: 'journee-2026-04-25',
  statut: 'passe',
  pastille: { texte: 'Sowing hope, harvesting change', lang: 'en' },
  titre: 'Journée du 25 avril 2026 à l’Albatros Hotel',
  motAccent: '25 avril 2026',
  accroche: 'Bâtir l’Afrique qui nourrit, soigne et instruit sa jeunesse.',
  date: '2026-04-25T08:00:00+01:00',
  fin: '2026-04-25T21:00:00+01:00',
  fuseau: 'Africa/Douala',
  lieu: 'Albatros Hotel',
  // Ville donnée par la fondation le 27 novembre 2026 (« Après Yaoundé en avril 2026, cap sur Douala en mars 2027 »)
  ville: 'Yaoundé',
  pays: 'Cameroun',
  placesRestantes: null,
  lienInscription: null,
  // A27 (salle comble) attend l'accord des parents ; en ligne : A68 (intervenant sur scène, portrait), puis A30
  photoHero: ['A27', 'A68', 'A30'],
  organisateurs: [
    { nom: 'WAHHF Foundation', logo: 'wahhf' },
    { nom: 'Partenaire de la journée (TODO)', logo: null },
  ],
  // « Points forts » de la banderole ; phrases fournies par la fondation (20 novembre 2026)
  pourquoi: [
    { icon: 'gratuit', titre: 'Gratuit', texte: 'L’entrée et les formations sont gratuites.' },
    { icon: 'reseau', titre: 'Networking professionnel', texte: 'Rencontrer des professionnels et élargir son réseau.' },
    { icon: 'professeur', titre: 'Un professeur venu d’Allemagne', texte: 'Un professeur d’Allemagne présent sur place.' },
    { icon: 'voyage', titre: 'Accompagnement voyage', texte: 'Un accompagnement pour préparer un projet de voyage.' },
  ],
  deroule: [
    { heure: '8 h 00', titre: 'Accueil des participants (TODO)', texte: 'Ouverture des portes à 8 h (banderole) ; déroulé à confirmer (TODO).' },
    { heure: '9 h 00 (TODO)', titre: 'Présentation de la fondation (TODO)', texte: 'Les six domaines d’action présentés au public (TODO).', lien: { libelle: 'Nos actions', to: '/nos-actions' } },
    { heure: '11 h 00 (TODO)', titre: 'Études et formation en Europe (TODO)', texte: 'Présentation sur les études en Allemagne (TODO).', lien: { libelle: 'Mobilité & Langues', to: '/mobilite-langues' } },
    { heure: '14 h 00 (TODO)', titre: 'Échanges avec le public (TODO)', texte: 'Questions de la salle au micro (TODO).' },
    { heure: '21 h 00', titre: 'Clôture (TODO)', texte: 'Fin de la journée à 21 h (banderole) ; contenu à confirmer (TODO).' },
  ],
  // « Activités » de la banderole : titre et domaine seulement (étiquette et lien), aucune description.
  // Photos : A17 (attend l'accord des parents ; en ligne, A66), A22, A41, A71 ; hôpitaux et subvention sans photo.
  activites: [
    { icon: 'education', titre: 'Formations gratuites', domaine: 'education', photo: ['A17', 'A66'] },
    { icon: 'logiciel', titre: 'Logiciels gratuits', domaine: 'education', photo: ['A22'] },
    { icon: 'startup', titre: 'Accompagnement des startups', domaine: 'entrepreneurship', photo: ['A41'] },
    { icon: 'hopital', titre: 'Équipement des hôpitaux', domaine: 'health', photo: [] },
    { icon: 'subvention', titre: 'Subvention du meilleur projet', domaine: 'entrepreneurship', photo: [] },
    { icon: 'transfert', titre: 'Transfert technologique Allemagne–Cameroun', domaine: 'mobility', photo: ['A71'] },
  ],
  tempsForts: [
    { icon: 'presentation', titre: 'Comprendre (TODO)', texte: 'Premier temps fort de la journée : à fournir (TODO).' },
    { icon: 'echange', titre: 'Échanger (TODO)', texte: 'Deuxième temps fort : à fournir (TODO).' },
    { icon: 'atelier', titre: 'Pratiquer (TODO)', texte: 'Troisième temps fort : à fournir (TODO).' },
    { icon: 'rencontre', titre: 'Rencontrer (TODO)', texte: 'Quatrième temps fort : à fournir (TODO).' },
  ],
  intervenants: [], // TODO (fondation) : qui a pris la parole le 25 avril
  parents: {
    promesses: [
      'Une autorisation écrite des parents pour chaque mineur (TODO : à faire valider par la fondation)',
      'Des jeunes encadrés par l’équipe de la fondation pendant toute la journée (TODO : à faire valider)',
      'Une entrée gratuite, ou un prix clair annoncé à l’avance (TODO : à faire valider)',
    ],
    jamais: [
      'Une promesse de visa (TODO : à faire valider)',
      'Une promesse d’emploi (TODO : à faire valider)',
      'Des frais cachés ou payés à un intermédiaire (TODO : à faire valider)',
    ],
  },
  // A88, A34 et A31 attendent l'accord (jeunes reconnaissables)
  photoParents: ['A88', 'A99'],
  faq: [
    { question: 'Où et quand la journée a-t-elle eu lieu ? (TODO)', reponse: 'À l’Albatros Hotel de Yaoundé, le 25 avril 2026, de 8 h à 21 h (banderole).' },
    { question: 'À qui s’adressait la journée ? (TODO)', reponse: 'Réponse à fournir par la fondation (TODO).' },
    { question: 'L’entrée était-elle payante ? (TODO)', reponse: 'Réponse à fournir par la fondation (TODO).' },
    { question: 'Les mineurs pouvaient-ils venir seuls ? (TODO)', reponse: 'Réponse à fournir par la fondation (TODO).' },
    { question: 'Une prochaine édition est-elle prévue ? (TODO)', reponse: 'Réponse à fournir par la fondation (TODO).' },
    { question: 'Comment proposer un partenariat ? (TODO)', reponse: 'Par la page Agir, rubrique partenaire (TODO : à confirmer).' },
  ],
  // B26 (votre brief) vient de l'album « Terrain agricole » et attend l'accord des parents ; en ligne : A61
  photoFinale: ['B26', 'A61'],
  galerieAlbum: 'journee-2026-04-25',
};

/** Date de l'événement de démonstration : dans 60 jours, à 9 h (heure de Douala) */
function demoDate(days: number, hour: number) {
  const day = new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
  return `${day}T${String(hour).padStart(2, '0')}:00:00+01:00`;
}

/**
 * Événement « à venir » de démonstration : seulement en développement et dans l'aperçu (VITE_APERCU_EVENEMENTS=1),
 * pour tester le compte à rebours, les places restantes et le bouton d'inscription. Jamais en ligne.
 */
const DEMO: Event = {
  ...JOURNEE_2026_04_25,
  slug: 'exemple-a-venir',
  statut: 'a-venir',
  pastille: undefined,
  titre: 'Prochaine journée de la fondation (TODO)',
  motAccent: 'journée',
  accroche: 'Événement d’exemple pour tester la page : textes, date et lieu à remplacer (TODO).',
  date: demoDate(60, 9),
  fin: demoDate(60, 18),
  ville: 'Yaoundé (TODO)',
  placesRestantes: 42,
  lienInscription: '/candidater',
  intervenants: ['marrion-watio-notesse', 'christian-wilberg', 'christian-toralf-weber', 'wilfried'],
  galerieAlbum: null,
  demo: true,
};

const SHOW_DEMO = import.meta.env.DEV;

/** Typographie française du site (contrat §4.1) : apostrophe ’ et espace insécable avant : ; ! ? » et après « */
const fr = (text: string) =>
  text.replace(/'/g, '’').replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
function frAll<T>(value: T): T {
  if (typeof value === 'string') return fr(value) as T;
  if (Array.isArray(value)) return value.map(frAll) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, k === 'to' || k === 'lang' || k === 'icon' || k === 'ton' || k === 'prix' ? v : frAll(v)])) as T;
  return value;
}

/**
 * Faits de Wahhfjobs & Road to Europe Week (deuxième édition, 27 novembre 2026 : « Après Yaoundé en avril 2026, cap sur
 * Douala en mars 2027 »), à compléter par la fondation. null : la page affiche « annoncé(e) très bientôt » à la place,
 * jamais un faux chiffre.
 * - date / fin : ISO 8601 avec +01:00 (heure de Douala), par exemple '2027-03-08T08:00:00+01:00' ; tant qu'ils
 *   manquent, mois ('2027-03') s'affiche « mars 2027 · dates exactes annoncées très bientôt »
 * - ville : 'Douala' ; salle : nom de la salle
 * - prix : dans les trois langues, par exemple { fr: 'Gratuit', en: 'Free', de: 'Kostenlos' } ou
 *   { fr: '5 000 FCFA', en: '5,000 FCFA', de: '5.000 FCFA' }
 * - placesRestantes : un nombre tenu à jour, ou null pour ne pas l'afficher
 * - inscription : adresse du formulaire, lien WhatsApp ou '/candidater'
 */
export const ROAD_TO_EUROPE_FAITS = {
  date: null as string | null,
  fin: null as string | null,
  mois: '2027-03' as string | null,
  ville: 'Douala' as string | null,
  salle: null as string | null,
  prix: null as TexteTraduit | null,
  placesRestantes: null as number | null,
  inscription: null as string | null,
};

/**
 * Wahhfjobs & Road to Europe Week (brief du 21 novembre 2026, puis 27 novembre 2026) : la deuxième édition, à Douala en
 * mars 2027, avec le groupe IROKO, pour aider à l'immigration, à l'installation ou à l'expatriation. Une semaine, un
 * secteur par jour (programme proposé par la fondation). L'adresse reste /evenements/road-to-europe.
 * Textes français fournis par la fondation ; anglais et allemand proposés dans src/locales/events/en.json et de.json (contenu).
 */
const ROAD_TO_EUROPE: Event = frAll({
  slug: 'road-to-europe',
  nom: 'Wahhfjobs & Road to Europe Week',
  statut: 'a-venir',
  pastille: { texte: 'Après Yaoundé en avril 2026, cap sur Douala en mars 2027' },
  titre: "Votre route vers\nl'Europe\ncommence ici.",
  motAccent: "l'Europe",
  accroche: "Wahhfjobs & Road to Europe Week : cinq jours à Douala, avec le groupe IROKO, pour préparer votre départ, votre installation ou votre expatriation. Chaque jour, un secteur, ses métiers et ses formations ; le quatrième, toutes les informations sur les visas et l'installation.",
  date: ROAD_TO_EUROPE_FAITS.date,
  fin: ROAD_TO_EUROPE_FAITS.fin,
  mois: ROAD_TO_EUROPE_FAITS.mois,
  fuseau: 'Africa/Douala',
  lieu: ROAD_TO_EUROPE_FAITS.salle,
  ville: ROAD_TO_EUROPE_FAITS.ville,
  pays: 'Cameroun',
  placesRestantes: ROAD_TO_EUROPE_FAITS.placesRestantes,
  lienInscription: ROAD_TO_EUROPE_FAITS.inscription,
  prix: ROAD_TO_EUROPE_FAITS.prix,
  // B73 (jeune au sommet) et B85 attendent l'accord des parents ; en ligne, B44 (membre de l'équipe devant le lac)
  photoHero: ['B73', 'B44'],
  organisateurs: [
    { nom: 'WAHHF Foundation', logo: 'wahhf' },
    { nom: 'IROKO Group', logo: '/logos-partenaires/iroko.webp' },
  ],
  sections: {
    hero: { action: 'Réserver ma place', action2: 'Voir le programme', etiquette: 'La semaine a lieu à' },
    compte: { titre: 'Le compte à rebours a commencé' },
    pourquoi: {
      surtitre: 'Pourquoi venir',
      titre: 'Une semaine pour changer de trajectoire.',
      intro: "Beaucoup de jeunes perdent du temps et de l'argent faute d'informations fiables. Road to Europe vous donne les bonnes cartes, au bon moment.",
    },
    route: {
      surtitre: 'Votre route',
      titre: "Cinq étapes jusqu'en Europe.",
      intro: "Le chemin demande des efforts, mais il est balisé. À Road to Europe, chaque étape est expliquée par des personnes qui l'ont vécue.",
    },
    voies: {
      surtitre: "Les voies vers l'Europe",
      titre: "Quatre voies légales vers l'Europe.",
      intro: "Chaque voie a ses conditions, ses délais et ses chances, et elles changent d'un pays à l'autre. Découvrez celle qui vous ressemble.",
    },
    programme: {
      surtitre: 'Le programme de la semaine',
      titre: 'Une semaine, cinq journées.',
      intro: "Chaque jour, un secteur : ses métiers, ses formations, et les démarches pour partir, s'installer ou s'expatrier.",
      action: 'Programme complet',
      action2: 'Les intervenants',
    },
    partenaires: {
      surtitre: 'Sponsors et partenaires',
      titre: "Faites partie de l'aventure.",
      intro: 'Entreprises, écoles, institutions et médias : rejoignez Road to Europe et rencontrez une jeunesse motivée.',
    },
    parents: {
      surtitre: 'Pour les parents',
      titre: 'Votre confiance compte.\nVoici nos\nengagements.',
      intro: "Road to Europe est organisé par WAHHF Foundation, une fondation identifiée et joignable, qui accompagne des jeunes dans leur projet vers l'Europe.",
    },
    faq: {
      surtitre: 'Vos questions',
      titre: 'Des réponses claires.',
      intro: "Les questions que l'on nous pose le plus souvent.",
      action: 'Nous écrire',
    },
    blog: { surtitre: 'Le blog', titre: 'À lire avant de partir.' },
    final: {
      titre: "Prenez la bonne route\nvers l'Europe.",
      intro: 'Ne laissez pas votre projet attendre : réservez votre place et repartez{{deVille}} avec un plan.',
      action: 'Réserver ma place',
      action2: 'Nous écrire',
    },
  },
  bandeauLabel: 'Les 10 pays de Road to Europe',
  bandeau: [
    { mot: 'Deutschland', lang: 'de' },
    { mot: 'Lëtzebuerg', lang: 'lb' },
    { mot: 'Slovenija', lang: 'sl' },
    { mot: 'Italia', lang: 'it' },
    { mot: 'Ελλάδα', lang: 'el' },
    { mot: 'Portugal', lang: 'pt' },
    { mot: 'España', lang: 'es' },
    { mot: 'Danmark', lang: 'da' },
    { mot: 'Polska', lang: 'pl' },
    { mot: 'Shqipëria', lang: 'sq' },
  ],
  pourquoi: [
    { icon: 'ecoute', titre: 'Des conseils honnêtes, pas des promesses', texte: "Des intervenants qui connaissent l'Europe de l'intérieur vous disent ce qui marche, ce que ça coûte et ce qui prend du temps." },
    { icon: 'parcours', titre: 'Les bonnes démarches, étape par étape', texte: 'Langue, reconnaissance des diplômes, dossier, visa : vous repartez avec une feuille de route pour le pays qui vous correspond.' },
    { icon: 'partenaires', titre: 'Des partenaires qui forment et accompagnent', texte: "Écoles de langue, établissements, structures d'accompagnement : rencontrez-les en personne et posez vos questions." },
    { icon: 'temoignages', titre: 'Ceux qui sont partis témoignent', texte: 'Des jeunes déjà installés en Europe racontent leur parcours : les erreurs à éviter, les portes qui s’ouvrent.' },
  ],
  deroule: [
    { titre: 'Choisir son pays et sa voie', texte: 'Études, formation ou emploi, parmi 10 pays : trouvez la combinaison qui correspond à votre profil, à votre niveau et à votre budget.', lien: { libelle: 'Voir les 10 pays', to: '/mobilite-langues/accompagnement#pays' } },
    { titre: 'Apprendre la langue', texte: 'Allemand, italien, portugais, polonais… ou anglais selon le cursus : le niveau de langue ouvre ou ferme les portes. Visez le bon certificat.', lien: { libelle: 'Mobilité & Langues', to: '/mobilite-langues' } },
    { titre: 'Préparer son dossier', texte: 'Diplômes reconnus, traductions officielles, CV et lettre au format du pays : un dossier complet fait gagner des mois.', lien: { libelle: 'Accompagnement', to: '/mobilite-langues/accompagnement' } },
    { titre: 'Obtenir son visa', texte: "Rendez-vous à l'ambassade, pièces justificatives, entretien : préparez chaque détail et évitez les pièges.", lien: { libelle: 'Éviter les arnaques', to: '/accompagnement/eviter-les-arnaques' } },
    { titre: "Partir et s'installer", texte: 'Logement, inscription, assurance, premiers mois : arriver préparé change tout.', lien: { libelle: 'Candidater', to: '/candidater' } },
  ],
  // Liens des cartes (ronds flèche) : le guide des parcours, et l'accompagnement pour la 4e voie
  activites: [
    { icon: 'education', titre: 'Études', texte: 'Des universités publiques reconnues dans 10 pays, avec des cursus parfois en anglais et une admission à préparer tôt.', etiquette: 'Universités publiques', photo: ['A74'], to: '/accompagnement/comprendre-les-parcours' },
    { icon: 'atelier', titre: 'Formation professionnelle', texte: "Apprendre un métier en alternance, comme l'Ausbildung en Allemagne, dans les soins, l'artisanat, l'hôtellerie ou l'industrie.", etiquette: 'Formation en alternance', photo: ['A22'], to: '/accompagnement/comprendre-les-parcours' },
    { icon: 'emploi', titre: 'Emploi qualifié', texte: 'Votre diplôme ou votre expérience reconnus dans le pays choisi, pour travailler dans votre métier.', etiquette: 'Diplôme reconnu', photo: ['A41'], to: '/accompagnement/comprendre-les-parcours' },
    { icon: 'boussole', titre: 'Être accompagné', texte: 'La fondation vous aide à choisir le pays, préparer la langue et monter un dossier complet, sans intermédiaire inconnu.', etiquette: 'Accompagnement WAHHF', photo: ['A12'], to: '/mobilite-langues/accompagnement' },
  ],
  // Programme proposé par la fondation le 27 novembre 2026 : un secteur par jour
  tempsForts: [
    { icon: 'sante', etiquette: 'Jour 1', titre: 'Santé & action sociale', texte: "Les métiers du soin et de l'accompagnement social, et les voies pour s'y former ou y travailler." },
    { icon: 'atelier', etiquette: 'Jour 2', titre: 'Industrie, BTP & infrastructures', texte: "Les métiers de l'industrie, du bâtiment et des travaux publics, et les voies pour s'y former ou y travailler." },
    { icon: 'logiciel', etiquette: 'Jour 3', titre: 'Informatique & économie numérique', texte: "Les métiers de l'informatique et du numérique, et les voies pour s'y former ou y travailler." },
    { icon: 'subvention', etiquette: 'Jour 4', titre: 'Finance, banque, formation & compétences', texte: "Les métiers de la finance et de la banque, la formation, et toutes les informations sur les visas et l'installation." },
    { icon: 'education', etiquette: 'Jour 5', titre: 'Skills day', texte: 'La journée des compétences : faire le point sur les siennes et savoir comment les faire reconnaître.' },
  ],
  intervenants: [],
  soutien: [
    { ton: 'soleil', surtitre: 'Pour les entreprises', titre: 'Devenir sponsor', texte: "Soutenez l'événement et gagnez en visibilité auprès de jeunes motivés.", to: '/agir#partenaire' },
    { ton: 'nuit', surtitre: 'Pour les écoles, institutions, médias', titre: 'Devenir partenaire', texte: 'Formez, informez et accompagnez avec nous.', to: '/agir#partenaire' },
  ],
  parents: {
    titrePromesses: 'Ce que nous promettons',
    titreJamais: 'Ce que nous ne promettrons jamais',
    promesses: [
      'Des informations vérifiées, avec leurs sources officielles',
      'Des organisateurs et des partenaires identifiés',
      'Des prix clairs, payés uniquement par les canaux officiels de la fondation',
    ],
    jamais: [
      'Un visa « garanti »',
      'Une admission ou un emploi sans démarches ni niveau de langue',
      'Des frais cachés, ou payés à un intermédiaire inconnu',
    ],
  },
  // A31 (parents et aînés au premier rang) attend l'accord ; en ligne, A44
  photoParents: ['A31', 'A44'],
  faq: [
    { question: 'Quand et où a lieu la Road to Europe Week ?', reponse: "{{quandOu}} La salle et le programme heure par heure sont annoncés dès qu'ils sont confirmés." },
    { question: "À qui s'adresse l'événement ?", reponse: "Aux jeunes qui préparent un projet d'études, de formation ou de travail en Europe, et à leurs parents. Aucun niveau de langue n'est exigé pour venir." },
    { question: "Combien coûte l'entrée et comment s'inscrire ?", reponse: "{{prix}} L'inscription se fait uniquement par les canaux officiels de la fondation. Ne payez jamais une place à un intermédiaire inconnu." },
    { question: 'Venir à Road to Europe me garantit-il un visa, une admission ou un emploi ?', reponse: 'Non. Les visas sont décidés par les ambassades, les admissions par les établissements et les embauches par les employeurs. Nous vous montrons les bonnes démarches et les bons contacts.' },
    { question: 'Quel niveau de langue faut-il pour partir ?', reponse: 'Cela dépend du pays et de la voie : chaque fiche pays du site indique les langues et les niveaux demandés.' },
    { question: "Mon entreprise peut-elle soutenir l'événement ?", reponse: 'Oui. Écrivez-nous depuis la page Agir ou le formulaire de contact.' },
  ],
  // Guides du site, en complément des actualités publiées (aucune aujourd'hui)
  blog: [
    { icon: 'pays', surtitre: 'Fiches pays', titre: 'Les 10 pays, un par un', texte: 'Langues demandées, études, formation et travail : ce qu’il faut savoir avant de choisir son pays.', lien: 'Voir les fiches pays', to: '/mobilite-langues/accompagnement#pays' },
    { icon: 'langues', surtitre: 'Mobilité & Langues', titre: 'Apprendre la langue du pays', texte: 'Les cours de langue de la fondation, du niveau A1 au niveau C1, et l’orientation vers l’Europe.', lien: 'Découvrir Mobilité & Langues', to: '/mobilite-langues' },
    { icon: 'alerte', surtitre: 'Éviter les arnaques', titre: 'Les signes qui doivent alerter', texte: 'Faux recruteurs, visas « garantis », frais cachés : comment les reconnaître avant de payer qui que ce soit.', lien: 'Lire le guide', to: '/accompagnement/eviter-les-arnaques' },
  ],
  photoFinale: ['A45', 'A99'],
  galerieAlbum: null,
});

/**
 * IROKO Innovation Summit 2027 (lot 14, brief du 1er décembre 2026). Source : le document de cadrage et de briefing
 * (FR, EN, DE), dans docs/references/evenement/summit/ : confidentiel, jamais versionné (.gitignore). Repris : la
 * description de l'événement (sections 0 à 4) et le calendrier public (section 6). Jamais repris : le budget et sa
 * répartition, les indicateurs chiffrés, le sponsoring, la feuille de route des 30 jours, les questions ouvertes, les
 * signatures ; ni le nom des institutions seulement sollicitées (institutionsConfirmees reste vide tant qu'aucune n'a
 * confirmé par écrit). Superlatifs du document retirés, le sens gardé.
 * Faits à confirmer (docs/contenus-a-fournir.md, bloc « IROKO Innovation Summit ») : dates exactes (16 au 19 mars 2027
 * proposés : en développement seulement), salle, intervenants, prix du pass, ouverture des candidatures.
 * Anglais et allemand : la carte dans src/locales/events/*.json (contenu), la fiche dans src/locales/summit/*.json.
 */
const IROKO_SUMMIT_2027: Event = frAll({
  slug: 'iroko-innovation-summit-2027',
  nom: 'IROKO Innovation Summit 2027',
  gabarit: 'summit',
  couverture: 'summit',
  statut: 'a-venir',
  // Le h1 sur trois lignes, le pays souligné (mot accent), comme « Votre route vers / l'Europe / commence ici. »
  titre: "IROKO Innovation\nSummit 2027\nCôte d'Ivoire",
  motAccent: "Côte d'Ivoire",
  accroche: "Ingénierie de pointe & Propriété Intellectuelle : protéger ce que l'Afrique invente.",
  date: null,
  fin: null,
  mois: '2027-03',
  fuseau: 'Africa/Abidjan',
  lieu: null,
  ville: 'Abidjan',
  pays: "Côte d'Ivoire",
  drapeau: false,
  placesRestantes: null,
  lienInscription: '/evenements/iroko-innovation-summit-2027#preinscription',
  libelleInscription: 'Me pré-inscrire',
  prix: null,
  carte: { etiquette: 'Groupe IROKO', pastille: '4 jours' },
  // Visuel d'illustration envoyé par la fondation le 1er décembre 2026 (src/data/visuels.ts), hors galerie
  photoHero: ['visuel-summit-2027'],
  organisateurs: [{ nom: 'IROKO Group', logo: '/logos-partenaires/iroko.webp' }],
  pourquoi: [],
  deroule: [],
  activites: [],
  tempsForts: [],
  intervenants: [],
  parents: { promesses: [], jamais: [] },
  photoParents: [],
  faq: [],
  photoFinale: [],
  galerieAlbum: null,
  summit: {
    message: 'Concevez-le. Simulez-le. Protégez-le.',
    datesProposees: { texte: 'Du mardi 16 au vendredi 19 mars 2027', confirme: false },
    pourquoi: [
      { icon: 'logiciel', titre: 'Concevoir', texte: 'IROKO Engineering montre en direct comment la simulation numérique accélère la création de produits fiables, à moindre coût.' },
      { icon: 'ecoute', titre: 'Protéger', texte: "L'experte en propriété intellectuelle d'IROKO, agréée OAPI, montre comment une création devient un actif juridique." },
      { icon: 'gratuit', titre: 'Partager', texte: "La WAHHF Foundation ouvre l'accès gratuit aux jeunes, aux artisans et aux startups." },
      { icon: 'reseau', titre: 'Rencontrer', texte: 'Professeurs allemands, écoles et industriels ivoiriens, investisseurs : des rendez-vous B2B ciblés.' },
    ],
    constat:
      "En Afrique de l'Ouest, l'innovation technique existe, mais elle est rarement simulée, validée et protégée. Les inventeurs perdent leurs créations faute de dépôt ; les entreprises n'ont pas accès aux outils d'ingénierie qu'utilisent leurs concurrents européens. Le sommet réunit les deux étapes : de l'idée au prototype numérique, du prototype au titre de propriété OAPI, valable dans les 17 États membres.",
    valeurAjoutee: [
      'Des inventions locales validées techniquement et protégées juridiquement, donc finançables et exportables.',
      'Un pont direct entre universités allemandes et écosystème ivoirien : écoles, industrie, startups.',
      'Une montée en compétences gratuite pour les publics qui en sont habituellement exclus.',
    ],
    objectifs: [
      {
        id: 'business',
        titre: 'Impact business',
        sousTitre: "Relier l'ingénierie et la protection",
        points: [
          "Présenter l'offre intégrée « Ingénierie + Protection » aux industriels et aux PME ivoiriennes.",
          'Ouvrir la voie à des missions de simulation et à des dépôts OAPI.',
          'Signer des accords de partenariat avec des écoles et des institutions.',
        ],
      },
      {
        id: 'competences',
        titre: 'Transfert de compétences',
        sousTitre: 'Former, pas seulement montrer',
        points: [
          'Faire pratiquer les outils de simulation (FEA, CFD, CAO) à des ingénieurs et à des étudiants, en ateliers encadrés.',
          'Sensibiliser artisans, startups et chercheurs aux réflexes de la propriété intellectuelle : confidentialité, nouveauté, dépôt avant divulgation.',
          'Remettre des certificats de participation co-signés par IROKO et la WAHHF Foundation.',
        ],
      },
      {
        id: 'reseau',
        titre: 'Réseautage international',
        sousTitre: "Relier l'Allemagne et la Côte d'Ivoire",
        points: [
          'Créer des liens durables entre professeurs allemands, écoles d’ingénieurs et industriels ivoiriens.',
          'Identifier des projets de recherche conjoints, des stages et des programmes d’échange.',
          'Organiser des rendez-vous B2B ciblés entre porteurs de projets, investisseurs et partenaires techniques.',
        ],
      },
    ],
    horairesIndicatifs: true,
    programme: [
      {
        id: 'j1',
        titre: 'Ouverture',
        devise: "De l'idée au brevet",
        theme: "L'innovation n'existe juridiquement que lorsqu'elle est protégée.",
        sequences: [
          { debut: '08:00', fin: '09:00', titre: 'Accueil & accréditation', contenu: 'Remise des badges et des kits participants, café d’accueil.' },
          { debut: '09:00', fin: '10:00', titre: "Cérémonie d'ouverture", contenu: 'Mots de bienvenue des co-organisateurs et des autorités invitées, annonce officielle de l’alliance IROKO / PI.' },
          { debut: '10:00', fin: '10:45', titre: "Keynote 1 : « De l'idée au brevet »", contenu: 'Le parcours d’une invention : conception, validation numérique, dépôt OAPI, exploitation.' },
          { debut: '10:45', fin: '11:15', titre: 'Pause & réseautage', contenu: 'Visite de l’espace démonstrations IROKO Engineering.' },
          { debut: '11:15', fin: '12:00', titre: "Keynote 2 : « L'ingénierie numérique au service de l'industrie africaine »", contenu: 'Intervention d’un expert IROKO, professeur d’université allemande.' },
          { debut: '12:00', fin: '13:30', titre: 'Déjeuner', contenu: 'Déjeuner réseautage.' },
          { debut: '13:30', fin: '15:00', titre: 'Panel : Brevets vs Dessins & Modèles industriels', contenu: 'Experte en propriété intellectuelle, ingénieur IROKO, représentant institutionnel et industriel ivoirien.' },
          { debut: '15:00', fin: '16:00', titre: 'Étude de cas en direct', contenu: 'Une pièce mécanique réelle analysée : ce qui relève du brevet, ce qui relève du dessin et modèle.' },
          { debut: '16:00', fin: '17:00', titre: 'Questions-réponses & clôture de la journée', contenu: 'Synthèse par le maître de cérémonie.' },
          { debut: '19:00', titre: 'Dîner (sur invitation)', contenu: 'Intervenants, partenaires et autorités.' },
        ],
        encadre: {
          titre: 'Focus du panel',
          texte:
            "Une même pièce peut cumuler deux protections. Sa fonction technique (par exemple un profil d'ailette qui améliore le refroidissement) relève du brevet. Son apparence (lignes, contours, forme extérieure) relève du dessin ou modèle industriel. Message clé : ne jamais divulguer avant d'avoir déposé.",
        },
      },
      {
        id: 'j2',
        titre: 'Focus Ingénierie',
        devise: 'Simuler pour innover',
        theme: 'Voir, toucher et pratiquer la simulation numérique.',
        sequences: [
          { debut: '08:30', fin: '09:00', titre: 'Accueil', contenu: 'Lancement de la journée technique.' },
          { debut: '09:00', fin: '10:30', titre: 'Atelier A : FEA (analyse par éléments finis)', contenu: 'Contraintes, déformations et fatigue d’une pièce mécanique ; optimisation de matière.' },
          { debut: '09:00', fin: '10:30', titre: 'Atelier B : CAO', contenu: 'De l’esquisse au modèle 3D paramétrique, prêt à simuler et à déposer.', parallele: true },
          { debut: '10:30', fin: '11:00', titre: 'Pause', contenu: 'Espace démonstrations.' },
          { debut: '11:00', fin: '12:30', titre: 'Atelier C : CFD & aérodynamique', contenu: 'Écoulements, pertes de charge, aérodynamique d’un profil ou d’un véhicule.' },
          { debut: '11:00', fin: '12:30', titre: 'Atelier D : électromagnétisme', contenu: 'Simulation de moteurs et d’antennes, compatibilité électromagnétique.', parallele: true },
          { debut: '12:30', fin: '14:00', titre: 'Déjeuner', contenu: 'Déjeuner réseautage.' },
          { debut: '14:00', fin: '15:30', titre: 'Démonstrations des professeurs allemands', contenu: 'Travaux de recherche appliquée, cas industriels européens, outils et méthodes de laboratoire.' },
          { debut: '15:30', fin: '16:45', titre: 'Table ronde Tech & PI', contenu: '« Simuler, c’est déjà prouver » : comment la simulation renforce un dossier de brevet.' },
          { debut: '16:45', fin: '17:15', titre: 'Synthèse de la journée', contenu: 'Annonce des projets retenus pour la Clinique du Jour 3.' },
        ],
        encadre: {
          titre: 'Format des ateliers',
          texte:
            'Groupes de 20 à 30 participants, sur inscription préalable, avec postes de travail ou démonstration projetée. Deux ateliers ont lieu en parallèle sur chaque créneau.',
        },
      },
      {
        id: 'j3',
        titre: 'Impact social & Formations',
        devise: "L'innovation pour tous",
        theme: "Ouvrir les outils et les droits de l'innovation à ceux qui en sont éloignés.",
        gratuit: true,
        sequences: [
          { debut: '08:30', fin: '09:00', titre: 'Accueil', contenu: 'Présentation du volet solidaire par la WAHHF Foundation.' },
          { debut: '09:00', fin: '12:00', titre: "Clinique de l'Innovation", contenu: 'Consultations individuelles de 20 minutes : un porteur de projet face à un ingénieur IROKO et un conseil en propriété intellectuelle.' },
          { debut: '09:00', fin: '12:00', titre: 'Formations gratuites WAHHF', contenu: 'Modules pour artisans et startups : protéger ses créations, initiation à la CAO, du savoir-faire au produit.', parallele: true },
          { debut: '12:00', fin: '13:30', titre: 'Déjeuner', contenu: 'Déjeuner solidaire.' },
          { debut: '13:30', fin: '15:30', titre: 'Speed-networking B2B', contenu: 'Rendez-vous de 10 minutes programmés à l’avance : startups, industriels, investisseurs, universités.' },
          { debut: '15:30', fin: '16:30', titre: 'Pitch des jeunes innovateurs', contenu: '8 à 10 projets sélectionnés présentés devant un jury germano-ivoirien.' },
          { debut: '16:30', fin: '17:00', titre: 'Témoignages', contenu: 'Des artisans et des entrepreneurs qui ont protégé leurs créations.' },
        ],
        encadre: {
          titre: "Clinique de l'Innovation",
          texte:
            'Chaque porteur de projet repart avec un diagnostic écrit d’une page : faisabilité technique, protection recommandée (brevet, dessin et modèle, marque) et prochaines étapes.',
        },
      },
      {
        id: 'j4',
        titre: 'Restitution & Clôture',
        devise: 'Regards croisés',
        theme: "Transformer quatre jours d'échanges en engagements concrets.",
        sequences: [
          { debut: '09:00', fin: '10:30', titre: 'Restitution des travaux', contenu: 'Synthèse des ateliers, de la Clinique et du B2B par les rapporteurs.' },
          { debut: '10:30', fin: '11:00', titre: 'Annonce des lauréats', contenu: 'Résultats du pitch : accompagnement offert (simulation et dépôt de protection).' },
          { debut: '11:00', fin: '12:30', titre: "Panel de clôture : regards croisés Allemagne / Côte d'Ivoire", contenu: 'Professeurs allemands, experts ivoiriens et institutions : coopération universitaire, industrie, protection.' },
          { debut: '12:30', fin: '14:00', titre: 'Déjeuner', contenu: 'Déjeuner de clôture.' },
          { debut: '14:00', fin: '15:00', titre: 'Signature des conventions', contenu: 'Accords de partenariat avec des écoles, des institutions et des entreprises.' },
          { debut: '15:00', fin: '16:30', titre: 'Cérémonie de remise des certificats', contenu: 'Certificats co-signés IROKO / WAHHF Foundation.' },
          { debut: '16:30', fin: '17:00', titre: 'Discours de clôture', contenu: 'La feuille de route de l’alliance et le rendez-vous de l’édition suivante.' },
          { debut: '18:00', fin: '21:00', titre: 'Cocktail de clôture', contenu: 'Célébration, réseautage, couverture média.' },
        ],
      },
    ],
    acteurs: [
      {
        id: 'engineering',
        nom: 'IROKO Engineering',
        role: 'Vitrine technique',
        contributions: 'Démonstrations FEA, CFD, aérodynamique, électromagnétisme et CAO ; matériel et licences ; ingénieurs animateurs.',
        interventions: 'Espace démonstrations (Jours 1 à 4), ateliers (Jour 2), Clinique (Jour 3).',
        points: [
          'Quatre démonstrations compréhensibles par un non-spécialiste, par exemple la contrainte qui apparaît en couleur sur une pièce.',
          'La pièce mécanique fil rouge du sommet, qui sert aussi à expliquer le brevet et le dessin et modèle.',
        ],
      },
      {
        id: 'pi',
        nom: 'IROKO : expertise Propriété Intellectuelle (agréée OAPI)',
        role: 'Caution juridique',
        contributions: 'Keynote « De l’idée au brevet », animation du panel Brevets vs Dessins & Modèles, modules de formation, diagnostics de protection.',
        interventions: 'Keynote et panel (Jour 1), table ronde (Jour 2), Clinique et formations (Jour 3).',
        points: [
          'Le droit OAPI (Accord de Bangui) expliqué simplement : brevet, dessin et modèle industriel, marque, secret.',
          'Des fiches pratiques pour les participants : que protéger ? comment ? combien ça coûte ?',
        ],
      },
      {
        id: 'wahhf',
        nom: 'WAHHF Foundation',
        role: 'Volet solidaire',
        contributions: 'Gratuité des formations, sélection et accueil des jeunes, des artisans et des startups, bourses de participation.',
        interventions: 'Formations gratuites et pitch (Jour 3), certificats (Jour 4).',
        points: [
          'L’accès gratuit aux formations du Jour 3 pour les publics prioritaires.',
          'Les appels à candidatures (artisans, startups, étudiants) et la sélection.',
        ],
        lien: { libelle: 'La simulation numérique solidaire', to: '/simulation' },
      },
      {
        id: 'allemagne',
        nom: "Experts IROKO venant d'Allemagne (professeurs d'université)",
        role: 'Crédibilité internationale',
        contributions: 'Keynote, démonstrations de recherche appliquée, jury du pitch, propositions de coopération universitaire.',
        interventions: 'Keynote (Jour 1), démonstrations (Jour 2), jury (Jour 3), panel de clôture (Jour 4).',
        points: [
          'Des méthodes et des cas issus de la recherche allemande en ingénierie mécanique.',
          'Des pistes concrètes : stages, doctorats, projets conjoints, échanges d’enseignants.',
        ],
      },
      {
        id: 'cote-ivoire',
        nom: "Experts IROKO basés en Côte d'Ivoire",
        role: 'Ancrage local',
        contributions: 'Cas industriels ivoiriens, regard du terrain, mobilisation de leurs réseaux.',
        interventions: 'Panels (Jours 1 et 4), table ronde (Jour 2).',
        points: [],
      },
    ],
    partenairesCles: [
      { id: 'engineering', nom: 'IROKO Engineering', role: 'Vitrine technique', texte: 'Ingénierie et simulation numérique : FEA, CFD, CAO, électromagnétisme.', icon: 'logiciel' },
      { id: 'wahhf', nom: 'WAHHF Foundation', role: 'Volet solidaire', texte: 'Branche sociale du groupe IROKO : formations gratuites et accès des jeunes, des artisans et des startups.', icon: 'communaute' },
      { id: 'pi', nom: 'IROKO : expertise Propriété Intellectuelle', role: 'Caution juridique', texte: 'Agréée OAPI : brevets, dessins et modèles industriels, marques.', icon: 'ecoute' },
      { id: 'allemagne', nom: "Experts IROKO, professeurs d'universités allemandes", role: 'Crédibilité internationale', texte: 'Transfert de technologie.', icon: 'professeur' },
    ],
    institutionsConfirmees: [],
    billetterie: [
      { id: 'pass', titre: 'Pass professionnel', jours: 'Jours 1, 2 et 4', detail: 'Prix annoncé prochainement.', prix: null, gratuit: false },
      { id: 'jour3', titre: 'Jour 3', jours: 'Impact social & Formations', detail: 'Gratuit pour les publics WAHHF, sur candidature.', prix: null, gratuit: true },
    ],
    etapes: [
      { mois: '2026-12', titre: 'Save the date', texte: 'Ouverture des pré-inscriptions.' },
      { mois: '2027-01', titre: 'Les intervenants', texte: 'Révélation des intervenants, appel à candidatures WAHHF et pitch.' },
      { mois: '2027-02', titre: 'Les inscriptions', texte: 'Ouverture des inscriptions aux ateliers et au B2B.' },
      { mois: '2027-03', titre: 'Le sommet', texte: "Quatre jours à Abidjan." },
      { mois: '2027-04', titre: 'Le bilan', texte: 'Vidéo récapitulative et rapport d’impact.' },
    ],
    faq: [
      {
        question: 'Qui organise le sommet ?',
        reponse:
          'Le groupe IROKO. Tous les intervenants sont des experts IROKO, chacun dans son domaine : ingénierie, propriété intellectuelle agréée OAPI, recherche universitaire en Allemagne. La WAHHF Foundation, branche sociale du groupe, porte le volet solidaire.',
      },
      {
        question: 'Quand et où a lieu le sommet ?',
        reponse: "En mars 2027, à Abidjan, en Côte d'Ivoire, pendant 4 jours. Les dates exactes et la salle sont annoncées prochainement.",
      },
      {
        question: 'Combien coûte le pass ?',
        reponse: 'Le pass professionnel donne accès aux Jours 1, 2 et 4. Son prix est annoncé prochainement : pré-inscrivez-vous pour être prévenu.',
      },
      {
        question: 'Le Jour 3 est-il gratuit ? Pour qui ?',
        reponse:
          'Oui, pour les publics de la WAHHF Foundation : jeunes, artisans, startups et étudiants, sur candidature. Les appels à candidatures sont prévus en janvier 2027.',
      },
      {
        question: 'Comment participer aux ateliers ?',
        reponse:
          'Les ateliers du Jour 2 (FEA, CAO, CFD et aérodynamique, électromagnétisme) se font en groupes de 20 à 30 participants, sur inscription préalable. Les inscriptions aux ateliers sont prévues en février 2027.',
      },
      {
        question: 'Comment présenter un projet à la Clinique ou au pitch ?',
        reponse:
          "Par l'appel à candidatures de la WAHHF Foundation, prévu en janvier 2027. Les projets retenus pour la Clinique sont annoncés à la fin du Jour 2 ; 8 à 10 projets sont sélectionnés pour le pitch du Jour 3.",
      },
      {
        question: 'Y a-t-il des certificats ?',
        reponse: 'Oui : des certificats de participation co-signés par IROKO et la WAHHF Foundation, remis lors de la cérémonie du Jour 4.',
      },
    ],
  },
});

/**
 * SolarBox (lot 15, brief du 5 décembre 2026) : présentation d'un projet en préparation, porté par IROKO Ventures et
 * présenté avec WAHHF Foundation. Fiche au gabarit propre (src/pages/events/solarbox/), au design exact des fiches
 * Road to Europe et Summit ; la boîte qui s'ouvre au défilement en est la signature.
 * Faits : aucun. Date et lieu « annoncés prochainement » (pas de compte à rebours) ; programme, rôle détaillé de la
 * fondation : confirme: false (développement seulement). Jamais de chiffre (puissance, autonomie, nombre de boîtes, prix,
 * bénéficiaires), de partenaire ni de site pilote tant que IROKO Ventures et la fondation ne les ont pas confirmés
 * (docs/contenus-a-fournir.md, bloc « SolarBox »). Les textes de vision sont des intentions : futur ou conditionnel.
 */
const SOLARBOX: Event = frAll({
  slug: 'solarbox',
  nom: 'SolarBox',
  gabarit: 'solarbox',
  couverture: 'solarbox',
  statut: 'a-venir',
  // Le nom du brief sur trois lignes, « prête à poser » souligné (mot accent)
  titre: "SolarBox —\nl'énergie solaire,\nprête à poser",
  motAccent: 'prête à poser',
  accroche: "Un projet pour apporter l'énergie solaire là où le réseau n'arrive pas.",
  date: null,
  fin: null,
  mois: null,
  fuseau: 'Africa/Douala',
  drapeau: false,
  lieu: null,
  ville: null,
  pays: '',
  placesRestantes: null,
  lienInscription: '/evenements/solarbox#etre-prevenu',
  libelleInscription: 'Être prévenu',
  prix: null,
  carte: { etiquette: 'IROKO Ventures × WAHHF', pastille: 'Présentation du projet' },
  // La mention de l'image d'illustration : sur la photo de la fiche, de la carte de la liste et de /accueil
  sections: { hero: { legende: "Image d'illustration" } },
  // Image d'illustration jointe au brief du lot 15 (src/data/visuels.ts) : jamais une photo de l'événement
  photoHero: ['visuel-solarbox'],
  organisateurs: [
    // Le logo propre à IROKO Ventures (question 241, lot 15 bis) : copie nettoyée par SVGO de IROKO-10-ventures.svg
    { nom: 'IROKO Ventures', logo: '/logos-partenaires/iroko-ventures.svg' },
    { nom: 'WAHHF Foundation', logo: 'wahhf' },
  ],
  pourquoi: [],
  deroule: [],
  activites: [],
  tempsForts: [],
  intervenants: [],
  parents: { promesses: [], jamais: [] },
  // Jeunes en formation : aucune photo publiable (toutes attendent l'accord des parents) ; en ligne, la section n'a pas
  // de photo (docs/contenus-a-fournir.md, bloc « SolarBox »). B04 seule : elle n'a pas de remplaçante au catalogue (A98
  // aurait été remplacée en ligne par A66, un intervenant adulte, déjà affiché ailleurs)
  photoParents: ['B04'],
  faq: [],
  photoFinale: [],
  galerieAlbum: null,
  solarbox: {
    etiquette: 'Projet IROKO Ventures · présenté avec WAHHF Foundation',
    type: 'Présentation du projet',
    porteur: 'IROKO Ventures',
    bandeau: ['Énergie solaire', 'Lumière', 'Recharge', 'Froid pour les médicaments', 'Ordinateurs', 'Emplois locaux'],
    constat: {
      surtitre: 'Le constat',
      titre: 'Quand le courant\nmanque',
      intro: "Dans beaucoup de villages, d'écoles et de centres de santé en Afrique, l'électricité manque ou coupe souvent.",
      cartes: [
        { icon: 'lune', titre: 'La nuit sans lumière', texte: 'Sans lumière, on étudie moins le soir.' },
        { icon: 'froid', titre: 'Les médicaments sans froid', texte: 'Sans froid, on conserve mal les médicaments.' },
        { icon: 'recharge', titre: 'Le téléphone sans recharge', texte: 'On ne recharge pas son téléphone, on ne travaille pas sur un ordinateur.' },
      ],
    },
    boite: {
      surtitre: 'La vision',
      titre: 'Une boîte\nprête à poser',
      intro:
        "SolarBox veut apporter une énergie propre et autonome là où le réseau n'arrive pas, sous la forme d'une boîte prête à poser : des panneaux solaires sur le toit, des batteries pour la nuit, et à l'intérieur ce qu'il faut pour éclairer, recharger et faire fonctionner des appareils utiles.",
      elements: [
        { id: 'panneaux', nom: 'Panneaux solaires', texte: 'Sur le toit, pour capter la lumière du soleil.' },
        { id: 'batteries', nom: 'Batteries', texte: "Pour garder l'énergie de la journée et la rendre la nuit." },
        { id: 'prises', nom: 'Prises et recharge', texte: 'Pour recharger un téléphone ou brancher un ordinateur.' },
        { id: 'eclairage', nom: 'Éclairage', texte: 'Pour éclairer une salle de classe, un centre de santé, un lieu commun.' },
        { id: 'usages', nom: "Ce qu'elle alimente", texte: 'Une école, un centre de santé, un village, un atelier.' },
      ],
    },
    usages: {
      surtitre: "Ce qu'elle pourra alimenter",
      titre: 'Quatre lieux,\nquatre usages',
      intro: "Les usages envisagés pour une boîte, selon le lieu où elle serait installée.",
      cartes: [
        { id: 'ecole', icon: 'ecole', titre: 'Une école', texte: 'De la lumière, des ordinateurs, un coin numérique.', domaine: 'education' },
        { id: 'sante', icon: 'hopital', titre: 'Un centre de santé', texte: 'De la lumière, et du froid pour les médicaments et les vaccins.', domaine: 'health' },
        { id: 'village', icon: 'village', titre: 'Un village', texte: "Un point de recharge et l'éclairage d'un lieu commun.", domaine: 'environment' },
        { id: 'entrepreneur', icon: 'boutique', titre: 'Un jeune entrepreneur', texte: 'Un atelier, un petit commerce, un service de recharge.', domaine: 'entrepreneurship' },
      ],
    },
    jeunes: {
      surtitre: 'Les jeunes au cœur du projet',
      titre: "L'énergie,\naussi un métier",
      intro:
        "SolarBox veut former des jeunes à l'installation, à l'entretien et à la gestion des boîtes, pour que l'énergie crée aussi des emplois locaux.",
      titrePoints: 'Ce que le projet veut leur apporter',
      points: ["Apprendre à installer une boîte", "Apprendre à l'entretenir", 'Apprendre à la gérer', 'Un emploi près de chez soi'],
      lien: "Découvrir l'entrepreneuriat des jeunes",
    },
    roles: {
      surtitre: 'Qui porte le projet',
      titre: 'Un projet,\ndeux acteurs',
      intro: 'SolarBox est un projet en préparation. Il sera présenté au public par IROKO Ventures et WAHHF Foundation.',
      iroko: { surtitre: 'Porté par', texte: 'Le projet SolarBox est porté par IROKO Ventures, du groupe IROKO.' },
      wahhf: {
        surtitre: 'Présenté avec',
        texte: 'La branche sociale du groupe IROKO présentera SolarBox avec IROKO Ventures.',
      },
      wahhfDetail: {
        texte: "Elle en porterait le volet solidaire : le choix des lieux d'intérêt général, la formation des jeunes et le suivi.",
        confirme: false,
      },
    },
    chemin: {
      surtitre: 'Le chemin',
      titre: 'Étape\npar étape',
      intro: 'Les grandes étapes envisagées. Les dates seront annoncées quand elles seront fixées.',
      etapes: [
        { titre: 'Un prototype', texte: 'Construire une première boîte et la mettre à l’essai.' },
        { titre: 'Un premier site pilote', texte: "Installer une boîte dans un premier lieu et observer ce qu'elle change au quotidien." },
        { titre: "D'autres lieux", texte: "Installer d'autres boîtes, là où elles répondront à un besoin." },
      ],
    },
    programme: {
      surtitre: 'Le programme',
      titre: 'La présentation\nen un coup d’œil',
      intro: 'Programme proposé, à confirmer.',
      confirme: false,
      temps: [
        { icon: 'presentation', titre: 'Présentation du projet', texte: 'IROKO Ventures et WAHHF Foundation présentent SolarBox et ses usages.' },
        { icon: 'atelier', titre: "Démonstration d'un prototype", texte: "Voir de près une boîte et ce qu'elle contient." },
        { icon: 'echange', titre: 'Échanges avec le public', texte: 'Questions, propositions de lieux, idées de partenariat.' },
      ],
    },
    faq: {
      surtitre: 'Questions fréquentes',
      titre: 'Vos questions\nsur SolarBox',
      intro: 'Le projet est en préparation : ces réponses seront complétées au fil des annonces.',
      action: 'Nous écrire',
      questions: [
        {
          question: "Qu'est-ce que SolarBox ?",
          reponse:
            "Un projet en préparation, porté par IROKO Ventures : une boîte prête à poser, avec des panneaux solaires sur le toit et des batteries pour la nuit, pour apporter l'électricité là où le réseau n'arrive pas.",
        },
        {
          question: 'Qui porte le projet ?',
          reponse: 'IROKO Ventures, du groupe IROKO. Le projet est présenté avec WAHHF Foundation, la branche sociale du groupe.',
        },
        {
          question: 'Quand et où aura lieu la présentation ?',
          reponse: 'La date et le lieu seront annoncés prochainement sur cette page. Pour être prévenu, laissez vos coordonnées dans le formulaire « Être prévenu ».',
        },
        {
          question: 'Comment proposer un lieu ?',
          reponse:
            "Une école, un centre de santé, un village ou un atelier pourrait accueillir une boîte ? Remplissez le formulaire « Être prévenu » en choisissant votre profil. Aucun lieu n'est encore choisi.",
        },
        {
          question: 'Comment soutenir le projet ?',
          reponse: 'Entreprise, fondation ou partenaire : choisissez « Partenaire » dans le formulaire « Être prévenu », ou écrivez-nous depuis la page Contact.',
        },
      ],
    },
  },
});

/**
 * Ordre « à la une » des événements à venir (lot 14) : ceux de cette liste passent d'abord, dans cet ordre, sur la page
 * Événements et dans la section Événements de /accueil (qui n'en montre qu'un, le premier). Pour inverser : échanger
 * les deux lignes. Les autres suivent, triés par date.
 * Lot 15 : le Summit reste à la une ; SolarBox juste après.
 */
export const A_LA_UNE: string[] = ['iroko-innovation-summit-2027', 'solarbox', 'road-to-europe'];

export const EVENTS: Event[] = [IROKO_SUMMIT_2027, SOLARBOX, ROAD_TO_EUROPE, ...(SHOW_DEMO ? [DEMO] : []), JOURNEE_2026_04_25];
