import { siteConfig } from "@/config/site.config";
import { getBlogIndexMarkdown } from "@/lib/llms";

export const dynamic = "force-static";

export async function GET() {
    const content = `# ${siteConfig.name}

> ${siteConfig.description}

- [About](${siteConfig.url}/about.md): Personal profile and contact information.
- [Experience](${siteConfig.url}/experience.md): Work history and highlights.
- [Projects](${siteConfig.url}/projects.md): Selected projects and links.
- [Blog Index](${siteConfig.url}/llms.txt#blog): All blog entries with summaries.
- [Full LLM Context](${siteConfig.url}/llms-full.txt): Consolidated profile + full blog content.

${getBlogIndexMarkdown()}
`;

    return new Response(content, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
        },
    });
}
