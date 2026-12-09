import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { I18nService } from '../../core/i18n/i18n.service';
import { RAVELRY_URL_TOKEN } from '../../core/ravelry/ravelry-access';
import { SiteHeader } from './site-header';

/** Un repère de navigation se nomme par son rôle, pas par une page : « Accueil »
 *  annoncerait « navigation Accueil » devant un menu de cinq pages. */
const NAMES = { fr: 'Principale', en: 'Main' } as const;

describe('SiteHeader', () => {
  for (const locale of ['fr', 'en'] as const) {
    it(`en ${locale}, le repère de navigation se nomme « ${NAMES[locale]} »`, () => {
      TestBed.configureTestingModule({ providers: [provideRouter([])] });
      TestBed.inject(I18nService).setLocale(locale);
      const fixture = TestBed.createComponent(SiteHeader);
      fixture.detectChanges();

      const nav = (fixture.nativeElement as HTMLElement).querySelector('nav');

      expect(nav?.getAttribute('aria-label')).toBe(NAMES[locale]);
    });

    it(`en ${locale}, la navigation compte quatre liens au plus (fiche 59)`, () => {
      TestBed.configureTestingModule({ providers: [provideRouter([])] });
      TestBed.inject(I18nService).setLocale(locale);
      const fixture = TestBed.createComponent(SiteHeader);
      fixture.detectChanges();

      const links = (fixture.nativeElement as HTMLElement).querySelectorAll('nav a');

      expect(links.length).toBeGreaterThan(0);
      expect(links.length).toBeLessThanOrEqual(4);
    });

    it.each([
      ['renseigné', 'https://fil-ia.example/ravelry', true],
      ['éteint', '', false],
    ])(
      `en ${locale}, interrupteur Ravelry %s : lien vers la recherche présent = %s`,
      (_nom, url, present) => {
        TestBed.configureTestingModule({
          providers: [provideRouter([]), { provide: RAVELRY_URL_TOKEN, useValue: url }],
        });
        const i18n = TestBed.inject(I18nService);
        i18n.setLocale(locale);
        const fixture = TestBed.createComponent(SiteHeader);
        fixture.detectChanges();

        const hrefs = [...(fixture.nativeElement as HTMLElement).querySelectorAll('nav a')].map(
          (a) => a.getAttribute('href'),
        );

        expect(hrefs.includes(i18n.link('findPattern'))).toBe(present);
        expect(hrefs.length).toBeLessThanOrEqual(4);
      },
    );
  }
});
