import { expect, test } from '@playwright/test';
import { simulerWorker, WORKER } from './ravelry-simule';

/**
 * Le build livré : l'interrupteur de la recherche Ravelry est renseigné, en mode
 * « ouvert sans photos » (ADR-004, réponse de Ravelry du 01/12/2026), et la
 * connexion à Ravelry est disponible (`FIL_RAVELRY_CLIENT_ID` renseigné le 10/12/2026).
 * Sans connexion : aucune photo, une invitation à se connecter pour les voir. Les
 * parcours complets, avec une connexion, sont ceux de `recherche-ravelry.spec.ts` et
 * `connexion-ravelry.spec.ts` (builds de test).
 */
const RECHERCHE = { en: '/find-a-pattern', fr: '/fr/trouver-un-patron' } as const;
const FAVORIS = { en: '/my-favorites', fr: '/fr/mes-favoris' } as const;
const CONNECTER = { en: 'Connect with Ravelry', fr: 'Se connecter avec Ravelry' } as const;
const INVITATION = {
  en: 'Sign in with Ravelry to see the photos',
  fr: 'Connectez-vous à Ravelry pour voir les photos',
} as const;
const PAGES = ['/', '/fr', '/my-projects', '/glossary', '/settings', '/privacy', '/fr/reglages'];

async function prete(page: import('@playwright/test').Page, chemin: string): Promise<void> {
  await page.goto(chemin);
  await page.locator('fil-root[data-ready]').waitFor({ state: 'attached' });
}

async function liens(page: import('@playwright/test').Page): Promise<string[]> {
  return page
    .locator('a[href]')
    .evaluateAll((l) => l.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
}

test('en-tête et pied de page lient la recherche, le pied lie aussi les favoris', async ({
  page,
}) => {
  for (const chemin of PAGES) {
    await prete(page, chemin);
    const hrefs = await liens(page);
    const fr = chemin.startsWith('/fr');
    expect(hrefs, chemin).toContain(fr ? RECHERCHE.fr : RECHERCHE.en);
    expect(hrefs, chemin).toContain(fr ? FAVORIS.fr : FAVORIS.en);
    const nav = page.getByRole('navigation', { name: fr ? 'Principale' : 'Main' });
    await expect(
      nav.getByRole('link', { name: fr ? 'Chercher' : 'Search', exact: true }),
    ).toBeVisible();
    await expect(nav.getByRole('link')).toHaveCount(4);
  }
});

test('le HTML pré-rendu lie la recherche et les favoris', async ({ request }) => {
  for (const [chemin, recherche, favoris] of [
    ['/', RECHERCHE.en, FAVORIS.en],
    ['/fr', RECHERCHE.fr, FAVORIS.fr],
    ['/glossary', RECHERCHE.en, FAVORIS.en],
  ] as const) {
    const html = await (await request.get(chemin)).text();
    expect(html, chemin).toContain(`href="${recherche}"`);
    expect(html, chemin).toContain(`href="${favoris}"`);
  }
});

test('les pages de recherche sont noindex et hors du sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const chemin of [...Object.values(RECHERCHE), ...Object.values(FAVORIS)]) {
    expect(sitemap, chemin).not.toContain(chemin);
    const html = await (await request.get(chemin)).text();
    expect(html, chemin).toMatch(/<meta name="robots" content="[^"]*noindex/);
  }
});

test('l’écran de fin propose de chercher un autre patron', async ({ page }) => {
  await prete(page, '/');
  await page.getByRole('button', { name: 'Example', exact: true }).click();
  const suivante = page.getByRole('button', { name: 'Next', exact: true });
  await expect(suivante).toBeEnabled();
  const titre = page.locator('.celebration-title');
  for (let i = 0; i < 120 && !(await titre.isVisible()); i++) {
    await suivante.click({ timeout: 1500 }).catch(() => undefined);
  }
  await expect(titre).toBeVisible();
  await expect(page.getByRole('link', { name: /Find another pattern/ })).toHaveAttribute(
    'href',
    RECHERCHE.en,
  );
});

