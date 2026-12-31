import type { APIRoute } from 'astro';
import { agentPages, markdownPath, sectionOf } from '../lib/agent-docs.js';

export const GET: APIRoute = async ({ site }) => {
  const pages = await agentPages();
  const base = (site?.href ?? 'https://sinty.dev/').replace(/\/$/, '');
  const sections = new Map();
  for (const page of pages) {
    const name = sectionOf(page);
    if (!sections.has(name)) sections.set(name, []);
    const note = page.data.description ? `: ${page.data.description}` : '';
    sections.get(name).push(`- [${page.data.title}](${base}${markdownPath(page)})${note}`);
  }
  const lines = [
    '# Sinty OS and the Sinty desktop',
    '',
    '> Documentation of Sinty OS, the Sinty desktop and their developer platform: Foundation, sit, libsinty, SXI apps, the Store and the system services.',
    '',
    `Every page is available as Markdown at the address listed. The text of every page except the generated API reference is in ${base}/llms-full.txt. Instructions for coding agents that build Sinty apps: ${base}/developer/support/agent-guidelines.md`,
    '',
  ];
  for (const [name, entries] of sections) lines.push(`## ${name}`, '', ...entries, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
