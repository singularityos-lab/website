import { getCollection } from 'astro:content';
import { developerAgentPages } from './agent-developer-pages.js';

const order = ['developer/discover', 'developer/design', 'developer/develop', 'developer/distribute', 'developer/support', 'developer/account', 'developer/news', 'developer/reference', 'docs'];

const rank = (id) => {
  if (id === 'developer') return -1;
  const index = order.findIndex((prefix) => id === prefix || id.startsWith(prefix + '/'));
  return index < 0 ? order.length : index;
};

export async function agentPages() {
  const pages = await getCollection('docs', ({ data }) => !data.draft);
  const all = [...pages.filter((page) => page.id !== 'index'), ...developerAgentPages()];
  return all.sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
}

export const isReference = (page) => page.id.startsWith('developer/reference/');

export const pagePath = (page) => `/${page.id}/`;

export const markdownPath = (page) => `/${page.id}.md`;

export function markdownOf(page) {
  const head = [`# ${page.data.title}`, ''];
  if (page.data.description) head.push(`> ${page.data.description}`, '');
  return head.join('\n') + '\n' + (page.body ?? '').trim() + '\n';
}

export function sectionOf(page) {
  if (page.id === 'developer') return 'Developer';
  if (page.id.startsWith('developer/reference/')) return 'Reference';
  if (page.id.startsWith('developer/')) {
    const name = page.id.split('/')[1];
    return `Developer: ${name.charAt(0).toUpperCase()}${name.slice(1)}`;
  }
  return 'Documentation';
}
