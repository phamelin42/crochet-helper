import { describe, expect, it } from 'vitest';
import { Locale } from '../../../core/i18n/locale';
import { GLOSSARY, pageEntryOf } from '../../reader/data/glossary';
import { TERM_ARTICLES, TermArticle } from './term-articles';

/**
 * Les sept entrées françaises du glossaire, puis les treize anglaises les plus
 * cherchées. Le cercle magique a une page par langue sous deux slugs
 * (`cercle-magique`, `magic-ring`) : un article chacun, dans sa langue.
 */
const SLUGS = [
  'ms',
  'db',
  'mc',
  'ml',
  'aug',
  'dim',
  'cercle-magique',
  'magic-ring',
  'sc',
  'dc',
  'hdc',
  'tr',
  'ch',
  'sl-st',
  'st',
  'inc',
  'dec',
  'sk',
  'yo',
  'rep',
  'blo',
  // Tricot : cinq entrées, un article chacune (fiche 55).
  'k2tog',
  'ssk',
  'm1',
  'tbl',
  'magic-loop',
  // Crochet : huit mailles et décors (fiche 65).
  'sc2tog',
  'dc2tog',
  'dc3tog',
  'fpdc',
  'bpdc',
  'picot',
  'shell',
  'bobble',
];
/**
 * Abréviations ambiguës enrichies ensuite : article plus court (le geste est
 * souvent simple), mais toujours une FAQ qui lève l'ambiguïté.
 */
const AMBIGUOUS_SLUGS = ['htr', 'dtr', 'trtr', 'ss', 'sp', 'dbr', 'cl', 'co', 'bo'];
/** Entrées à article dont le sens dépend du patron : la FAQ le dit. */
const WITH_FAQ = [...AMBIGUOUS_SLUGS, 'tr', 'mc', 'ml', 'ms'];
const LOCALES: readonly Locale[] = ['fr', 'en'];
/** Langues où un slug a sa page, donc son article. */
const localesOf = (slug: string): readonly Locale[] => {
  const entry = GLOSSARY.find((e) => e.slug === slug);
  return LOCALES.filter((locale) => entry && pageEntryOf(entry, locale) === entry);
};

const wordsOf = (article: TermArticle): number =>
  [...article.how, article.inPattern, article.usUk, ...article.mistakes, article.tip]
    .join(' ')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

describe('TERM_ARTICLES', () => {
  // Les abréviations françaises ajoutées depuis (br, dbr, tbr) ont leur page,
  // sans article : seules les sept premières, les plus cherchées, en portent un.
  it('couvre les sept premières entrées françaises du glossaire', () => {
    const french = GLOSSARY.filter((e) => e.lang === 'fr').map((e) => e.slug);
    for (const slug of SLUGS.slice(0, 7)) expect(french, slug).toContain(slug);
  });

  for (const slug of [...SLUGS, ...AMBIGUOUS_SLUGS]) {
    const [min, max] = SLUGS.includes(slug) ? [400, 600] : [200, 600];
    for (const locale of localesOf(slug)) {
      describe(`${slug} (${locale})`, () => {
        const article = TERM_ARTICLES[slug]?.[locale];

        it('existe', () => {
          expect(article).toBeDefined();
        });

        it(`compte entre ${min} et ${max} mots`, () => {
          expect(wordsOf(article!)).toBeGreaterThanOrEqual(min);
          expect(wordsOf(article!)).toBeLessThanOrEqual(max);
        });

        if (WITH_FAQ.includes(slug)) {
          it('répond à au moins deux questions', () => {
            expect(article!.faq?.length).toBeGreaterThanOrEqual(2);
            for (const { q, a } of article!.faq!) {
              expect(q.trim().endsWith('?'), q).toBe(true);
              expect(a.length).toBeGreaterThan(20);
            }
          });
        }

        it('donne au moins deux gestes et une erreur', () => {
          expect(article!.how.length).toBeGreaterThanOrEqual(2);
          expect(article!.mistakes.length).toBeGreaterThanOrEqual(1);
          expect(article!.inPattern).not.toBe('');
          expect(article!.usUk).not.toBe('');
          expect(article!.tip).not.toBe('');
        });
      });
    }
  }

  it('ne contient aucun slug absent du glossaire', () => {
    const known = new Set(GLOSSARY.map((e) => e.slug));
    for (const slug of Object.keys(TERM_ARTICLES)) expect(known.has(slug), slug).toBe(true);
  });

  it('ne contient que les slugs prévus', () => {
    expect(Object.keys(TERM_ARTICLES).sort()).toEqual([...SLUGS, ...AMBIGUOUS_SLUGS].sort());
  });

  it('n’écrit aucun article pour une langue où le slug redirige', () => {
    for (const [slug, byLocale] of Object.entries(TERM_ARTICLES)) {
      expect(Object.keys(byLocale).sort(), slug).toEqual([...localesOf(slug)].sort());
    }
  });
});
