import { Locale } from './locale';

/**
 * Dictionnaires d'interface pour la coquille de l'application (en-tête,
 * navigation) : ce module fait partie du bundle initial, donc seuls les
 * textes affichés avant toute navigation vivent ici. Le texte propre à une
 * page paresseuse vit dans cette page — voir `features/reader/data/reader-copy.ts`
 * et `features/reader/pages/projects-page.ts` pour l'exemple.
 *
 * `fr` fait autorité : toute clé ajoutée ici doit exister dans les deux
 * langues, ce que `TranslationKey` garantit au compilateur.
 */
export const FR = {
  'ui.wake': "Garder l'écran allumé",
  'ui.dim': 'Fond sombre',
  'ui.skipToContent': 'Aller au contenu',
  'tab.label': 'Navigation principale',
  'tab.read': 'Lire',
  'tab.projects': 'Mes projets',
  'tab.glossary': 'Glossaire',
  'tab.settings': 'Réglages',
  'nav.reader': 'Lire',
  'nav.glossary': 'Glossaire',
  'nav.main': 'Principale',
  'nav.format': 'Préparer un patron',
  'nav.converter': 'US ↔ UK',
  'nav.projects': 'Mes projets',
  'nav.find': 'Trouver un patron',
  'ui.update': 'Mettre à jour',
  'ui.discord': 'Rejoindre le Discord',
  'footer.learn': 'Apprendre',
  'footer.project': 'Le projet',
  'footer.forDesigners': 'Vous créez des patrons ?',
  'footer.privacy': 'Confidentialité',
  'footer.settings': 'Réglages',
  'footer.findPattern': 'Trouver un patron',
  'footer.myFavorites': 'Mes favoris',
  'footer.rowCounter': 'Compteur de rangs',
  'footer.hookSizes': 'Tailles de crochet',
  'footer.needleSizes': 'Tailles d’aiguilles',
  'footer.yarnWeights': 'Poids de fil',
  'footer.yardageCalculator': 'Métrage de fil',
  'footer.imageGrid': 'Image en grille',
  'footer.gaugeCalculator': 'Calculateur d’échantillon',
  'footer.circleCalculator': 'Disque au crochet',
  'footer.readForeignPattern': 'Lire un patron anglais',
  'footer.guideReadingPattern': 'Lire un patron',
  'footer.guideReadingChart': 'Lire un diagramme',
  'footer.guideCrochetOrKnitting': 'Crochet ou tricot',
  'footer.tagline':
    'Gratuit, sans compte. Vos patrons restent sur votre appareil ; seule une mesure d’audience anonyme est collectée.',
} as const;

export type TranslationKey = keyof typeof FR;

export const EN: Record<TranslationKey, string> = {
  'ui.wake': 'Keep screen awake',
  'ui.dim': 'Dark background',
  'ui.skipToContent': 'Skip to content',
  'tab.label': 'Main navigation',
  'tab.read': 'Read',
  'tab.projects': 'My projects',
  'tab.glossary': 'Glossary',
  'tab.settings': 'Settings',
  'nav.reader': 'Read',
  'nav.glossary': 'Glossary',
  'nav.main': 'Main',
  'nav.format': 'Prepare a pattern',
  'nav.converter': 'US ↔ UK',
  'nav.projects': 'My projects',
  'nav.find': 'Find a pattern',
  'ui.update': 'Update',
  'ui.discord': 'Join the Discord',
  'footer.learn': 'Learn',
  'footer.project': 'The project',
  'footer.forDesigners': 'Do you design patterns?',
  'footer.privacy': 'Privacy',
  'footer.settings': 'Settings',
  'footer.findPattern': 'Find a pattern',
  'footer.myFavorites': 'My favourites',
  'footer.rowCounter': 'Row counter',
  'footer.hookSizes': 'Crochet hook sizes',
  'footer.needleSizes': 'Knitting needle sizes',
  'footer.yarnWeights': 'Yarn weight chart',
  'footer.yardageCalculator': 'Yarn yardage calculator',
  'footer.imageGrid': 'Image to chart',
  'footer.gaugeCalculator': 'Gauge calculator',
  'footer.circleCalculator': 'Crochet circle calculator',
  'footer.readForeignPattern': 'Reading a French pattern',
  'footer.guideReadingPattern': 'Reading a pattern',
  'footer.guideReadingChart': 'Reading a chart',
  'footer.guideCrochetOrKnitting': 'Crochet or knitting',
  'footer.tagline':
    'Free, no account. Your patterns stay on your device; only an anonymous audience measurement is collected.',
};

export const TRANSLATIONS: Record<Locale, Record<TranslationKey, string>> = { fr: FR, en: EN };