for (const langue of ['en', 'fr'] as const) {
  test(`${langue} : la recherche fonctionne sans connexion, sans photo, et invite à se connecter pour les voir`, async ({
    page,
  }) => {
    const worker = await simulerWorker(page);
    await prete(page, `${RECHERCHE[langue]}?q=christmas+tree&craft=crochet`);
    await expect(page.getByRole('heading', { level: 3 })).toHaveCount(3);
    await expect(page.locator('main img')).toHaveCount(0);
    await expect(page.locator('.pattern-card-media')).toHaveCount(0);
    await page.getByRole('link', { name: 'Petit sapin au crochet' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Petit sapin au crochet');
    // Connexion disponible : l'invitation et le bouton sont là, les photos toujours pas.
    await expect(page.getByText(INVITATION[langue])).toBeVisible();
    await expect(page.getByRole('button', { name: CONNECTER[langue], exact: true })).toBeVisible();
    await expect(page.locator('main img')).toHaveCount(0);
    await expect(page.locator('#projects-title')).toHaveCount(0);
    expect(worker.images).toEqual([]);
    expect(worker.appels.some((a) => a.includes('/projets'))).toBe(false);
  });
}

for (const langue of ['en', 'fr'] as const) {
  test(`${langue} : dès l’arrivée sur la recherche, avant toute demande, on peut se connecter à Ravelry`, async ({
    page,
  }) => {
    const worker = await simulerWorker(page);
    await prete(page, RECHERCHE[langue]);
    await expect(page.getByText(INVITATION[langue])).toBeVisible();
    await expect(page.getByRole('button', { name: CONNECTER[langue], exact: true })).toBeVisible();
    expect(worker.appels).toEqual([]);
  });
}

test('mode appli : aucun onglet vers la recherche', async ({ page }) => {
  await prete(page, '/');
  await expect(page.locator('fil-tab-bar a[href="/find-a-pattern"]')).toHaveCount(0);
});

test('un retour de Ravelry sans départ est refusé sans rien appeler : ni le Worker, ni Ravelry', async ({
  page,
}) => {
  const appels: string[] = [];
  await page.route(`${WORKER}/**`, (route) => {
    appels.push(route.request().url());
    return route.abort();
  });
  await page.route('https://auth.ravelry.com/**', (route) => {
    appels.push(route.request().url());
    return route.abort();
  });
  // Un faux retour (aucun state gardé par l'appareil) : refusé avant tout échange de code.
  await page.goto('/ravelry-callback?code=code-secret&state=state-secret');
  await page.locator('fil-root[data-ready]').waitFor({ state: 'attached' });
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  // L'adresse est nettoyée, rien n'est gardé.
  await expect(page).toHaveURL(/\/ravelry-callback$/);
  expect(appels).toEqual([]);
  expect(
    await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage })),
  ).not.toContain('secret');
});

test('le HTML pré-rendu de la page de retour : texte d’attente, noindex, hors du sitemap', async ({
  request,
}) => {
  const html = await (await request.get('/ravelry-callback')).text();
  expect(html).toContain('Connexion à Ravelry en cours');
  expect(html).toMatch(/<meta name="robots" content="[^"]*noindex/);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('ravelry-callback');
});

test('aucun lien ne mène à la page de retour', async ({ page }) => {
  for (const chemin of PAGES) {
    await page.goto(chemin);
    await page.locator('fil-root[data-ready]').waitFor({ state: 'attached' });
    const hrefs = await page
      .locator('a[href]')
      .evaluateAll((liens) => liens.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
    expect(hrefs).not.toContain('/ravelry-callback');
  }
});

test('les réglages montrent la section Ravelry, avec le bouton de connexion', async ({ page }) => {
  for (const [chemin, bouton] of [
    ['/settings', CONNECTER.en],
    ['/fr/reglages', CONNECTER.fr],
  ]) {
    await page.goto(chemin);
    await page.locator('fil-root[data-ready]').waitFor({ state: 'attached' });
    await expect(page.getByRole('heading', { name: 'Ravelry', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: bouton, exact: true })).toBeVisible();
  }
});
