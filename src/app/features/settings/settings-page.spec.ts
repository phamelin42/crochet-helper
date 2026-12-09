import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import type { Locale } from '../../core/i18n/locale';
import { RAVELRY_URL_TOKEN } from '../../core/ravelry/ravelry-access';
import { RAVELRY_CLIENT_ID_TOKEN } from '../../core/ravelry/ravelry-connection-config';
import SettingsPage from './settings-page';

/** Le libellé que la lectrice voit au-dessus de chaque groupe, par langue. */
const VISIBLE_LABELS: Record<Locale, readonly string[]> = {
  fr: ['Taille du texte', 'À l’ouverture d’un patron'],
  en: ['Text size', 'When a pattern opens'],
};

describe('SettingsPage : groupes de boutons', () => {
  for (const locale of ['fr', 'en'] as const) {
    it(`en ${locale}, chaque groupe a un libellé visible, lié au groupe`, () => {
      TestBed.configureTestingModule({
        providers: [
          provideRouter([]),
          { provide: ActivatedRoute, useValue: { snapshot: { data: { locale } } } },
        ],
      });
      const fixture = TestBed.createComponent(SettingsPage);
      fixture.detectChanges();
      const host = fixture.nativeElement as HTMLElement;

      const groups = [...host.querySelectorAll('[role="radiogroup"]')];
      expect(groups.length).toBe(VISIBLE_LABELS[locale].length);
      groups.forEach((group, i) => {
        const id = group.getAttribute('aria-labelledby');
        const label = id ? host.querySelector(`#${id}`) : null;
        expect(label, `groupe ${i} sans libellé lié`).toBeTruthy();
        expect(label?.textContent?.trim()).toBe(VISIBLE_LABELS[locale][i]);
        expect(label?.classList.contains('visually-hidden')).toBe(false);
        expect(group.hasAttribute('aria-label'), 'pas de double nom').toBe(false);
      });
    });
  }
});

describe('SettingsPage : section Ravelry', () => {
  function monter(url: string, clientId: string): HTMLElement {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { snapshot: { data: { locale: 'en' } } } },
        { provide: RAVELRY_URL_TOKEN, useValue: url },
        { provide: RAVELRY_CLIENT_ID_TOKEN, useValue: clientId },
      ],
    });
    const fixture = TestBed.createComponent(SettingsPage);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it.each([
    ['recherche éteinte', '', 'client-id'],
    ['connexion indisponible (identifiant vide)', 'https://fil-ia.example/ravelry', ''],
  ])('%s : aucune section Ravelry, donc aucun bouton qui promet une connexion', (_nom, url, id) => {
    const host = monter(url, id);
    expect(host.querySelector('#settings-ravelry')).toBeNull();
  });

  it('recherche allumée et connexion possible : la section existe', () => {
    const host = monter('https://fil-ia.example/ravelry', 'client-id');
    expect(host.querySelector('#settings-ravelry')?.textContent).toBe('Ravelry');
  });
});
