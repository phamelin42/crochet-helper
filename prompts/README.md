# Fiches de tâche pour agents

Chaque fichier `NN-*.md` est une **tâche autoportante** : un agent qui ne connaît
rien au projet peut l'exécuter en lisant `00-contexte.md` puis la fiche, sans
autre explication.

## Comment s'en servir

1. Ouvrir une session sur le dépôt propre (`git status` vide), sur une branche
   dédiée : `git switch -c <numéro>-<slug>`.
2. Donner à l'agent, dans cet ordre :
   - le contenu de `prompts/00-contexte.md` ;
   - le contenu de la fiche choisie.
3. Laisser l'agent boucler jusqu'à ce que `npm run verify` soit vert.
4. Relire le diff avant de fusionner. Les fiches disent explicitement ce qui est
   **hors périmètre** : un diff qui déborde est à renvoyer.

## Pourquoi elles sont écrites ainsi

Ces fiches visent des modèles économiques, qui travaillent bien quand le
périmètre est fermé et mal quand il faut deviner. Chacune donne donc :

- **la liste exacte des fichiers à lire** — pas « explore le dépôt » ;
- **le contrat d'interface** (signatures, noms de fichiers à créer) ;
- **des critères d'acceptation vérifiables**, pas des intentions ;
- **la commande de vérification** et l'obligation de la faire passer ;
- **les non-objectifs**, pour empêcher la dérive.

## Ordre d'exécution

Chaque fiche nomme, sous son titre, l'étape d'entonnoir qu'elle sert
(acquisition, activation, rétention, revenu).

L'ordre ci-dessous découle du plan d'acquisition, pas du confort technique. Les
trois premières sont une chaîne stricte : mesurer avant de changer, changer les
URL avant d'accumuler du référencement.

| #   | Fiche                              | Pourquoi à ce moment                                           |
| --- | ---------------------------------- | -------------------------------------------------------------- |
| 10  | Mesure de l'usage réel             | rien ne se décide à l'aveugle — **à faire en premier**         |
| 11  | Marque et domaine                  | migrer avant d'avoir du référencement à perdre                 |
| 12  | Anglais par défaut                 | chantier d'URL, même raison, juste après                       |
| 13  | Import PDF                         | le plus gros trou du produit, et la meilleure requête          |
| 14  | Une page par abréviation           | fait passer la surface indexable de 6 à plus de 100 pages      |
| 15  | Convertisseur US ↔ UK              | requête transactionnelle, données déjà en base                 |
| 16  | Projets multiples et sauvegarde    | absorbe la 01 ; c'est ce qui fait revenir les visiteuses       |
| 06  | Partage et impression              | la seule boucle qui amène une deuxième visiteuse               |
| 02  | Tests du lecteur                   | à remonter dès que le parseur bouge (fiche 13)                 |
| 03  | Formats de patrons supplémentaires | s'appuie sur les tests de la 02                                |
| 05  | Mode hors ligne (PWA)              | une icône sur l'écran d'accueil vaut mieux qu'un marque-page   |
| 07  | Audit d'accessibilité              | **traiter comme du fonctionnel** — public âgé en moyenne       |
| 09  | Performance et Core Web Vitals     | précondition du référencement                                  |
| 04  | Pages éditoriales de référencement | après la 14, qui couvre déjà l'essentiel du besoin             |
| 08  | Vitrine du design system           | documente ce qui existe, quand ça a cessé de bouger            |
| 21  | Mesurer le retour et la profondeur | le critère d'arrêt du plan n'est pas mesuré — rétention        |
| 18  | Matériel : en-têtes élargis        | activation : le premier découpage fait rester ou partir        |
| 22  | Liste d'attente                    | revenu : le signal qui décide du lot 8 (formulaire Tally)      |
| 23  | Kit pour les créatrices            | acquisition : le canal le mieux noté n'a aucun support         |
| 17  | Tailles de crochet mm ↔ US         | acquisition : requête fréquente, page qui reçoit ce public     |
| 19  | Envoyer un projet                  | acquisition : boucle de recommandation, progression comprise   |
| 20  | Comptes et paiement (cadrage)      | revenu : l'ADR-002 seul, gel levé par Phil le 30 septembre     |
| 24  | Mode lecture                       | activation : la promesse « en très grand » tenue sur tablette  |
| 26  | Première visite                    | activation : dire ce que fait l'outil avant de le montrer vide |
| 32  | Libellés, pied de page, lastmod    | activation et maillage : chaque commande a un mot              |
| 27  | Compteur de rangs en ligne         | acquisition : première page-outil, requête précise             |
| 34  | Images du PDF à l'étape            | activation : un PDF acheté sans ses photos ne sert à rien      |
| 35  | Diagrammes : charger et voir       | activation : les patrons en symboles entrent dans le lecteur   |
| 36  | Diagrammes : transcrire en texte   | activation : le pont diagramme → patron lisible, sans magie    |
| 25  | Vue d'ensemble et partage visible  | rétention : retrouver son rang ; la boucle de partage visible  |
| 29  | Page tailles de crochet            | acquisition : « crochet hook sizes chart », requête fréquente  |
| 28  | Calculateur d'échantillon          | acquisition : troisième page-outil                             |
| 31  | Lire un patron anglais en français | acquisition : marché francophone sans concurrent               |
| 30  | Contenu des pages d'abréviation    | acquisition : 60 mots par page ne se classent pas              |
| 33  | Glossaire sur téléphone            | acquisition : page d'entrée SEO utilisable d'un pouce          |
| 37  | Reconnaître les symboles (étude)   | **une décision, pas une fonction** : go / no-go chiffré        |
| 38  | Mode page pleine par défaut        | activation : l'étape seule à l'écran, comme promis             |
| 39  | Installer, marcher hors ligne      | rétention : une icône sur l'écran d'accueil ramène la lectrice |
| 40  | Page de confidentialité            | acquisition : exigée par le Play Store ; confiance             |
| 41  | Application Android (Play Store)   | acquisition : la boutique est un canal de recherche            |
| 42  | Taille du texte du système         | activation : le texte grossi du téléphone l'est aussi ici      |
| 43  | Mode appli (coquille mobile)       | rétention : une appli qui se comporte en appli se rouvre       |
| 44  | Du texte aux tours                 | activation : sans elle, aucun patron écrit ne se dessine       |
| 45  | Affichage diagramme                | rétention : toucher la maille où l'on en est, la retrouver     |
| 46  | Choix d'affichage à l'import       | activation : la lectrice choisit sa façon de suivre, retenue   |
| 47  | Grille de couleurs (tapisserie)    | rétention : un ouvrage en couleurs se suit sur des semaines    |
| 48  | Image en grille de crochet         | activation : une photo devient un ouvrage suivable             |
| 49  | Page-outil image en grille         | acquisition : requête fréquente, outils concurrents payants    |
| 50  | Tailles d'aiguilles à tricoter     | acquisition : la requête jumelle des crochets, sans page       |
| 51  | Poids de fil                       | acquisition : « worsted ou aran », le doute avant d'acheter    |
| 52  | Proxy de mise en forme par IA      | activation : un PDF mal extrait devient suivable (ADR-003)     |
| 53  | Case « remettre en forme par IA »  | activation : l'option, sa limite dite franchement, sans perte  |
| 54  | Métrage de fil                     | acquisition : « combien de pelotes ? », la question d'achat    |
| 55  | Abréviations de tricot (articles)  | acquisition : cinq pages tricot sans article, non indexées     |
| 56  | Cercle au crochet (calculateur)    | acquisition : « disque au crochet », ouvert dans le lecteur    |
| 57  | Clavier, focus et noms (audit)     | activation : le clavier et le focus ne cassent plus le patron  |
| 58  | Découpage fidèle                   | activation : rien ne se perd, conseils et photos à leur place  |
| 59  | Lisible à un mètre (audit)         | activation et rétention : texte, cibles et sortie lisibles     |
| 60  | Patron terminé et photo            | rétention : écran de fin, photo sur l'appareil, partage natif  |
| 61  | Rechercher un patron gratuit       | acquisition et activation : Ravelry, favoris, import guidé     |
| 62  | Connexion à Ravelry (OAuth 2.1)    | activation et rétention : recherche réservée aux connectées    |
| 63  | Fixtures de test sans droits       | activation : le découpage se teste sur des textes sans droits  |
| 64  | Activer la recherche Ravelry       | acquisition : recherche ouverte, photos aux connectées         |
| 65  | Abréviations de crochet (articles) | acquisition : huit pages sans article, non indexées            |
| 66  | Abréviations restantes (articles)  | acquisition : `puff` et `bphdc` sont lues, sans article        |

