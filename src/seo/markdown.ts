/**
 * Minimal Markdown -> HTML converter for the content in src/data/siteContent.ts.
 * Supports: ## headings, paragraphs, - / 1. lists, | tables |, > quotes,
 * **bold**, _italic_ and [links](url). Input is our own content, but all text
 * is HTML-escaped anyway.
 */

import { SITE } from '../data/siteContent';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inline(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
    let url = href;
    if (url.startsWith(SITE.origin)) {
      url = url.slice(SITE.origin.length) || '/';
    }
    return `<a href="${url}">${label}</a>`;
  });
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:]|$)/g, '$1<em>$2</em>');
  return html;
}

export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const out: string[] = [];
  let para: string[] = [];
  let list: 'ul' | 'ol' | null = null;
  let table: string[][] | null = null;

  const flushPara = () => {
    if (para.length) {
      out.push(`<p>${para.map(inline).join('<br>')}</p>`);
      para = [];
    }
  };
  const closeList = () => {
    if (list) {
      out.push(`</${list}>`);
      list = null;
    }
  };
  const flushTable = () => {
    if (!table) return;
    const [head, ...body] = table;
    out.push('<table>');
    out.push(`<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`);
    out.push(
      `<tbody>${body
        .map((row) => `<tr>${row.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`,
    );
    out.push('</table>');
    table = null;
  };
  const flushAll = () => {
    flushPara();
    closeList();
    flushTable();
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushAll();
      continue;
    }

    let m: RegExpExecArray | null;

    if ((m = /^(#{2,6})\s+(.*)$/.exec(line))) {
      flushAll();
      const level = m[1].length;
      out.push(`<h${level}>${inline(m[2])}</h${level}>`);
      continue;
    }

    if (/^\|.*\|$/.test(line)) {
      flushPara();
      closeList();
      if (/^\|[\s:|-]+\|$/.test(line)) continue; // separator row
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (!table) table = [];
      table.push(cells);
      continue;
    }

    if ((m = /^[-*]\s+(.*)$/.exec(line)) || (m = /^\d+\.\s+(.*)$/.exec(line))) {
      flushPara();
      flushTable();
      const kind: 'ul' | 'ol' = /^\d/.test(line) ? 'ol' : 'ul';
      if (list !== kind) {
        closeList();
        out.push(`<${kind}>`);
        list = kind;
      }
      out.push(`<li>${inline(m[1])}</li>`);
      continue;
    }

    if ((m = /^>\s?(.*)$/.exec(line))) {
      flushAll();
      out.push(`<blockquote><p>${inline(m[1])}</p></blockquote>`);
      continue;
    }

    closeList();
    flushTable();
    para.push(line.trim());
  }

  flushAll();
  return out.join('\n');
}
