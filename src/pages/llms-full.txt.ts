import type { APIRoute } from 'astro';
import { allDocs, text, toMarkdown } from '../lib/markdown';

export const GET: APIRoute = async ({ site }) =>
  text((await allDocs()).map((entry) => toMarkdown(entry, site!)).join('\n---\n\n'));
