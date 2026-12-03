/**
 * Minimal, stateless, read-only MCP server (Streamable HTTP transport, JSON
 * responses) mounted at /mcp. No SDK dependency: it implements initialize,
 * ping, tools/list, tools/call, resources/list and resources/read.
 */

import express, { Request, Response, Router } from 'express';
import {
  SITE,
  SITE_PAGES,
  SitePage,
  canonicalUrl,
  findPageByPath,
  markdownPath,
  pageToMarkdown,
} from '../src/data/siteContent';

export const MCP_PROTOCOL_VERSION = '2025-06-18';
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

export const MCP_SERVER_INFO = {
  name: 'com.aldhaferinternational/site',
  title: 'Al-Dhafer International',
  version: '1.0.0',
};

const PAGE_IDS = SITE_PAGES.map((p) => p.route);

type ToolResult = { content: { type: 'text'; text: string }[]; isError?: boolean };

interface ToolDef {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: Record<string, unknown>;
  run: (args: Record<string, unknown>) => ToolResult;
}

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const text = (t: string): ToolResult => ({ content: [{ type: 'text', text: t }] });

function resolvePage(id: unknown): SitePage | undefined {
  if (typeof id !== 'string') return undefined;
  const clean = id.trim().toLowerCase();
  return (
    SITE_PAGES.find((p) => p.route === clean) ??
    findPageByPath(clean.replace(SITE.origin, '').replace(/\.md$/, '').replace(/^\/index$/, '/') || '/')
  );
}

function contactText(): string {
  return [
    `Company: ${SITE.legalName}`,
    `Address: ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}`,
    `Email: ${SITE.email}`,
    `Phone: ${SITE.telephone}`,
    `Hours: ${SITE.hours}`,
    `Contact page: ${SITE.origin}/contact`,
  ].join('\n');
}

