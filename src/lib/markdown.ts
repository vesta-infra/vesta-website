import { getCollection, type CollectionEntry } from 'astro:content';

// Plain Markdown copies of the docs and posts, for AI assistants and anyone who would
// rather not parse HTML. llms.txt lists them.

type Entry = CollectionEntry<'docs'> | CollectionEntry<'blog'>;

export const pagePath = (entry: Entry) => `/${entry.collection}/${entry.slug}`;

export function toMarkdown(entry: Entry, site: URL): string {
  let inCode = false;
  const body = entry.body
    .split('\n')
    .filter((line) => {
      if (line.startsWith('```')) inCode = !inCode;
      // Screenshots are bundled under generated names, so their paths lead nowhere here.
      return inCode || !/^!\[.*\]\(\.\.?\//.test(line);
    })
    .map((line) => (inCode ? line : line.replace(/\]\(\/(?!\/)/g, `](${site.origin}/`)))
    .join('\n')
    .replace(/^\s*# .*\n/, '')
    .trim();
  return `# ${entry.data.title}\n\n> ${entry.data.description}\n\nSource: ${site.origin}${pagePath(entry)}\n\n${body}\n`;
}

const sections = ['Getting Started', 'Concepts', 'Web UI', 'Reference', 'Community'];

export async function allDocs() {
  const rank = (section: string) => (sections.indexOf(section) + 1) || sections.length + 1;
  return (await getCollection('docs')).sort(
    (a, b) => rank(a.data.section) - rank(b.data.section) || a.data.order - b.data.order,
  );
}

export async function allPosts() {
  return (await getCollection('blog')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const text = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
