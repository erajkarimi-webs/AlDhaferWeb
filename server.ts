/**
 * Express server for aldhaferinternational.com
 *
 *  - Serves the Vite build (dist/) with real URLs for every page
 *    (/, /about, /contact, /products, ... see src/data/siteContent.ts)
 *  - Per-page <title>, meta description, canonical, JSON-LD and a static
 *    crawlable HTML snapshot (src/seo/renderPage.ts)
 *  - Content negotiation: `Accept: text/markdown` returns Markdown; every page
 *    is also available at /<path>.md (home: /index.md)
 *  - RFC 8288 Link headers advertising llms.txt, the Markdown alternate,
 *    the sitemap and the MCP server card
 *  - /robots.txt, /sitemap.xml, /llms.txt, /.well-known/mcp/server-card.json
 *  - Read-only MCP server at /mcp
 *  - POST /api/send-email: quote & callback forms via Nodemailer (server/sendEmail.ts)
 *
 * Dev:  npm run dev      (Vite middleware, hot reload)
 * Prod: npm run build && npm start
 */

import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ViteDevServer } from 'vite';
import {
  SITE,
  SITE_PAGES,
  SitePage,
  canonicalUrl,
  findPageByPath,
  markdownPath,
  pageToMarkdown,
} from './src/data/siteContent';
import { renderPageHtml } from './src/seo/renderPage';
import { llmsTxt, robotsTxt, serverCard, sitemapXml } from './server/agentFiles';
import { mcpRouter } from './server/mcp';
import { sendEmailRouter } from './server/sendEmail';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(ROOT, 'dist');
// Production when NODE_ENV says so, or when running the compiled server.js.
const isProd =
  process.env.NODE_ENV === 'production' || !fileURLToPath(import.meta.url).endsWith('.ts');
const PORT = Number(process.env.PORT) || 3000;

const SERVER_CARD_PATH = '/.well-known/mcp/server-card.json';

function linkHeader(page: SitePage): string {
  return [
    `<${canonicalUrl(page)}>; rel="canonical"`,
    `<${SITE.origin}${markdownPath(page)}>; rel="alternate"; type="text/markdown"`,
    `<${SITE.origin}/llms.txt>; rel="describedby"; type="text/plain"`,
    `<${SITE.origin}/sitemap.xml>; rel="sitemap"; type="application/xml"`,
    `<${SITE.origin}${SERVER_CARD_PATH}>; rel="service-desc"; type="application/json"`,
  ].join(', ');
}

/** True when the client prefers Markdown over HTML (q-values respected). */
function wantsMarkdown(req: Request): boolean {
  const accept = req.get('accept') ?? '';
  if (!/text\/(x-)?markdown/i.test(accept)) return false;
  const best = req.accepts(['text/markdown', 'text/x-markdown', 'text/html']);
  return best === 'text/markdown' || best === 'text/x-markdown';
}

function sendMarkdown(res: Response, page: SitePage, status = 200): void {
  const body = pageToMarkdown(page);
  res
    .status(status)
    .set({
      'Content-Type': 'text/markdown; charset=utf-8',
      Link: linkHeader(page),
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=300',
      'X-Markdown-Tokens': String(Math.ceil(body.length / 4)),
    })
    .send(body);
}

async function main(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);

  // Redirect www -> apex so there is one canonical host.
  app.use((req, res, next) => {
    const host = req.hostname;
    if (host && host.startsWith('www.') && host.endsWith('aldhaferinternational.com')) {
      res.redirect(301, `${SITE.origin}${req.originalUrl}`);
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // ---- Agent discovery documents -------------------------------------------
  const textHeaders = { 'Cache-Control': 'public, max-age=3600', 'Access-Control-Allow-Origin': '*' };

  app.get('/robots.txt', (_req, res) => {
    res.set({ ...textHeaders, 'Content-Type': 'text/plain; charset=utf-8' }).send(robotsTxt());
  });
  app.get('/sitemap.xml', (_req, res) => {
    res.set({ ...textHeaders, 'Content-Type': 'application/xml; charset=utf-8' }).send(sitemapXml());
  });
  app.get(['/llms.txt', '/.well-known/llms.txt'], (_req, res) => {
    res.set({ ...textHeaders, 'Content-Type': 'text/plain; charset=utf-8' }).send(llmsTxt());
  });
  app.get([SERVER_CARD_PATH, '/.well-known/mcp.json'], (_req, res) => {
    res.set({ ...textHeaders, 'Content-Type': 'application/json; charset=utf-8' }).json(serverCard());
  });
  app.options([SERVER_CARD_PATH, '/llms.txt'], (_req, res) => {
    res.set({ 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' }).sendStatus(204);
  });

  app.use('/mcp', mcpRouter());

  // Quote + callback forms (Nodemailer via Hostinger SMTP). The old PHP URL is
  // routed to the same handler so cached pages keep working and the
  // public/send-email.php source is never served as a static file.
  const emailRouter = sendEmailRouter();
  app.use('/api/send-email', emailRouter);
  app.use('/send-email.php', emailRouter);

  // Explicit Markdown alternates: /index.md, /about.md, ...
  app.get(/^\/.+\.md$/, (req, res, next) => {
    const page = SITE_PAGES.find((p) => markdownPath(p) === req.path.toLowerCase());
    if (!page) {
      next();
      return;
    }
    sendMarkdown(res, page);
  });

  // ---- Front-end assets ------------------------------------------------------
  // The raw template must never be served directly.
  app.get('/index.html', (req, res) => {
    res.redirect(301, '/' + req.originalUrl.slice(req.path.length));
  });

  let vite: ViteDevServer | undefined;
  if (isProd) {
    app.use(express.static(DIST, { index: false, maxAge: '1d' }));
  } else {
    const { createServer } = await import('vite');
    vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
    app.use(vite.middlewares);
  }

  let cachedTemplate: string | undefined;
  async function loadTemplate(url: string): Promise<string> {
    if (vite) {
      const raw = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8');
      return vite.transformIndexHtml(url, raw);
    }
    cachedTemplate ??= fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');
    return cachedTemplate;
  }

  // ---- Pages (HTML or Markdown) ---------------------------------------------
  app.get('*', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const known = findPageByPath(req.path);
      // Unknown file-like paths (e.g. /missing.png) get a plain 404.
      if (!known && path.extname(req.path)) {
        res.status(404).type('text/plain').send('Not found');
        return;
      }

      // Send /About/ or /index.html to the canonical URL.
      if (known && req.path !== known.path) {
        const qs = req.originalUrl.slice(req.path.length);
        res.redirect(301, known.path + qs);
        return;
      }

      const page = known ?? SITE_PAGES[0];
      const status = known ? 200 : 404;

      if (wantsMarkdown(req)) {
        if (!known) {
          res.status(404).type('text/markdown').set('Vary', 'Accept').send('# Not found\n');
          return;
        }
        sendMarkdown(res, page, status);
        return;
      }

      const html = renderPageHtml(await loadTemplate(req.originalUrl), page);
      res
        .status(status)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          Link: linkHeader(page),
          Vary: 'Accept',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          ...(known ? {} : { 'X-Robots-Tag': 'noindex' }),
        })
        .send(html);
    } catch (err) {
      vite?.ssrFixStacktrace(err as Error);
      next(err);
    }
  });

  app.listen(PORT, () => {
    console.log(`Al-Dhafer site listening on http://localhost:${PORT} (${isProd ? 'production' : 'development'})`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
