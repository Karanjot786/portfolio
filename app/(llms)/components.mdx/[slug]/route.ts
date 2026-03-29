import { getComponentBySlug } from "@/config/data/components";

type RouteContext = {
    params: Promise<{ slug: string }> | { slug: string };
};

export const dynamic = "force-static";

export async function GET(_request: Request, context: RouteContext) {
    const params = await Promise.resolve(context.params);
    const component = getComponentBySlug(params.slug);

    if (!component) {
        return new Response("Not Found", { status: 404 });
    }

    const content = `---
title: "${component.name}"
description: "${component.description}"
source: "/components/${component.slug}"
---

## ${component.name}

${component.description}

### Category
${component.category}

### Tags
${component.tags.join(", ")}

### Usage
\`\`\`tsx
${component.usage}
\`\`\`

### Source
\`\`\`tsx
${component.code}
\`\`\`
`;

    return new Response(content, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
        },
    });
}
