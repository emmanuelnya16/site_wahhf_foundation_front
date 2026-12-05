# SolarBox (/evenements/solarbox)

Lot 15 (5 décembre 2026) : l'événement « SolarBox », la présentation d'un projet porté par IROKO Ventures, ajouté aux pages Événements avec sa fiche détaillée. Sa carte s'affiche sur la liste des événements, et dans la section Événements de /accueil sous « Aussi à venir ». La page / ne change pas.

## Règles

- **Design** : exactement celui des fiches Road to Europe et Summit.
  - Mêmes polices (Jost, Barlow), mêmes couleurs WAHHF, mêmes fonds, tickets, éphéméride, fil, cartes coin feuille, espacements et animations.
  - Aucune couleur IROKO : IROKO n'apparaît que par son logo, dans le ticket « Porté par » et sur la carte « IROKO Ventures ».
  - Un seul composant nouveau, la signature (la boîte), construit avec les mêmes formes et les mêmes jetons (`--ev-*`).
- **Faits** :
  - En ligne : les intentions du projet, au futur ou au conditionnel, sans superlatif.
  - En développement seulement (`confirme: false`) : le programme de la présentation et le rôle détaillé de WAHHF Foundation.
  - Jamais affichés : la date, le lieu, des chiffres, des partenaires, des sites pilotes. Ce qui manque s'écrit « annoncé prochainement » ou ne s'affiche pas.
  - Questions 235 à 244 de `docs/contenus-a-fournir.md` (bloc « SolarBox »).

## Où sont les choses

| Quoi | Où |
|---|---|
| Données (français) | `src/data/events.ts`, `SOLARBOX` (champs communs, puis `solarbox` pour la fiche) |
| Ordre « à la une » | `src/data/events.ts`, `A_LA_UNE` : le Summit, SolarBox, puis Road to Europe |
| Image d'illustration | `src/data/visuels.ts` (`visuel-solarbox`), marquée « Image d'illustration » partout où elle s'affiche |
| Carte (liste, /accueil) | `src/pages/events/EventsListPage.tsx`, `src/pages/accueil/CarteEvenement.tsx` et `Evenements.tsx` : éphéméride « Bientôt », « Date annoncée prochainement », « Lieu annoncé prochainement », pas de compte à rebours |
| Fiche | `src/pages/events/solarbox/SolarBoxSheet.tsx` : assemble les sections de Road to Europe (`src/pages/events/`) autour de la boîte |
| La boîte (signature) | `solarbox/Boite.tsx` (dessin, liste, étiquettes), `solarbox/dessin.ts` (géométrie), `solarbox/BoiteMotion.tsx` (mouvement, chargé à part) |
| Styles | `src/styles/events.css` (ceux des fiches) ; `src/styles/solarbox.css` ne règle que les tickets, l'éphéméride de l'en-tête, le coin feuille du constat et la boîte |
| Textes fixes de la fiche | `src/locales/solarbox/{fr,en,de}.json` (clés `solarbox.*`) |
| Contenu en anglais et en allemand | `src/locales/events/{en,de}.json`, `contenu.solarbox` (et `contenu.solarbox.solarbox` pour la fiche) |

La route est celle des fiches (`/evenements/:slug`) : `EventPage.tsx` choisit la fiche SolarBox grâce à `gabarit: 'solarbox'`. Comme pour le Summit, `SolarBoxSheet` construit une « vue » de l'événement (pastille, bandeau, cartes, frise, textes des sections) et la donne aux composants de Road to Europe.