export const MCP_TOOLS: ToolDef[] = [
  {
    name: 'get_company_profile',
    title: 'Company profile',
    description:
      'Summary of Al-Dhafer International: what the company does, key facts, divisions, clients and contact details (Markdown).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    run: () => text(pageToMarkdown(SITE_PAGES[0])),
  },
  {
    name: 'get_contact_details',
    title: 'Contact details',
    description: 'Address, email, phone number and office hours of Al-Dhafer International in Muscat, Oman.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    run: () => text(contactText()),
  },
  {
    name: 'list_pages',
    title: 'List website pages',
    description: 'Lists every page on aldhaferinternational.com with its id, URL, Markdown URL and description.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: READ_ONLY,
    run: () =>
      text(
        SITE_PAGES.map(
          (p) =>
            `- ${p.route}: ${p.h1}\n  URL: ${canonicalUrl(p)}\n  Markdown: ${SITE.origin}${markdownPath(p)}\n  ${p.description}`,
        ).join('\n'),
      ),
  },
  {
    name: 'get_page',
    title: 'Get page as Markdown',
    description:
      'Returns the full content of one website page as Markdown. Use list_pages to see the available page ids.',
    inputSchema: {
      type: 'object',
      properties: {
        page: {
          type: 'string',
          enum: PAGE_IDS,
          description: 'Page id, e.g. "tank-calibration", "about", "contact".',
        },
      },
      required: ['page'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: (args) => {
      const page = resolvePage(args.page);
      if (!page) {
        return { ...text(`Unknown page. Valid ids: ${PAGE_IDS.join(', ')}`), isError: true };
      }
      return text(pageToMarkdown(page));
    },
  },
  {
    name: 'search_site',
    title: 'Search website',
    description:
      'Keyword search across all pages (services, products, tools, FAQs, company info). Returns matching sections with page URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 2, description: 'Words to search for, e.g. "ATG probes" or "flood".' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
    run: (args) => {
      const query = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
      const terms = query.split(/\s+/).filter((t) => t.length > 1);
      if (!terms.length) return { ...text('Provide a query of at least 2 characters.'), isError: true };

      const hits: { score: number; out: string }[] = [];
      for (const page of SITE_PAGES) {
        const blocks = `${page.h1}\n${page.description}\n\n${page.markdown}`.split(/\n\s*\n/);
        for (const block of blocks) {
          const lower = block.toLowerCase();
          const score = terms.reduce((n, t) => n + (lower.includes(t) ? 1 : 0), 0);
          if (score > 0) hits.push({ score, out: `[${page.label}](${canonicalUrl(page)})\n${block.trim()}` });
        }
      }
      hits.sort((a, b) => b.score - a.score);
      return text(hits.length ? hits.slice(0, 8).map((h) => h.out).join('\n\n---\n\n') : 'No matches found.');
    },
  },
];

type JsonRpcId = string | number | null;
interface JsonRpcRequest {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown>;
}

const rpcResult = (id: JsonRpcId, result: unknown) => ({ jsonrpc: '2.0', id, result });
const rpcError = (id: JsonRpcId, code: number, message: string) => ({
  jsonrpc: '2.0',
  id,
  error: { code, message },
});

function handle(msg: JsonRpcRequest): Record<string, unknown> | null {
  const id = msg.id ?? null;
  const isNotification = msg.id === undefined;
  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(id, -32600, 'Invalid Request');
  }
  if (isNotification) return null; // e.g. notifications/initialized

  const params = msg.params ?? {};
  switch (msg.method) {
    case 'initialize': {
      const requested = typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
      return rpcResult(id, {
        protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : MCP_PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: MCP_SERVER_INFO,
        instructions:
          'Read-only information about Al-Dhafer International (Muscat, Oman): 3D laser tank calibration, ATG systems, civil & water engineering, feasibility studies and trading. Start with get_company_profile or list_pages.',
      });
    }
    case 'ping':
      return rpcResult(id, {});
    case 'tools/list':
      return rpcResult(id, {
        tools: MCP_TOOLS.map(({ run: _run, ...def }) => def),
      });
    case 'tools/call': {
      const tool = MCP_TOOLS.find((t) => t.name === params.name);
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${String(params.name)}`);
      const args = (params.arguments && typeof params.arguments === 'object'
        ? params.arguments
        : {}) as Record<string, unknown>;
      return rpcResult(id, tool.run(args));
    }
    case 'resources/list':
      return rpcResult(id, {
        resources: SITE_PAGES.map((p) => ({
          uri: canonicalUrl(p),
          name: p.route,
          title: p.label,
          description: p.description,
          mimeType: 'text/markdown',
        })),
      });
    case 'resources/read': {
      const page = resolvePage(params.uri);
      if (!page) return rpcError(id, -32002, `Resource not found: ${String(params.uri)}`);
      return rpcResult(id, {
        contents: [{ uri: canonicalUrl(page), mimeType: 'text/markdown', text: pageToMarkdown(page) }],
      });
    }
    default:
      return rpcError(id, -32601, `Method not found: ${msg.method}`);
  }
}

export function mcpRouter(): Router {
  const router = express.Router();

  router.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
    );
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  router.post('/', express.json({ limit: '100kb' }), (req: Request, res: Response) => {
    const body = req.body as unknown;
    if (Array.isArray(body)) {
      const responses = body.map((m) => handle(m as JsonRpcRequest)).filter(Boolean);
      if (!responses.length) {
        res.sendStatus(202);
        return;
      }
      res.json(responses);
      return;
    }
    if (!body || typeof body !== 'object') {
      res.status(400).json(rpcError(null, -32700, 'Parse error'));
      return;
    }
    const response = handle(body as JsonRpcRequest);
    if (!response) {
      res.sendStatus(202);
      return;
    }
    res.json(response);
  });

  // No server-initiated SSE stream; stateless server has no sessions to delete.
  router.get('/', (_req, res) => {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json(rpcError(null, -32000, 'Method not allowed. POST JSON-RPC messages to this endpoint.'));
  });
  router.delete('/', (_req, res) => {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.sendStatus(405);
  });

  return router;
}
