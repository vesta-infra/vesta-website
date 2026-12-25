import type { APIRoute } from 'astro';
import { allDocs, text, toMarkdown } from '../../lib/markdown';

export async function getStaticPaths() {
  return (await allDocs()).map((entry) => ({ params: { slug: entry.slug }, props: { entry } }));
}

export const GET: APIRoute = ({ props, site }) => text(toMarkdown(props.entry, site!));