Ces composants n'ont reçu que des réglages facultatifs, sans effet sur les autres fiches :
- `Hero` : `infos` remplace la ligne date et lieu (les tickets) ; `surPhoto` remplace le panneau lieu (l'éphéméride) ;
- `Parents` : un lien facultatif sous le texte (`sections.parents.action` et `lien`) ;
- `Support` : un logo facultatif sur chaque carte (`logo`) ; une carte sans `to` n'est pas un lien ; une adresse externe (https://) s'ouvre dans un nouvel onglet (lot 15 bis) ;
- `summit/PreInscription` : espace de noms des textes, identifiant de la section, liste des profils, intérêts et pays facultatifs. Sans réglage, c'est le formulaire du Summit, inchangé.

## Inventaire : bloc du brief → composant existant

| # | Bloc du brief | Composant | Contenu | Fond |
|---|---|---|---|---|
| 1 | En-tête | `Hero`, avec `infos` et `surPhoto` | Étiquette, nom sur trois lignes (« prête à poser » souligné), phrase, « Être prévenu » et « Découvrir le projet ». Tickets Type · Date · Lieu · Porté par, à la forme des tickets de /accueil. L'image avec « Image d'illustration », et l'éphéméride « Bientôt » à la place du panneau lieu | brume |
| 2 | Bandeau | `Ticker` | Énergie solaire, Lumière, Recharge, Froid pour les médicaments, Ordinateurs, Emplois locaux | soleil |
| 3 | Le constat | `Why`, en 3 colonnes, coin feuille | 3 cartes avec icône : la nuit sans lumière, les médicaments sans froid, le téléphone sans recharge | brume |
| 4 | La boîte (signature) | **nouveau** : `solarbox/Boite.tsx` | La vision, puis la scène : la liste (numéro, nom, phrase) et la SolarBox dessinée, qui s'ouvre au défilement ; « Illustration de principe » | sauge |
| 5 | Ce qu'elle pourra alimenter | `Activities` (variante sans photo) | 4 cartes : une école, un centre de santé, un village, un jeune entrepreneur ; chacune mène au domaine de la fondation | brume |
| 6 | Les jeunes | `Parents`, avec son lien | Texte court, lien « Découvrir l'entrepreneuriat des jeunes », carte de coches « Ce que le projet veut leur apporter ». En ligne, pas de photo (question 243) | brume |
| 7 | Qui porte le projet | `Support`, avec les logos | Carte soleil « Porté par » IROKO Ventures (son logo ; un lien vers la fiche SolarBox d'IROKO dès que `IROKO_SOLARBOX_URL` est renseignée). Carte nuit « Présenté avec » WAHHF Foundation (logo, lien vers Qui sommes-nous) | brume |
| 8 | Le chemin | `Schedule` (frise remplie au défilement) | Un prototype → un premier site pilote → d'autres lieux, sans dates | sauge |
| — | Programme (à confirmer) | `Program` | En développement seulement : présentation, démonstration d'un prototype, échanges | nuit |
| 9 | Être prévenu | `summit/PreInscription` | Nom, e-mail, WhatsApp, profil (école, centre de santé, collectivité, entrepreneur, partenaire, autre), consentement. Le même envoi que Contact : WhatsApp ou e-mail préparé | brume |
| 10 | FAQ | `Faq` | 5 questions | sauge |
| 11 | Autres événements | `LatestNews` (guides) | IROKO Innovation Summit 2027, Road to Europe, Journée du 25 avril 2026 | brume |

Pas de compte à rebours (pas de date), ni de « Organisé par » (le ticket « Porté par » et la section « Qui porte le projet » le disent), ni d'appel final.

## La boîte

- **Le dessin** :
  - SVG de 720 × 480 aux couleurs WAHHF : forêt, nuit, soleil, brume, papier ; jamais cœur.
  - Il est tracé **ouvert** : c'est l'état sans mouvement (mouvement réduit, bouton pause, avant l'arrivée du script, navigateur sans JavaScript).
  - Les étiquettes sont du texte HTML posé sur le dessin. Chacune est reliée à son élément par le fil (forêt sur clair, feuille en sombre).
- **Le texte** :
  - La liste à côté du dessin (numéro, nom, phrase) en est l'équivalent ; le dessin a son texte de remplacement.
  - Étiquettes, fils et légende d'étape sont masqués aux lecteurs d'écran. Rien n'est focalisable dans la scène.
- **Le mouvement** (`BoiteMotion.tsx`, GSAP, ScrollTrigger, DrawSVG) :
  - chargé quand la section approche, jamais en mouvement réduit ;
  - **ordinateur** (1 024 × 700 px au moins) : la scène (liste et dessin) reste collée sous l'en-tête pendant 2,5 hauteurs d'écran, en `position: sticky`, comme les Cinq principes ;
  - **téléphone et tablette** (560 px de haut au moins) : le dessin seul, collé pendant 1,5 hauteur d'écran, avec l'étape en cours écrite dessous ; la liste suit ;
  - tout suit la molette (scrub 0,6), une fois par passage, et se referme quand on remonte ;
  - **les étapes** : le couvercle se lève et la porte s'ouvre. Puis les éléments sortent un à un : panneaux (le reflet du soleil), batteries, prises et recharge, éclairage (le halo), ce qu'elle alimente (le câble et les quatre lieux). L'étiquette de chaque élément apparaît, son fil se trace, son numéro se remplit dans la liste ;
  - seuls transform, opacité, tracé et points de la porte bougent ;
  - **boîte déjà atteinte** à l'arrivée du script (lien vers #la-boite, retour sur la page), ou écran trop bas : pas de scène collée, pour que la page ne saute pas. La boîte s'ouvre en 3 secondes quand elle entre à l'écran, ou reste ouverte si elle y est déjà ;
  - **bouton pause** de l'en-tête : tout est défait, la boîte reste ouverte avec ses 5 étiquettes.
- **Modifier le dessin** : la géométrie et la place des étiquettes sont dans `dessin.ts` (`REPERES` : étiquette et cible du fil, dans le repère 720 × 480).

## Confirmer un fait

Toutes les réponses se reportent dans `src/data/events.ts`, sur l'objet `SOLARBOX` :

- **Date** :
  - remplir `date` (et `fin`), au format ISO de l'heure du lieu ; ou `mois` (`'2027-05'`) si seul le mois est connu ;
  - l'éphéméride, les tickets et les cartes se mettent à jour seuls ;
  - le compte à rebours ne s'affiche pas sur cette fiche ; s'il le faut, ajouter `<Countdown>` dans `SolarBoxSheet.tsx`, comme sur la fiche du Summit.
- **Lieu** : `lieu`, `ville`, `pays` ; le ticket « Lieu » et les cartes les affichent dès que `pays` est rempli.
- **Programme** : `solarbox.programme.confirme = true`, après avoir ajusté les trois temps. La section nuit s'affiche alors en ligne.
- **Rôle de WAHHF Foundation** : `solarbox.roles.wahhfDetail.confirme = true` ajoute le volet solidaire au texte de la carte « Présenté avec ».
- **Logo d'IROKO Ventures** (fait au lot 15 bis) : `public/logos-partenaires/iroko-ventures.svg`, déclaré dans `organisateurs`. Le ticket « Porté par » et la carte le reprennent. C'est une copie de `IROKO-10-ventures.svg` (dossier des logos des pôles IROKO, à ne jamais modifier), nettoyée par SVGO 4 : préréglage par défaut sans `mergePaths` ni `convertPathData`, attributs `pathLength` retirés (ils ne servent qu'aux animations du site IROKO). Le rendu est identique au pixel près à l'original ; le SVG garde ses dimensions (1 254 × 1 340) et son `viewBox`. Pour un nouveau logo : refaire la copie de la même façon, ou changer l'adresse dans `organisateurs`.
- **Page SolarBox d'IROKO** : renseigner `IROKO_SOLARBOX_URL` dans `src/config/contact.ts` (adresse complète, en https://), une fois le site IROKO en ligne. La carte « IROKO Ventures » devient un lien, ouvert dans un nouvel onglet ; vide, elle n'est pas un lien.
- **Photo des jeunes** : un repère du catalogue publiable dans `photoParents`.
- **Traductions** : chaque texte changé en français se reporte dans `contenu.solarbox` de `src/locales/events/en.json` et `de.json`. Les tableaux s'y suivent dans le même ordre que le français.

Puis lancer `npm run check` (les trois langues sont exigées) et `npm run i18n:relire`.

## Vérifications (5 décembre 2026, build de production)

- **Même famille** : capture côte à côte avec la fiche du Summit à 1 440 px, `docs/references/solarbox-captures/cote-a-cote-1440-clair-fr.jpg`.
- **Faits** (texte de la page relevé en FR, EN, DE) :
  - aucun chiffre, prix, date, lieu ni partenaire du projet ;
  - les seuls chiffres sont les numéros des cartes, l'exemple d'indicatif du champ WhatsApp, et les dates des autres événements, déjà en ligne ;
  - aucun superlatif. « Là où elles seront le plus utiles » est devenu « là où elles répondront à un besoin ».
- **Couleurs** : relevé des couleurs calculées de tous les éléments de la fiche. Aucune teinte violette ou orange : seuls le logo IROKO et l'image en contiennent. Jamais la couleur cœur dans la boîte.
- **Structure** : 1 h1, des h2 et des h3 sans niveau sauté, en FR, EN et DE.
- **La boîte** (ordinateur, puis téléphone) :
  - fermée avant la scène, puis 1 à 5 étapes au fil du défilement ;
  - refermée en remontant ;
  - onglet caché pendant le défilement, puis rendu : la boîte rattrape la position ;
  - pause : ouverte, 5 étiquettes, sans scène collée ;
  - mouvement réduit : ouverte, 5 étiquettes, script non chargé ;
  - téléphone : parcours de 1 266 px, contre 2 250 px sur ordinateur.
- **Stabilité** : CLS 0 sur 4 passages complets (comme Road to Europe et le Summit). Aucune tâche de plus de 50 ms pendant le défilement de la boîte. Un essai d'allers-retours rapides a relevé une fois 0,00009 sur un titre resté immobile à l'écran.
- **Largeurs** : aucun défilement horizontal, et aucune étiquette hors du dessin, à 320, 390, 768, 1 024, 1 280 et 1 440 px, en clair et en sombre, en FR, EN et DE.
- **Ancres** : « Être prévenu » et « Découvrir le projet » atterrissent comme celles du Summit (même décalage sous l'en-tête).
- **L'image** : 3 affichages sur tout le site (la fiche, la carte de /evenements, la carte de /accueil), jamais deux fois sur une page.
- **Performance** :
  - JS initial (fichier d'entrée) : 157,2 Kio compressés, inchangé, pour un budget de 170 ;
  - la boîte : 2,3 Kio compressés, chargés quand la section approche ;
  - les fiches (EventPage, avec le Summit et SolarBox) : 17,1 Kio compressés.
- **Lighthouse mobile** :

  | Fiche | Performance | Accessibilité | CLS | LCP | TBT |
  |---|---|---|---|---|---|
  | SolarBox | 74 | 100 | 0 | 5,1 s | 210 ms |
  | Summit | 75 | 100 | 0 | 5,4 s | 150 ms |
  | Road to Europe | 75 | 100 | 0 | 5,6 s | 130 ms |

  Les tâches longues relevées sont celles du chargement, avec le processeur ralenti 4 fois ; elles existent sur toutes les fiches.
- **Captures** (`docs/references/solarbox-captures/`) :
  - la fiche complète à 1 440 et 390 px, en clair (FR) et en sombre (DE), en mouvement réduit (la boîte ouverte) ;
  - la boîte en 4 étapes d'ouverture, à 1 440 px (clair, FR) et à 390 px (sombre, DE) ;
  - l'en-tête ; la carte sur la liste et sur /accueil.

## Lot 15 bis (5 décembre 2026)

- **Logo d'IROKO Ventures** : il remplace celui du groupe sur la carte « IROKO Ventures » et dans le ticket « Porté par » (question 241). Vérifié en build de production à 390 et 1 440 px, en clair et en sombre : le logo se charge (affiché sur 44 px dans la carte, 36 px dans le ticket, sur sa pastille papier), la carte n'est pas un lien, aucune couleur violette ou orange hors du logo dans la section et les tickets, aucun défilement horizontal, console propre. Captures : `docs/references/solarbox-captures/logo-ventures-*.jpg`.
- **Lien vers la fiche SolarBox d'IROKO** : l'adresse est prévue dans `src/config/contact.ts` (`IROKO_SOLARBOX_URL`), vide pour l'instant (docs/a-faire-au-lancement.md). Vide, la carte n'est pas un lien. Remplie, elle devient un lien : vérifié sur un build d'essai avec une adresse fictive, puis retirée (lien externe, nouvel onglet annoncé aux lecteurs d'écran, flèche et survol des cartes-liens).
- **Document de relecture** (`docs/traductions-de-a-relire.md`) : le générateur (`scripts/traductions-a-relire.mjs`) rattache désormais à leurs données les surcouches qui n'ont pas d'identifiant commun avec elles (table `SURCOUCHES`). Il n'affiche plus jamais un français deviné : si plusieurs données répondent au même chemin, la ligne renvoie au fichier de données. Avant, les lignes `contenu` du Summit montraient le français d'autres pages (« WAHHF on Wheel », « Portugal »…), comme certaines lignes de Qui sommes-nous, des arnaques, de l'équipe et de la simulation. Vérifié ligne à ligne contre les données : Summit 321 lignes, SolarBox 167 (69 textes fixes, 98 de contenu), Qui sommes-nous 8, arnaques 29, équipe 5, simulation 86, sans aucune différence. Seules les 16 lignes de la page Don restent sans français (leurs données ne sont pas chargées par le générateur).
