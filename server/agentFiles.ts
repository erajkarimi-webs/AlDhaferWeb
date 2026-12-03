/**
 * Generated agent-discovery documents: robots.txt, sitemap.xml, llms.txt and
 * the MCP Server Card. All content comes from src/data/siteContent.ts.
 */

import {
  SITE,
  SITE_PAGES,
  SitePage,
  canonicalUrl,
  markdownPath,
} from '../src/data/siteContent';
import { MCP_PROTOCOL_VERSION, MCP_SERVER_INFO, MCP_TOOLS } from './mcp';

export function robotsTxt(): string {
  return `# robots.txt for ${SITE.origin}
# Content signals (https://contentsignals.org):
#   search   = building a search index and showing links/snippets: allowed
#   ai-input = using content to answer a user's question in real time (RAG, agents): allowed
#   ai-train = training or fine-tuning AI models: not allowed

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${SITE.origin}/sitemap.xml
`;
}

export function sitemapXml(): string {
  const urls = SITE_PAGES.map(
    (p) => `  <url>
    <loc>${canonicalUrl(p)}</loc>
    <lastmod>${SITE.lastModified}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority.toFixed(1)}</priority>
  </url>`,
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function llmsLine(p: SitePage): string {
  return `- [${p.label}](${SITE.origin}${markdownPath(p)}): ${p.description}`;
}

export function llmsTxt(): string {
  const byRoute = (routes: string[]) =>
    SITE_PAGES.filter((p) => routes.includes(p.route)).map(llmsLine).join('\n');

  return `# ${SITE.legalName}

> ${SITE.description}

${SITE.name} is an engineering firm in ${SITE.address.locality}, ${SITE.address.countryName}, serving Oman, Saudi Arabia and the GCC. Every page is available as Markdown: request it with \`Accept: text/markdown\`, or append \`.md\` to the path (the home page is \`/index.md\`). Links below point to the Markdown versions; HTML pages are listed in ${SITE.origin}/sitemap.xml.

- Email: ${SITE.email}
- Phone: ${SITE.telephone}
- Address: ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}
- Hours: ${SITE.hours}

## Services

${byRoute(['tank-calibration', 'civil-water', 'advisory-trading'])}

## Products and tools

${byRoute(['products', 'digital-tools'])}

## Company

${byRoute(['home', 'about', 'contact'])}

## Agent access

- [MCP server card](${SITE.origin}/.well-known/mcp/server-card.json): read-only MCP server (Streamable HTTP) at ${SITE.origin}/mcp with tools to read company information and pages.
- [Sitemap](${SITE.origin}/sitemap.xml)
- [robots.txt](${SITE.origin}/robots.txt): search=yes, ai-input=yes, ai-train=no

## Optional

${byRoute(['terms', 'privacy'])}
`;
}

/** MCP Server Card (SEP-1649), served at /.well-known/mcp/server-card.json */
export function serverCard(): Record<string, unknown> {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: MCP_PROTOCOL_VERSION,
    name: MCP_SERVER_INFO.name,
    title: MCP_SERVER_INFO.title,
    description:
      'Read-only access to Al-Dhafer International company information, services, products, contact details and every website page as Markdown.',
    serverInfo: MCP_SERVER_INFO,
    iconUrl: `${SITE.origin}/assets/al-dhafer-logo.png`,
    websiteUrl: `${SITE.origin}/`,
    documentationUrl: `${SITE.origin}/llms.txt`,
    endpoint: `${SITE.origin}/mcp`,
    transport: {
      type: 'streamable-http',
      endpoint: `${SITE.origin}/mcp`,
    },
    remotes: [{ type: 'streamable-http', url: `${SITE.origin}/mcp` }],
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
    },
    authentication: { required: false, schemes: [] },
    tools: MCP_TOOLS.map((t) => ({
      name: t.name,
      title: t.title,
      description: t.description,
      inputSchema: t.inputSchema,
      annotations: t.annotations,
    })),
    resources: SITE_PAGES.map((p) => ({
      uri: canonicalUrl(p),
      name: p.route,
      title: p.label,
      mimeType: 'text/markdown',
    })),
    contact: { email: SITE.email, url: `${SITE.origin}/contact` },
  };
}
