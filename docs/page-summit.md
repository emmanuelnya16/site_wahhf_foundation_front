# IROKO Innovation Summit 2027 (/evenements/iroko-innovation-summit-2027)

Lot 14 : la fiche du sommet du groupe IROKO à Abidjan (mars 2027), ajoutée aux pages Événements, avec sa carte sur la liste des événements et dans la section Événements de /accueil.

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

## Où sont les choses

| Quoi | Où |
|---|---|
| Données (français) | `src/data/events.ts`, `IROKO_SUMMIT_2027` (champs communs, puis `summit` pour la fiche) |
| Ordre « à la une » | `src/data/events.ts`, `A_LA_UNE` : le Summit, puis Road to Europe. Pour inverser, échanger les deux lignes |
| Carte (liste, /accueil) | `src/pages/events/EventsListPage.tsx`, `src/pages/accueil/CarteEvenement.tsx` : couverture, étiquette « Groupe IROKO », pastille « 4 jours », bouton « Me pré-inscrire » |
| Couverture et pièce fil rouge | `src/pages/events/summit/Couverture.tsx`, `Piece.tsx`, `src/styles/summit-couverture.css` |
| Fiche | `src/pages/events/summit/` (`SummitSheet.tsx` assemble les sections), `src/styles/summit.css` |
| Textes de la fiche | `src/locales/summit/{fr,en,de}.json` : textes fixes ; en anglais et en allemand, `contenu` traduit les données |
| Textes de la carte (en, de) | `src/locales/events/{en,de}.json`, `contenu.iroko-innovation-summit-2027` |

La route reste celle des fiches (`/evenements/:slug`) : `EventPage.tsx` choisit la fiche Summit grâce à `gabarit: 'summit'`.

## La fiche, section par section

| # | Section | Fond | Contenu |
|---|---|---|---|
| 1 | En-tête | brume | Nom (h1, deux lignes), sous-titre, message, « Me pré-inscrire » et « Voir le programme », logo IROKO « Organisé par le groupe IROKO ». La couverture (la pièce fil rouge, sans photo), une page d'éphéméride « Mars 2027 », la fiche technique en tickets (format, date, lieu, organisateur, participants attendus) |
| 2 | Le concept | sauge | Concevoir, Protéger, Partager en 3 cartes ; la pièce fil rouge et son interrupteur (voir plus bas) |
| 3 | Pourquoi ce sommet | brume | Le constat, puis la valeur ajoutée en 3 points |
| 4 | Les objectifs | sauge | 3 cartes : impact business, transfert de compétences, réseautage international, sans aucun chiffre |
| 5 | Le programme | nuit | 4 onglets (Jour 1 ouvert) : titre et thème du jour, séquences en tickets (horaire, séquence, contenu), encadré du jour (focus du panel, format des ateliers, Clinique). « Horaires indicatifs ». Jour 3 : « Gratuit pour les publics WAHHF » |
| 6 | Les acteurs | brume | 5 cartes : rôle, contributions, interventions au programme ; la carte WAHHF Foundation mène à la Simulation solidaire (/simulation) |
| 7 | Partenaires clés | sauge | Les 4 du document. Le bloc « Partenaires institutionnels » n'apparaît que si `institutionsConfirmees` n'est pas vide |
| 8 | Billetterie | brume | Deux billets : pass professionnel (Jours 1, 2 et 4, prix annoncé prochainement) et Jour 3 (gratuit pour les publics WAHHF, sur candidature) |
| 9 | Intervenants | sauge | 4 places « Intervenant révélé en janvier » (ingénierie, propriété intellectuelle, université allemande, expertise ivoirienne), silhouette neutre, jamais un visage |
| 10 | Prochaines étapes | brume | Le calendrier public sur la frise de Road to Europe, l'étape du mois en cours en soleil (« En ce moment ») |
| 11 | Le lieu | sauge | Abidjan, Côte d'Ivoire ; « Salle annoncée prochainement » ; pas de carte |
| 12 | Pré-inscription | forêt | Nom, e-mail, WhatsApp, pays, profil, intérêts, consentement, champ piège |
| 13 | FAQ | sauge | Les 7 questions du brief, réponses tirées du document, prudentes sur ce qui n'est pas arrêté |
| 14 | Autres événements | brume | Les autres fiches, en tickets-liens |

