import { getBlogMdxBySlug } from "@/lib/llms";

type RouteContext = {
    params: Promise<{ slug: string }> | { slug: string };
};

export const dynamic = "force-static";

export async function GET(_request: Request, context: RouteContext) {
    const params = await Promise.resolve(context.params);
    const source = await getBlogMdxBySlug(params.slug);

    if (!source) {
        return new Response("Not Found", { status: 404 });
    }

    return new Response(source, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
        },
    });
}