Les fiches 38 à 41 répondent à la demande de Phil du 30 septembre (mode page
pleine comme l'application Filo, hors ligne mis en avant, Play Store ; pas
d'App Store pour l'instant). La 41 suppose la 40 (URL de confidentialité).
La 42 répond à celle du 1er octobre : la taille du texte suit le système.
La 43 aussi : l'application installée doit ressembler à une application (onglets
en bas, plus d'en-tête ni de pied de page de site), avec le même code.

Les fiches 44 à 49 répondent à la demande de Phil du 2 octobre : deux
affichages du même patron, **texte** et **diagramme**, au choix à l'import
(choix retenu, modifiable) ; dans le diagramme, toucher une maille retient la
position et le survol dit quelle maille c'est ; une image devient une grille
de mailles serrées colorées, suivie comme dans Stitch Fiddle, gratuitement.
Elles s'enchaînent : 44 → 45 → 46, puis 47 → 48 → 49 (la 47 dessine dans le
cadre de la 45). Le passage diagramme → texte est déjà fait (lecture
automatique, branche `claude/diagram-image-recognition-g2b062`) : les 44 et 48
supposent cette branche fusionnée.

Les fiches 52 et 53 répondent à la demande de Phil du 16 octobre : une IA en
option (case décochée), 3 fois par jour, jamais plus de 10 € par mois
(`docs/adr-003-mise-en-forme-ia.md`). Elles s'enchaînent : la 53 lit le code
du Worker livré par la 52, et reste bloquée tant que la 52 n'est pas fusionnée.

La fiche `01` est absorbée par la `16` : ne pas l'exécuter séparément.

Les fiches 24 à 33 découlent de l'audit du 27 septembre
(`docs/audit-ux-acquisition-2026-09.md`). Une décision de Phil y reste en
attente, sans bloquer de fiche : les liens courts (la 25 place les boutons de
partage, pas le service). La vidéo de démonstration est écartée (décision du
27/09) : la 26 s'appuie sur une image statique.

Les fiches 34 à 37 répondent à la demande de Phil du 28 septembre (images des
PDF, diagrammes de crochet). Elles s'enchaînent : la 35 s'appuie sur le
stockage d'images de la 34, la 36 sur les symboles de la 35, la 37 sur les
deux. La reconnaissance automatique d'un diagramme n'est pas promise : la 37
la mesure et tranche, sans serveur ni clé d'API (règle n° 1).

## Règle d'enchaînement

Une fiche terminée, c'est : `npm run verify` vert, une PR ouverte, le tableau
ci-dessus relu. S'il reste une décision humaine en suspens, **s'arrêter et
demander**
plutôt que d'inventer — c'est écrit dans chaque fiche concernée.
