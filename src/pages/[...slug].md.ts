import type { APIRoute, GetStaticPaths } from 'astro';
import { agentPages, markdownOf } from '../lib/agent-docs.js';

export const getStaticPaths: GetStaticPaths = async () => {
  const pages = await agentPages();
  return pages.map((page) => ({ params: { slug: page.id }, props: { page } }));
};

export const GET: APIRoute = ({ props }) =>
  new Response(markdownOf(props.page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
