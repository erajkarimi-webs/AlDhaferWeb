/**
 * WebMCP: exposes site tools to in-browser AI agents via
 * navigator.modelContext.registerTool() (https://github.com/webmachinelearning/webmcp).
 * No-op in browsers without WebMCP support.
 */

import {
  PAGE_BY_ROUTE,
  SITE,
  SITE_PAGES,
  SiteRoute,
  canonicalUrl,
  pageToMarkdown,
} from './data/siteContent';
import type { ServiceDivision } from './utils/inquiryLogic';

export const NAVIGATE_EVENT = 'aldhafer:navigate';
export const OPEN_QUOTE_EVENT = 'aldhafer:open-quote';

interface ToolContent {
  content: { type: 'text'; text: string }[];
  isError?: boolean;
}

interface WebMcpTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>, client?: unknown) => Promise<ToolContent> | ToolContent;
}

interface ModelContext {
  registerTool?: (tool: WebMcpTool) => unknown;
  provideContext?: (ctx: { tools: WebMcpTool[] }) => unknown;
}


const ok = (text: string): ToolContent => ({ content: [{ type: 'text', text }] });
const fail = (text: string): ToolContent => ({ content: [{ type: 'text', text }], isError: true });

const PAGE_IDS = SITE_PAGES.map((p) => p.route);
const DIVISIONS: ServiceDivision[] = [
  'tank-calibration',
  'civil-water',
  'advisory-training',
  'industrial-trading',
];

const isRoute = (v: unknown): v is SiteRoute =>
  typeof v === 'string' && (PAGE_IDS as string[]).includes(v);

const TOOLS: WebMcpTool[] = [
  {
    name: 'get_company_info',
    title: 'Company information',
    description:
      'Get an overview of Al-Dhafer International (Muscat, Oman): services, key facts, clients, FAQs and contact details, as Markdown.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => ok(pageToMarkdown(PAGE_BY_ROUTE.home)),
  },
  {
    name: 'get_contact_details',
    title: 'Contact details',
    description: 'Get the address, email, phone number and office hours of Al-Dhafer International.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      ok(
        [
          `Company: ${SITE.legalName}`,
          `Address: ${SITE.address.street}, ${SITE.address.locality} ${SITE.address.postalCode}, ${SITE.address.countryName}`,
          `Email: ${SITE.email}`,
          `Phone: ${SITE.telephone}`,
          `Hours: ${SITE.hours}`,
        ].join('\n'),
      ),
  },
  {
    name: 'get_page_content',
    title: 'Read a page',
    description: `Get the full content of a page on this website as Markdown. Pages: ${PAGE_IDS.join(', ')}.`,
    inputSchema: {
      type: 'object',
      properties: {
        page: { type: 'string', enum: PAGE_IDS, description: 'Page id, e.g. "tank-calibration".' },
      },
      required: ['page'],
    },
    annotations: { readOnlyHint: true },
    execute: ({ page }) =>
      isRoute(page) ? ok(pageToMarkdown(PAGE_BY_ROUTE[page])) : fail(`Unknown page. Use one of: ${PAGE_IDS.join(', ')}`),
  },
  {
    name: 'navigate_to_page',
    title: 'Open a page',
    description: `Show a page of this website to the user. Pages: ${PAGE_IDS.join(', ')}.`,
    inputSchema: {
      type: 'object',
      properties: {
        page: { type: 'string', enum: PAGE_IDS, description: 'Page id to open.' },
      },
      required: ['page'],
    },
    execute: ({ page }) => {
      if (!isRoute(page)) return fail(`Unknown page. Use one of: ${PAGE_IDS.join(', ')}`);
      window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { route: page } }));
      return ok(`Opened ${canonicalUrl(PAGE_BY_ROUTE[page])}`);
    },
  },
  {
    name: 'open_proposal_form',
    title: 'Open proposal request form',
    description:
      'Open the technical proposal request form for the user, preselecting a service division. The user reviews and submits it themselves.',
    inputSchema: {
      type: 'object',
      properties: {
        division: {
          type: 'string',
          enum: DIVISIONS,
          description: 'Service division to preselect.',
        },
      },
    },
    execute: ({ division }) => {
      const value = DIVISIONS.includes(division as ServiceDivision)
        ? (division as ServiceDivision)
        : 'tank-calibration';
      window.dispatchEvent(new CustomEvent(OPEN_QUOTE_EVENT, { detail: { division: value } }));
      return ok(`Opened the proposal request form (division: ${value}).`);
    },
  },
];

/**
 * Attributes for declarative WebMCP on a <form> (toolname / tooldescription).
 * Spread onto the element: `<form {...declarativeTool(...)}>`.
 */
export function declarativeTool(
  name: string,
  description: string,
): { toolname: string; tooldescription: string } {
  return { toolname: name, tooldescription: description };
}

let registered: ModelContext | undefined;

function tryRegister(): boolean {
  const mc =
    typeof navigator !== 'undefined'
      ? (navigator as unknown as { modelContext?: ModelContext }).modelContext
      : undefined;
  if (!mc) return false;
  if (registered === mc) return true;
  // Tools already registered by the inline script in index.html.
  const inline = (window as unknown as { __webmcpInline?: string[] }).__webmcpInline ?? [];
  if (typeof mc.registerTool === 'function') {
    // One tool failing (e.g. a duplicate name) must not block the others.
    for (const tool of TOOLS) {
      if (inline.includes(tool.name)) continue;
      try {
        mc.registerTool(tool);
      } catch (err) {
        console.warn(`WebMCP: could not register ${tool.name}`, err);
      }
    }
  } else if (typeof mc.provideContext === 'function') {
    try {
      mc.provideContext({ tools: TOOLS });
    } catch (err) {
      console.warn('WebMCP registration failed', err);
      return false;
    }
  } else {
    return false;
  }
  registered = mc;
  return true;
}

/**
 * Registers the tools as soon as navigator.modelContext exists. Runs at once
 * on page load; if the API is injected later (an extension or polyfill that
 * loads after the page), it retries on DOMContentLoaded, load and for a few
 * seconds after. No-op in browsers without WebMCP.
 */
export function registerWebMcpTools(): void {
  if (typeof window === 'undefined') return;
  if (tryRegister()) return;

  const retry = () => {
    tryRegister();
  };
  document.addEventListener('DOMContentLoaded', retry, { once: true });
  window.addEventListener('load', retry, { once: true });

  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (tryRegister() || attempts >= 20) window.clearInterval(timer);
  }, 250);
}
