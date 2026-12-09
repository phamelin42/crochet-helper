import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { I18nService } from '../../core/i18n/i18n.service';
import { ROUTE_PATHS, RouteName } from '../../core/i18n/route-paths';
import { RAVELRY_URL_TOKEN } from '../../core/ravelry/ravelry-access';
import { SiteFooter } from './site-footer';

/**
 * `reader` et `projects` sont déjà joignables ailleurs (marque, « Mes projets »).
 * `glossary` est dans la navigation d'en-tête, visible
 * sur toute page : l'y dupliquer coûterait du bundle initial sans ajouter de
 * maillage réel. Le pied de page se concentre sur ce qui manquait : les guides
 * et le kit créatrices, plus les réglages (taille du texte, fond sombre), que la
 * barre d'onglets du mode appli est seule à relier ailleurs et qui restent
 * introuvables sur le web sans ce lien.
 */
const EXEMPT: readonly RouteName[] = ['reader', 'projects', 'glossary'];

const WORKER = 'https://fil-ia.example/ravelry';

function setup(locale: 'fr' | 'en', ravelryUrl = WORKER) {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: RAVELRY_URL_TOKEN, useValue: ravelryUrl }],
  });
  const i18n = TestBed.inject(I18nService);
  i18n.setLocale(locale);
  const fixture = TestBed.createComponent(SiteFooter);
  fixture.detectChanges();
  return { host: fixture.nativeElement as HTMLElement, i18n };
}

describe('SiteFooter', () => {
  for (const locale of ['fr', 'en'] as const) {
    it(`relie chaque page publique en ${locale}, hors celles déjà en en-tête`, () => {
      const { host, i18n } = setup(locale);
      const hrefs = [...host.querySelectorAll('a')].map((a) => a.getAttribute('href'));

      for (const route of Object.keys(ROUTE_PATHS) as RouteName[]) {
        if (EXEMPT.includes(route)) continue;
        expect(hrefs, `route « ${route} » absente du pied de page en ${locale}`).toContain(
          i18n.link(route),
        );
      }
    });
  }

  it.each(['fr', 'en'] as const)(
    'ne lie ni la recherche Ravelry ni les favoris tant que l’interrupteur est éteint (%s)',
    (locale) => {
      const { host, i18n } = setup(locale, '');
      const hrefs = [...host.querySelectorAll('a')].map((a) => a.getAttribute('href'));
      expect(hrefs).not.toContain(i18n.link('findPattern'));
      expect(hrefs).not.toContain(i18n.link('myFavorites'));
    },
  );

  it("dit ce que l'outil fait des données, en une phrase", () => {
    const { host } = setup('fr');
    expect(host.textContent).toContain('Vos patrons restent sur votre appareil');
  });
});
