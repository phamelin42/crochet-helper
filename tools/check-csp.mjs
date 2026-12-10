import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Vérifie que le HTML pré-rendu ne contient aucun gestionnaire d'événement
 * inline (`onload=`, `onclick=`…).
 *
 * Pourquoi ce garde-fou : l'optimisation `inlineCritical` d'Angular diffère la
 * feuille de style avec `media="print" onload="this.media='all'"`. Notre CSP
 * porte `script-src 'self'`, et un handler inline relève de `script-src`, pas
 * de `style-src` : il est donc bloqué, la feuille reste en `media="print"`, et
 * le site s'affiche sans style. Le symptôme est discret — tout va bien en
 * développement, où aucune CSP ne s'applique.
 *
 * Le jour où une mise à jour d'Angular réactive l'inlining, le build échoue
 * ici plutôt qu'en production.
 */

const ROOT = 'dist/fil-patterns/browser';

/**
 * Vercel et Netlify portent chacun leur propre copie de la CSP
 * (`vercel.json`, `netlify.toml`). Rien ne les lie automatiquement : une
 * mise à jour de l'une sans l'autre servirait une politique différente selon
 * l'hébergeur choisi, en silence.
 */
function cspFromVercel() {
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const block = config.headers?.find((entry) => entry.source === '/(.*)');
  return block?.headers?.find((header) => header.key === 'Content-Security-Policy')?.value;
}

function cspFromNetlify() {
  const toml = readFileSync('netlify.toml', 'utf8');
  return toml.match(/Content-Security-Policy\s*=\s*"([^"]+)"/)?.[1];
}

const vercelCsp = cspFromVercel();
const netlifyCsp = cspFromNetlify();

if (!vercelCsp || !netlifyCsp) {
  console.error('CSP introuvable dans vercel.json ou netlify.toml.');
  process.exit(1);
}

if (vercelCsp !== netlifyCsp) {
  console.error(
    `\nLa CSP diverge entre les deux hébergeurs :\n` +
      `  vercel.json  : ${vercelCsp}\n` +
      `  netlify.toml : ${netlifyCsp}\n`,
  );
  process.exit(1);
}

/**
 * La mesure d'audience charge `${ANALYTICS_ORIGIN}/script.js` et lui poste ses
 * événements : l'origine doit figurer dans `script-src` ET `connect-src`, sans
 * quoi le navigateur bloque la mesure en silence (voir
 * `docs/adr-001-mesure-audience.md`). Rien ne relie la constante TypeScript aux
 * en-têtes des hébergeurs : ce contrôle est ce lien.
 */
const analyticsOrigin = readFileSync('src/app/core/analytics/analytics.config.ts', 'utf8').match(
  /ANALYTICS_ORIGIN\s*=\s*'([^']*)'/,
)?.[1];

if (analyticsOrigin) {
  for (const directive of ['script-src', 'connect-src']) {
    const sources = vercelCsp.match(new RegExp(`${directive}([^;]*)`))?.[1] ?? '';
    if (!sources.split(/\s+/).includes(analyticsOrigin)) {
      console.error(
        `\nL'origine de mesure ${analyticsOrigin} est absente de ${directive} dans la CSP.\n` +
          `Ajoute-la dans vercel.json ET netlify.toml, à l'identique.\n`,
      );
      process.exit(1);
    }
  }
}

/**
 * La mise en forme par IA poste le texte du patron au Worker (ADR-003) :
 * l'origine de `AI_FORMAT_URL`, quand elle est renseignée, doit figurer dans
 * `connect-src`, sans quoi le navigateur bloque l'appel et chaque mise en forme
 * échoue en « indisponible ». Vide : la case n'apparaît pas, rien à vérifier.
 */
const aiFormatUrl = readFileSync('src/app/features/reader/data/ai-format.ts', 'utf8').match(
  /AI_FORMAT_URL\s*=\s*'([^']*)'/,
)?.[1];

if (aiFormatUrl) {
  const aiOrigin = new URL(aiFormatUrl).origin;
  const sources = vercelCsp.match(/connect-src([^;]*)/)?.[1] ?? '';
  if (!sources.split(/\s+/).includes(aiOrigin)) {
    console.error(
      `\nL'origine du Worker de mise en forme ${aiOrigin} est absente de connect-src dans la CSP.\n` +
        `Ajoute-la dans vercel.json ET netlify.toml, à l'identique.\n`,
    );
    process.exit(1);
  }
}

/**
 * Une image distante passe par le service worker, qui la récupère lui-même :
 * cette requête relève de `connect-src` (CSP servie avec `ngsw-worker.js`), pas
 * d'`img-src`. Une source présente dans `img-src` seulement est refusée au
 * service worker, qui répond alors « 504 Gateway Timeout » à la page : c'est ce
 * qui a masqué toutes les photos Ravelry en production (10/12/2026), alors que
 * les e2e, servis sans CSP, passaient.
 */
const directive = (nom) => (vercelCsp.match(new RegExp(`${nom}([^;]*)`))?.[1] ?? '').split(/\s+/);
const connectSources = directive('connect-src');
const imagesDistantes = directive('img-src').filter((s) => s.startsWith('https://'));
const manquantes = imagesDistantes.filter((s) => !connectSources.includes(s));
if (manquantes.length > 0) {
  console.error(
    `\nSources d'img-src absentes de connect-src : ${manquantes.join(', ')}.\n` +
      `Le service worker récupère les images sous connect-src : sans elles, il répond 504\n` +
      `et l'image ne s'affiche pas. Ajoute-les dans vercel.json ET netlify.toml, à l'identique.\n`,
  );
  process.exit(1);
}

/** `onload="…"`, `onclick="…"` : relèvent de `script-src`, pas de `style-src`. */
const INLINE_HANDLER = /\son[a-z]+\s*=\s*["']/i;

/**
 * Bloc `<script>` sans `src`. Les types non exécutables sont tolérés :
 * `application/json` (état d'hydratation) et `application/ld+json` (données
 * structurées) ne sont pas évalués comme du script.
 */
const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)([^>]*)>/gi;
const HARMLESS_TYPE = /type\s*=\s*["'](application\/(ld\+)?json)["']/i;

function inlineScripts(html) {
  return [...html.matchAll(INLINE_SCRIPT)]
    .map((match) => match[1])
    .filter((attrs) => !HARMLESS_TYPE.test(attrs));
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

const pages = htmlFiles(ROOT);
const offenders = pages.flatMap((path) => {
  const html = readFileSync(path, 'utf8');
  const problems = [];
  if (INLINE_HANDLER.test(html)) problems.push("gestionnaire d'événement inline");
  const scripts = inlineScripts(html);
  if (scripts.length) problems.push(`${scripts.length} script(s) inline : ${scripts.join(' | ')}`);
  return problems.length ? [`  ${path}\n    ${problems.join('\n    ')}`] : [];
});

if (offenders.length) {
  console.error(
    `\nCode inline détecté dans ${offenders.length} page(s) pré-rendue(s) :\n` +
      offenders.join('\n') +
      `\n\nLa CSP du site (script-src 'self') le bloquera silencieusement.\n` +
      `Pistes : optimization.styles.inlineCritical dans angular.json,\n` +
      `withEventReplay() dans app.config.ts.\n`,
  );
  process.exit(1);
}

console.log(
  `CSP : vercel.json et netlify.toml identiques, aucun code inline dans ${pages.length} pages pré-rendues.`,
);
