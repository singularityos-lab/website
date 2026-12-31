import type { APIRoute } from 'astro';
import { agentPages, isReference, markdownOf, pagePath } from '../lib/agent-docs.js';

export const GET: APIRoute = async ({ site }) => {
  const pages = (await agentPages()).filter((page) => !isReference(page));
  const base = (site?.href ?? 'https://sinty.dev/').replace(/\/$/, '');
  const body = pages.map((page) => `<!-- ${base}${pagePath(page)} -->\n\n${markdownOf(page)}`).join('\n\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