**La pièce fil rouge** est un dissipateur à ailettes, dessiné pour le site (aucune photo du sommet n'existe : jamais de fausse photo).
- Deux boutons à bascule (`aria-pressed`, un seul enfoncé) :
  - « Sa fonction → brevet » allume les ailettes ;
  - « Sa forme → dessin et modèle » allume le contour extérieur.
- Le nom du dessin dit ce qui est mis en évidence, et chaque changement est annoncé poliment.
- Légende : « Une même pièce peut cumuler deux protections. Ne divulguez jamais avant d'avoir déposé. »

**Le programme** suit le motif *Tabs* de l'APG (WAI-ARIA) :
- un seul onglet dans le parcours au clavier ;
- flèches gauche et droite, Début et Fin ;
- l'onglet suit le focus ;
- Tab mène au panneau.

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
  - le compte à rebours des cartes et l'éphéméride se mettent alors à jour seuls.
- **Salle** : `lieu`, et le texte `summit.fiche.salle`, en FR, EN et DE.
- **Prix du pass** : `summit.billetterie[0].prix = { fr: '…', en: '…', de: '…' }`, qui remplace « Prix annoncé prochainement ».
- **Institutions confirmées par écrit** : leurs noms dans `summit.institutionsConfirmees`. Le bloc « Partenaires institutionnels » apparaît alors.
- **Intervenants** : à leur révélation, remplacer les places de `summit.intervenantsAVenir` par de vraies cartes, avec les photos et l'accord des personnes.
- **Traductions** : chaque texte changé en français se reporte dans `contenu` de `src/locales/summit/en.json` et `de.json`. Les tableaux s'y suivent dans le même ordre que le français.

Puis lancer `npm run check`, qui exige les trois langues.

## Mouvement

La grammaire de la fiche Road to Europe :

- **Au chargement** :
  - les lignes du h1 montent l'une après l'autre, sans fondu (le titre reste l'élément LCP) ;
  - la page d'éphéméride se rabat ;
  - la pièce de la couverture se dessine.
- **À l'arrivée de chaque section** (`arrivee.ts`) :
  - les lignes des titres montent sous leur masque ;
  - la pièce fil rouge du concept se dessine, une seule fois.
- **Tickets et cartes** : ils arrivent avec les apparitions du site (`data-reveal="ev"`).
- **Le fil des prochaines étapes** se remplit au défilement (`EventsFrise`, GSAP, chargé après l'affichage).
- **Bouton pause** : tout est affiché directement. Les taches du fond s'arrêtent aussi hors de l'écran et quand l'onglet est caché.
- **Mouvement réduit** : rien ne bouge. Le dessin est complet et la frise pleine.

## Vérifications (étape 5, 1er décembre 2026, build de production)

- **Contenu** : recherche dans le code et les traductions (données, fiche, textes FR, EN, DE). Résultat :
  - aucun montant, pourcentage ni budget ;
  - aucun indicateur chiffré ;
  - aucune mention du sponsoring ;
  - aucun nom d'institution sollicitée (OIPI, INP-HB, ESATIC, chambre de commerce) ;
  - aucun des superlatifs listés, en français, en anglais ou en allemand.
- **Production** :
  - date « Mars 2027 · dates exactes annoncées prochainement » ; la proposition du 16 au 19 mars n'apparaît pas ;
  - pas de compte à rebours sur la fiche ; sur les cartes, les cases restent « – » ;
  - aucun intervenant nommé ;
  - le programme dit « Horaires indicatifs » ;
  - pass « Prix annoncé prochainement » ;
  - pas de bloc « Partenaires institutionnels ».
- **Structure** :
  - 1 h1 puis 14 h2, sans niveau sauté ;
  - aucune clé brute en FR, EN et DE, en clair et en sombre ;
  - deux sections voisines n'ont jamais le même fond.
- **Clavier** :
  - 81 arrêts, chacun avec un anneau visible, aucun hors de l'écran ;
  - onglets : un seul dans le parcours, flèches, Début et Fin, retour au premier après le dernier, Tab vers le panneau ;
  - interrupteur : `aria-pressed`, un seul bouton enfoncé, le dessin renommé à chaque changement ;
  - le champ piège est hors du parcours.
- **Formulaire** : envoyé vide, il affiche 5 erreurs reliées par `aria-describedby`, avec le focus sur la première. Rempli, il ouvre WhatsApp avec le message complet, et le cadre dit « prête », pas « envoyée ».
- **Largeurs** : aucun défilement horizontal à 320, 390, 768, 1 024 et 1 440 px, sur la fiche, la liste et /accueil.
- **Performance** :
  - JS initial (fichier d'entrée) : 157,7 Ko compressés, pour un budget de 170 Ko.
  - La fiche ajoute 14,5 Ko (EventPage) et 3,9 Ko de CSS ; les données d'événements partagées font 14,9 Ko.
- **Lighthouse mobile**, 3 passages sur la fiche (version finale) :
  - performance 74 à 80, accessibilité 100, bonnes pratiques 100, CLS 0 ;
  - LCP 4,1 à 4,4 s ; TBT 210 à 390 ms (la mesure varie beaucoup sur cette machine) ;
  - SEO 66 : le noindex voulu.
  - La fiche Road to Europe, dans les mêmes conditions : LCP 5,4 à 5,5 s, TBT 270 à 340 ms.
  - Réglage fait : seul le panneau ouvert du programme a son contenu (DOM 1 186 → 1 009 éléments). `content-visibility: auto` a été essayé puis retiré : sur téléphone, « Voir le programme » atterrissait 490 px trop haut, et le gain se perdait dans le bruit de mesure.
  - En mouvement réduit, en clair et en sombre : accessibilité 100, contrastes conformes sur toute la page.
- **/accueil** : le Summit est à la une dans la section Événements (carte, couverture, « Me pré-inscrire »). Road to Europe passe juste après sur la page Événements.
- **Captures** (`docs/references/summit-captures/`) :
  - fiche complète à 1 440 et 390 px, en clair (FR) et en sombre (DE) ;
  - les 4 onglets du programme ;
  - l'interrupteur dans ses deux positions ;
  - la pré-inscription vide, avec erreurs et prête ;
  - la carte sur la liste et sur /accueil.
