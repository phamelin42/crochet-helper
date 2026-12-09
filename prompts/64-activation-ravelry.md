# 64 — Activer la recherche Ravelry, ouverte sans photos

**Étapes d'entonnoir servies : acquisition (une personne qui arrive avec une
envie, « un sapin de Noël », trouve un patron gratuit sans avoir de PDF, et
sans compte) et activation (elle repart avec un patron ouvert dans le
lecteur).**

## Pourquoi

Le lot 5 (fiche 61) a livré la recherche, la fiche et les favoris ; le lot 6a
(fiche 62) la connexion OAuth et le mode d'accès `compte` / `ouvert`. Tout était
éteint, dans l'attente de Ravelry. Le 01/12/2026, Ravelry a répondu par écrit
(Cass, équipe API) : « This is fine with me but if you would like to show
pattern photos, then you have to be sure that you are only showing them to
Ravelry users so you'd have to ask people to authenticate with Ravelry (as that
is someone else's content) ».

Décision de Phil : la recherche et la fiche sont **ouvertes à toutes, sans
aucune photo**. Les photos (cartes, fiche, galerie « Ouvrages réalisés ») ne
s'affichent qu'à une lectrice connectée à Ravelry.

## Objectif

Une visiteuse sans compte cherche, ouvre une fiche (texte, créatrice, fil,
difficulté), l'ajoute à ses favoris et la commence, sans voir une seule photo de
Ravelry ; une phrase lui dit qu'elle les verra en se connectant. Une lectrice
connectée voit les photos et la galerie.

## Décisions déjà prises (à appliquer sans les rediscuter)

- Le mode `ouvert` devient « ouvert sans photos » ; son nom est gardé, pas de
  troisième mode.
- Le Worker retire **toute clé de photo** de la réponse réduite sans jeton
  (`vignette`, `photos`), il ne se contente pas de les masquer à l'écran.
- Sans session : cartes sans image et sans place réservée ; la fiche montre
  « Connectez-vous à Ravelry pour voir les photos » (« Sign in with Ravelry to
  see the photos ») et le bouton de connexion existant. Connexion indisponible
  (`RAVELRY_CLIENT_ID` vide) : ni bouton ni phrase.
- Aucune `<img>` distante sans session, même si une adresse arrive.
- Umami ne reçoit jamais le terme cherché : `data-exclude-search="true"`.
- `FIL_RAVELRY_CLIENT_ID` reste vide : Phil n'a pas encore créé l'application
  OAuth. La connexion est alors indisponible proprement.

## Fichiers à lire

- `docs/adr-004-recherche-ravelry.md`, `prompts/61-*.md`, `prompts/62-*.md`
- `worker/src/ravelry.ts`, `ravelry-routes.ts`
- `src/app/core/ravelry/`, `src/app/features/discover/`, `shared/ui/pattern-card/`
- `src/app/core/analytics/analytics.service.ts`
- `e2e/ravelry-simule.ts`, `e2e/recherche-ravelry*.spec.ts`, `e2e/connexion-ravelry.spec.ts`

## À faire

1. Worker : sans jeton, réponse sans `vignette` ni `photos` ; galerie toujours
   refusée sans jeton ; avec jeton, inchangé.
2. Front : `DiscoverStore.cards` / `photos` gardés par la session ; `PatternCard`
   accepte `showMedia` ; `PhotosPrompt` (phrase et bouton) ; galerie absente sans
   connexion ; déconnexion en mode `ouvert` : résultats et fiche restent, sans
   photo ; 401 non renouvelable : demande rejouée sans jeton.
3. Connexion indisponible : pas de section dans Réglages, la page de retour dit
   « pas disponible ».
4. Activation : `angular.json` (URL du Worker, `'ouvert'`), `wrangler.toml`.
   Liens : quatrième place de l'en-tête, pied de page, écran de fin.
5. Umami : `data-exclude-search` sur le script, test, confidentialité FR et EN.
6. ADR-004, cette fiche, `prompts/README.md`, `automation/avancement.md`.

## Tests

Worker : boucle sur chaque route et chaque champ photo (liste, fiche, créatrice,
`first_photo` nul, photos imbriquées), avec et sans jeton. Unitaires : client
(réponse sans photo), magasin (connectée, sans connexion, déconnexion, 401),
carte sans média, fiche (phrase, bouton, indisponible, déconnexion pendant
l'ouverture), en-tête et pied (interrupteur allumé et éteint), Réglages, page de
retour, script Umami. e2e : aucune `<img>` ni requête de photo sans connexion,
photos et galerie après connexion, pré-rendu sans image, axe clair et sombre,
48 px, reflow 320 px, liens, sitemap.

## Critères d'acceptation

- `npm run verify:ci` et `npm run test:worker` verts ; bundle initial noté avant
  et après.
- Les pages de recherche restent `noIndex`, hors du sitemap.

## Hors périmètre

Enregistrer l'application OAuth (Phil) ; renseigner `FIL_RAVELRY_CLIENT_ID` ;
déployer le Worker (`npx wrangler deploy`, Phil) ; onglet dans la barre du mode
appli ; CSP (déjà ouverte aux images Ravelry).
