# 66 — Articles des abréviations de crochet encore sans article : `puff`, `bphdc`, `fphdc`, `pc`, `flo`, `ch-sp`, `sc3tog`, `crab-st`

**Étape d'entonnoir servie : acquisition (« puff stitch crochet », « bphdc meaning »,
« fphdc », « popcorn stitch abbreviation », « flo crochet » : des requêtes précises
de crocheteuses qui lisent un patron, sur des pages d'abréviation qui n'ont
aujourd'hui aucun article et sont donc exclues de l'index).**

## Pourquoi

Les fiches 30, 55 et 65 ont donné un article à 43 entrées du glossaire. Sur les
66 entrées, 24 n'en ont pas encore. Du 21/12 au 27/12, la page la plus vue du
site après l'accueil est `/glossary/puff` (11 vues, contre 9 pour `/`), puis
`/glossary/bphdc` (5) : deux pages **sans article**, que `term-page.ts` marque
`noIndex`. Les provenances de la semaine sont toutes des moteurs de recherche
(DuckDuckGo 6, Ecosia 4, Bing 2, Yahoo 1, Qwant 1). Des personnes arrivent donc sur ces pages
par une requête, alors que la page est une définition d'une ligne, sans article
ni questions fréquentes, et qu'elle ne peut pas monter dans les résultats. C'est la
porte d'entrée la moins chère à élargir, et la file des fiches est vide. Sous le
plancher de 100 sessions (89 sur 7 jours) : fiche d'acquisition, aucune
conclusion sur le comportement. Le taux de rebond de la semaine (85 %) ne
justifie rien : il compte des pages-définitions lues d'un coup d'œil.

## Objectif

Huit articles, en français et en anglais, au gabarit de la fiche 65 : les huit
pages deviennent indexables, avec 400 à 600 mots chacune, questions fréquentes
comprises, et des liens vers les entrées voisines (`term-neighbors.ts`).

## Fichiers à lire

- `prompts/65-articles-abreviations-crochet.md` : gabarit, longueur, exactitude
- `src/app/features/glossary/data/term-articles.ts` et un fichier de
  `articles/` (`grep -n "bobble" articles/decorations.ts`) : forme d'un article
- `src/app/features/glossary/data/term-articles.spec.ts` : ce que le test exige
- `CLAUDE.md`, « Pièges » : français soigné (article devant un nom de maille,
  espaces insécables), une fiche qui énumère les formes les parcourt toutes

## À faire

1. Vérifier d'abord, par `grep -n "term: '<terme>'" src/app/features/reader/data/glossary.ts`,
   que les huit entrées existent et n'ont pas de redirection (`slst`, `rnds`
   en ont une, pas celles-ci) ; remplacer toute entrée absente par `rsc` ou `rnd`.
2. Écrire les huit articles dans un nouveau fichier `articles/` (par exemple
   `more-stitches.ts`) et le déclarer dans `term-articles.ts`, dont le
   commentaire de tête compte les articles.
3. Étendre `term-articles.spec.ts` : chaque terme de la liste a un article FR
   et EN dans la longueur demandée (boucle sur les huit).
4. Vérifier que les huit pages sortent du sitemap pré-rendu comme les autres
   pages à article.

## Mesure

Au moins 5 vues par mois cumulées sur les huit pages, dont une venue d'un moteur
de recherche, huit semaines après la mise en ligne. `puff` et `bphdc` comptent
à part : la référence est 16 vues sur la semaine du 21/12.

## Hors périmètre

Les entrées de tricot (`tbr`, `tog`, `rs`, `ws`) et les abréviations de fin de
patron (`beg`, `rem`) : une autre fiche si ces huit pages se lisent.
