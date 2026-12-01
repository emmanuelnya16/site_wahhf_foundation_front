# IROKO Innovation Summit 2027 (/evenements/iroko-innovation-summit-2027)

Lot 14 : la fiche du sommet du groupe IROKO à Abidjan (mars 2027), ajoutée aux pages Événements, avec sa carte sur la liste des événements et dans la section Événements de /accueil. Refondue le 1er décembre 2026 au design exact de la fiche Road to Europe (voir « Règle de design »).

## Source et confidentialité

- La source est le document de cadrage et de briefing, en trois versions : FR, EN (*Framework and Briefing Document*) et DE (*Rahmen- und Briefingdokument*).
- Les trois PDF sont dans `docs/references/evenement/summit/`. Ce dossier est marqué confidentiel et ignoré par Git (`.gitignore`) : il n'est jamais versionné ni publié. Les PDF ont été copiés depuis le dossier Téléchargements, où ils se trouvaient.
- **Repris** : la description de l'événement (sections 0 à 4) et le calendrier public de la section 6. Les textes anglais et allemands reprennent la terminologie des versions EN et DE : *Design / Protect / Share*, *Entwickeln / Schützen / Teilen*, *Innovation Clinic*, *Innovationsklinik*, *Fachbesucher-Pass*, *Leitbauteil*…
- **Jamais repris** (interne à l'organisation) :
  - le budget et sa répartition (section 5) ;
  - les indicateurs chiffrés (100 bénéficiaires, 80 rendez-vous, 25 prospects…) ;
  - le sponsoring et ses packages ;
  - la feuille de route des 30 jours (section 7) ;
  - les questions ouvertes, la validation et les signatures (section 8) ;
  - les institutions seulement sollicitées (OAPI comme partenaire, OIPI, écoles d'ingénieurs, chambre de commerce). OAPI n'apparaît qu'au sens de l'agrément de l'experte et du titre de propriété.
- **Superlatifs retirés**, le sens gardé :
  - « alliance inédite » et « pour la première fois un guichet unique » deviennent « le sommet réunit les deux étapes » ;
  - « référence régionale », « référence mondiale » et « spectaculaires » sont supprimés.
  - Le fait vérifiable est gardé : un titre OAPI vaut dans les 17 États membres.

## Règle de design (1er décembre 2026)

La fiche du Summit a **exactement le design des fiches d'événements WAHHF**, celle de Road to Europe :
- mêmes polices (Jost, Barlow), mêmes couleurs WAHHF, mêmes fonds, mêmes cartes, même frise, mêmes espacements, mêmes animations ;
- aucune couleur IROKO (violet, orange) dans la page : IROKO n'apparaît que par son logo (« Organisé par ») ;
- un nouveau bloc seulement si la fiche Road to Europe n'a aucun équivalent, construit avec ses formes et ses jetons (`--ev-*`) ;
- contenus longs repliés : accordéon (la carte de la FAQ) ou « Lire la suite » (`<details>` natif), paragraphes courts.

La première version du lot 14 (en-tête à éphéméride et tickets, onglets du programme, lignes de titre masquées, section Lieu, silhouettes d'intervenants) a été remplacée par cette refonte. Ses composants (`summit/Hero.tsx`, `Concept.tsx`, `Programme.tsx`, `Sections.tsx`, `ui.tsx`, `arrivee.ts`) ont été retirés.

## Où sont les choses

| Quoi | Où |
|---|---|
| Données (français) | `src/data/events.ts`, `IROKO_SUMMIT_2027` (champs communs, puis `summit` pour la fiche) |
| Ordre « à la une » | `src/data/events.ts`, `A_LA_UNE` : le Summit, puis Road to Europe. Pour inverser, échanger les deux lignes |
| Visuel de l'en-tête et des cartes | `src/data/visuels.ts` (`visuel-summit-2027`), fichiers dans `public/visuels/iroko-summit-2027/` (AVIF et WebP de 480 à 1 408 px, JPEG de 800 px) |
| Carte (liste, /accueil) | `src/pages/events/EventsListPage.tsx`, `src/pages/accueil/CarteEvenement.tsx` : le visuel, étiquette « Groupe IROKO », pastille « 4 jours », bouton « Me pré-inscrire » |
| Fiche | `src/pages/events/summit/SummitSheet.tsx` : assemble les sections de Road to Europe (`src/pages/events/`) et les blocs propres au sommet (`summit/Blocs.tsx`, `summit/PreInscription.tsx`) |
| Styles | `src/styles/events.css` et `events-motion.css` (ceux de Road to Europe) ; `src/styles/summit.css` ne règle que le détail des blocs propres au sommet |
| Pièce fil rouge | `src/pages/events/summit/Piece.tsx`, `src/styles/summit-couverture.css` ; `Couverture.tsx` reste la couverture de secours des cartes si le visuel manque |
| Textes de la fiche | `src/locales/summit/{fr,en,de}.json` : textes fixes ; en anglais et en allemand, `contenu` traduit les données |
| Textes de la carte (en, de) | `src/locales/events/{en,de}.json`, `contenu.iroko-innovation-summit-2027` |

La route reste celle des fiches (`/evenements/:slug`) : `EventPage.tsx` choisit la fiche Summit grâce à `gabarit: 'summit'`. `SummitSheet` construit une « vue » de l'événement (pastille, bandeau, cartes, frise, textes des sections) à partir du contenu du sommet, puis la donne aux composants de Road to Europe. Ces composants n'ont reçu que des réglages facultatifs, sans effet sur Road to Europe : une mention sur la photo, la cible des boutons du programme, un drapeau facultatif, et une FAQ qui accepte jusqu'à 8 questions.

## Inventaire : fiche Road to Europe → fiche Summit

| # | Composant de Road to Europe | Bloc du Summit | Fond |
|---|---|---|---|
| 1 | `Hero` (pastille, h1 et mot accent, accroche, deux boutons, infos, photo 4:5, liseré, logo rond, panneau lieu) | Pastille « Concevez-le. Simulez-le. Protégez-le. » ; h1 sur trois lignes, « Côte d'Ivoire » souligné ; « Me pré-inscrire » (vers le formulaire) et « Voir le programme » ; « Mars 2027 · dates exactes annoncées très bientôt », « Abidjan, Côte d'Ivoire » ; le visuel avec la mention « Visuel d'illustration » ; panneau « Le sommet a lieu à Abidjan », sans drapeau | brume |
| 2 | `Countdown` | Le même : cases « – » tant que la date n'est pas confirmée | brume |
| 3 | `Organizers` | Logo IROKO Group (seule apparition d'IROKO en image) | brume |
| 4 | `Ticker` (bandeau soleil) | Concevoir, Simuler, Protéger, Partager, FEA, CFD, CAO, OAPI | soleil |
| 5 | `Why` (4 cartes) | Pourquoi venir : Concevoir, Protéger, Partager, Rencontrer | brume |
| 6 | *aucun équivalent* : nouveau bloc, mise en page de `Parents` | La pièce fil rouge : texte et deux boutons pilules à gauche, la pièce dans une carte à droite | sauge |
| 7 | `Parents` (texte à gauche, carte de coches soleil) | Pourquoi ce sommet : le constat en une phrase, « Lire la suite », la valeur ajoutée en coches | brume |
| 8 | `Why` (cartes icône et numéro), en 3 colonnes | Les objectifs : 3 cartes, les points dans « Lire la suite » | sauge |
| 9 | `Program` (section nuit, cartes sombres, barre des intervenants) | Les 4 jours en cartes « Jour 1 » à « Jour 4 » ; « Intervenants : annoncés très bientôt » ; bouton « Programme complet » | nuit |
| 10 | `Faq` (carte de questions dépliables) : nouveau bloc | Le programme complet : un jour par volet, le Jour 1 ouvert ; séquences, « En parallèle », encadré du jour, « Gratuit pour les publics WAHHF » | brume |
| 11 | `Schedule` (frise remplie au défilement) | Le calendrier public, de décembre 2026 à avril 2027 ; le mois en cours dit « En ce moment » | sauge |
| 12 | `Activities` (cartes couleur, aplat à grande icône) | Les 4 partenaires clés, leur rôle en étiquette ; les institutions s'y ajouteront une fois confirmées par écrit | brume |
| 13 | `Why` (cartes) : nouveau bloc | Les 5 acteurs : rôle, contributions, « Lire la suite » (interventions, ce qu'ils préparent) ; la WAHHF Foundation mène à /simulation | sauge |
| 14 | `Support` (deux cartes couleur) | Billetterie : Jour 3 gratuit (soleil), pass professionnel « Prix annoncé prochainement » (nuit), vers le formulaire | brume |
| 15 | *aucun équivalent* : mise en page de `Faq` | Pré-inscription : texte à gauche, formulaire dans une carte à droite | brume |
| 16 | `Faq` | 7 questions | sauge |
| 17 | `LatestNews` (cartes guides) | Les autres rendez-vous : Road to Europe, la Simulation solidaire, la Journée du 25 avril 2026 | brume |
| 18 | `FinalCta` (bloc soleil) | « Concevez-le. Simulez-le. Protégez-le. », « Me pré-inscrire », « Nous écrire » ; sans photo (le visuel est déjà dans l'en-tête) | soleil |

Retirés de la première version, faute d'équivalent dans Road to Europe :
- la section Lieu : la ville est dans l'en-tête, la salle n'est pas confirmée ;
- les silhouettes d'intervenants, remplacées par la barre « Intervenants : annoncés très bientôt » ;
- l'éphéméride et les tickets de la fiche technique, les onglets du programme. L'éphéméride et les tickets restent ceux de la section Événements de /accueil.

**La pièce fil rouge** est un dissipateur à ailettes, dessiné pour le site.
- Deux boutons à bascule (`aria-pressed`, un seul enfoncé) :
  - « Sa fonction → brevet » allume les ailettes ;
  - « Sa forme → dessin et modèle » allume le contour extérieur.
- Le nom du dessin dit ce qui est mis en évidence.
- Légende : « Une même pièce peut cumuler deux protections. Ne divulguez jamais avant d'avoir déposé. »

**Le visuel** a été envoyé par la fondation le 1er décembre 2026. C'est une image de synthèse, pas une photo du sommet : la fiche la marque « Visuel d'illustration » et son texte alternatif le dit. Elle porte des signes de génération (textes illisibles sur le certificat et les écrans) et du violet dans l'échelle de couleurs de la simulation : voir la question 234.

**La pré-inscription** utilise le même mécanisme que Contact : le site n'envoie aucun formulaire. Jamais de faux succès.
- « Envoyer ma pré-inscription par WhatsApp » ouvre WhatsApp avec le message déjà écrit.
- « Envoyer par e-mail » ouvre la messagerie.
- Le cadre qui s'affiche dit que la pré-inscription est prête, et qu'elle ne parvient qu'une fois envoyée.
- Le script d'envoi proposé pour la Simulation (docs/page-simulation.md) servirait aussi ici (question 232).

## Confirmer un fait

Toutes les réponses se reportent dans `src/data/events.ts`, sur l'objet `IROKO_SUMMIT_2027` :

- **Dates** :
  - remplir `date` et `fin`, au format ISO de l'heure d'Abidjan (UTC+0), par exemple `'2027-03-16T08:00:00+00:00'` ;
  - passer `summit.datesProposees.confirme` à `true`, ou retirer la proposition ;
  - le compte à rebours de la fiche et des cartes se met alors à jour seul.
- **Salle** : `lieu` ; elle s'affiche dans l'en-tête et sur le panneau lieu.
- **Prix du pass** : `summit.billetterie[0].prix = { fr: '…', en: '…', de: '…' }`. Le prix s'écrit en tête de la carte du pass ; retirer alors « Prix annoncé prochainement » de `detail`.
- **Institutions confirmées par écrit** : leurs noms dans `summit.institutionsConfirmees`. Elles s'ajoutent aux cartes des partenaires clés.
- **Intervenants** : leurs identifiants de `src/data/team.ts` dans `intervenants`, avec les photos et l'accord des personnes. La barre du programme les montre alors à la place de « annoncés très bientôt ».
- **Traductions** : chaque texte changé en français se reporte dans `contenu` de `src/locales/summit/en.json` et `de.json`. Les tableaux s'y suivent dans le même ordre que le français.

Puis lancer `npm run check`, qui exige les trois langues.

## Mouvement

Celui de la fiche Road to Europe, sans rien de plus :

- **Au chargement** : l'en-tête entre bloc par bloc (`ev-entree`), le mot accent se souligne, les confettis du fond tombent.
- **Au défilement** :
  - les cartes et les en-têtes de section apparaissent avec les apparitions du site (`data-reveal="ev"`) ;
  - la frise du calendrier se remplit (`EventsFrise`, GSAP, chargé après l'affichage).
- **Le bandeau** défile, avec son bouton pause. Le compte à rebours fera tomber ses chiffres quand la date sera connue.
- **Bouton pause** de l'en-tête : tout est affiché directement. Les boucles s'arrêtent aussi hors de l'écran et quand l'onglet est caché.
- **Mouvement réduit** : rien ne bouge, la frise est pleine.

## Vérifications (refonte, 1er décembre 2026, build de production)

- **Même famille** : capture côte à côte à 1 440 px, `docs/references/summit-captures/cote-a-cote-1440-clair-fr.jpg`.
- **Couleurs** : relevé des couleurs calculées de tous les éléments de la fiche (textes, fonds, bordures, traits) : aucune teinte violette ou orange. Seuls le logo IROKO et le visuel en contiennent.
- **Contenu** : aucun montant, budget, indicateur chiffré, sponsoring, institution sollicitée ni superlatif listé, en FR, EN et DE. En ligne, la proposition du 16 au 19 mars n'apparaît pas.
- **Structure** : 1 h1, puis des h2 et des h3 sans niveau sauté ; aucune clé brute en FR, EN et DE, en clair et en sombre.
- **Clavier** : la bascule de la pièce (Entrée, Espace), les « Lire la suite » et les jours du programme (`<details>` natifs) ; anneau de focus visible.
- **Ancres** : « Voir le programme », « Programme complet », « Me pré-inscrire » et les cartes de la billetterie atterrissent comme celles de Road to Europe (même décalage sous l'en-tête, à 1 440 et 390 px).
- **Largeurs** : aucun défilement horizontal à 320, 390, 768, 1 024 et 1 440 px, en clair et en sombre, en FR, EN et DE.
- **Le visuel** : 3 affichages sur tout le site (la fiche, la carte de /evenements, la carte de /accueil), jamais deux fois sur une page.
- **Performance** :
  - JS initial (fichier d'entrée) : 157,2 Kio compressés, pour un budget de 170 ;
  - la fiche (EventPage) : 12,6 Kio compressés.
- **Lighthouse mobile** :
  - fiche Summit, 2 passages : performance 76 et 77, accessibilité 100, CLS 0, LCP 4,95 et 4,98 s (le visuel), TBT 174 et 184 ms ;
  - en sombre et en mouvement réduit : accessibilité 100 ;
  - fiche Road to Europe, mêmes conditions : performance 76, accessibilité 100, LCP 5,26 s, TBT 159 ms.
- **Captures** (`docs/references/summit-captures/`) :
  - fiche complète à 1 440 et 390 px, en clair (FR) et en sombre (DE), et côte à côte avec Road to Europe ;
  - l'en-tête ; l'interrupteur dans ses deux positions ; le programme complet ; la pré-inscription ;
  - la carte sur la liste et sur /accueil.
