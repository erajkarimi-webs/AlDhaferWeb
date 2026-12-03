/**
 * Fills index.html with page-specific head tags, JSON-LD and a static,
 * crawlable HTML snapshot of the page (for agents/crawlers that do not run JS).
 *
 * The snapshot lives inside <div id="root">, so React replaces it on mount and
 * the visible design is unchanged. It is visually hidden until then.
 *
 * Idempotent: it replaces existing tags, so it can run at build time (home page)
 * and again per request on the server (any page).
 */

import {
  SITE,
  SITE_PAGES,
  SitePage,
  canonicalUrl,
  markdownPath,
} from '../data/siteContent';
import { escapeHtml, markdownToHtml } from './markdown';
import { buildStructuredData } from './structuredData';

const VISUALLY_HIDDEN =
  'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0';

function replaceMeta(html: string, attr: 'name' | 'property', key: string, value: string): string {
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
  return re.test(html) ? html.replace(re, () => tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function replaceLink(html: string, rel: string, href: string, extra = ''): string {
  const re = new RegExp(`<link\\s+rel="${rel}"[^>]*>`);
  const tag = `<link rel="${rel}"${extra} href="${escapeHtml(href)}" />`;
  return re.test(html) ? html.replace(re, () => tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

export function renderStaticSnapshot(page: SitePage): string {
  const navLinks = SITE_PAGES.filter((p) => p.route !== 'terms' && p.route !== 'privacy')
    .map((p) => `<li><a href="${p.path}">${escapeHtml(p.label)}</a></li>`)
    .join('');
  const legalLinks = ['about', 'contact', 'terms', 'privacy']
    .map((r) => SITE_PAGES.find((p) => p.route === r)!)
    .map((p) => `<li><a href="${p.path}">${escapeHtml(p.label)}</a></li>`)
    .join('');

  return `<section id="static-content" style="${VISUALLY_HIDDEN}">
<nav aria-label="Main"><ul>${navLinks}</ul></nav>
<h1>${escapeHtml(page.h1)}</h1>
<p>${escapeHtml(page.description)}</p>
${markdownToHtml(page.markdown)}
<nav aria-label="Company"><ul>${legalLinks}</ul></nav>
<address>${escapeHtml(SITE.legalName)}, ${escapeHtml(SITE.address.street)}, ${escapeHtml(
    SITE.address.locality,
  )} ${SITE.address.postalCode}, ${escapeHtml(SITE.address.countryName)}. Email: <a href="mailto:${
    SITE.email
  }">${SITE.email}</a>. Tel: <a href="${SITE.telephoneHref}">${SITE.telephone}</a></address>
</section>`;
}

export function renderPageHtml(template: string, page: SitePage): string {
  const url = canonicalUrl(page);
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(page.title)}</title>`);
  html = replaceMeta(html, 'name', 'description', page.description);
  html = replaceMeta(html, 'property', 'og:title', page.title);
  html = replaceMeta(html, 'property', 'og:description', page.description);
  html = replaceMeta(html, 'property', 'og:url', url);
  html = replaceMeta(html, 'name', 'twitter:title', page.title);
  html = replaceMeta(html, 'name', 'twitter:description', page.description);
  html = replaceLink(html, 'canonical', url);
  html = replaceLink(html, 'alternate', markdownPath(page), ' type="text/markdown"');

  const jsonLd = JSON.stringify(buildStructuredData(page)).replace(/</g, '\\u003c');
  const ldTag = `<script type="application/ld+json" id="structured-data">${jsonLd}</script>`;
  const ldRe = /<script type="application\/ld\+json" id="structured-data">[\s\S]*?<\/script>/;
  html = ldRe.test(html) ? html.replace(ldRe, () => ldTag) : html.replace('</head>', `    ${ldTag}\n  </head>`);

  const snapshot = renderStaticSnapshot(page);
  const snapRe = /<section id="static-content"[\s\S]*?<\/section>/;
  html = snapRe.test(html)
    ? html.replace(snapRe, () => snapshot)
    : html.replace('<div id="root">', () => `<div id="root">${snapshot}`);

  return html;
}
