import type { APIRoute } from 'astro';
import { allDocs, allPosts, pagePath, text } from '../lib/markdown';

// See https://llmstxt.org
export const GET: APIRoute = async ({ site }) => {
  const link = (e: Parameters<typeof pagePath>[0]) =>
    `- [${e.data.title}](${site!.origin}${pagePath(e)}.md): ${e.data.description}`;
  return text(`# Vesta

> Vesta is a free, open-source (GPL-3.0), self-hosted Platform-as-a-Service for Kubernetes. It deploys apps from a container image, a git branch or an API call, and creates the Kubernetes resources itself, so nobody writes manifests.

- Runs on any Kubernetes 1.27 or newer cluster, including a single k3s server.
- Consists of a Kubernetes operator, a REST API, a web dashboard and a CLI. The CLI includes an MCP server for AI assistants.
- Install with \`curl -fsSL https://getvesta.sh/install.sh | sh\`. It needs kubectl and Helm 3, and brings a PostgreSQL database unless given one.
- Source code: https://github.com/vesta-infra/vesta-kubernetes

## Docs

${(await allDocs()).map(link).join('\n')}

## Blog

${(await allPosts()).map(link).join('\n')}

## Optional

- [All documentation in one file](${site!.origin}/llms-full.txt)
- [Pricing](${site!.origin}/pricing): Free, with paid support for organizations that want it
`);
};
