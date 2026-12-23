import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import intro from '../content/llms-full-intro.md?raw';
import { GUIDE_KINDS } from '../guides';

// Everything an AI agent needs in one plain-text file, built from the guides so it can't drift from them.
export const GET: APIRoute = async ({ site }) => {
  const all = (await getCollection('guides')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const sections = GUIDE_KINDS.map(({ kind, heading }) => {
    const items = all.filter((g) => g.data.kind === kind);
    if (!items.length) return '';
    const body = items
      .map((g) => {
        const faq = g.data.faq.map(({ q, a }) => `Q: ${q}\nA: ${a}`).join('\n\n');
        return `### ${g.data.title}\n${new URL(`/guides/${g.id}`, site)}\n\n${g.data.description}\n\n${faq}`;
      })
      .join('\n\n');
    return `## ${heading}\n\n${body}`;
  }).filter(Boolean);
  return new Response(`${intro.trim()}\n\n${sections.join('\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
