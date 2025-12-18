import { defineConfig, defineCollection, s } from "velite";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";

const computedFields = <T extends { slug: string }>(data: T) => ({
    ...data,
    slugAsParams: data.slug.split("/").slice(1).join("/"),
});

const blog = defineCollection({
    name: "Post",
    pattern: "blog/**/*.mdx",
    schema: s
        .object({
            slug: s.path(),
            title: s.string().max(99),
            excerpt: s.string().max(999),
            content: s.mdx(),
            publishedAt: s.isodate(),
            updatedAt: s.isodate().optional(),
            featured: s.boolean().default(false),
            tags: s.array(s.string()).default([]),
            categories: s.array(s.string()).default([]),
            coverImage: s.string().optional(),
            thumbnail: s.string().optional(),
            ogImage: s.string().optional(),
            author: s.object({
                name: s.string(),
                avatar: s.string(),
                bio: s.string(),
            }).default({
                name: "Your Name",
                avatar: "/images/avatar.jpg",
                bio: "Full Stack Developer",
            }),
            readTime: s.string().optional(),
            canonicalUrl: s.string().optional(),
            series: s.object({
                name: s.string(),
                order: s.number(),
            }).optional(),
            relatedPosts: s.array(s.string()).optional(),
        })
        .transform(computedFields),
});

export default defineConfig({
    root: "content",
    output: {
        data: ".velite",
        assets: "public/static",
        base: "/static/",
        name: "[name]-[hash:6].[ext]",
        clean: true,
    },
    collections: { blog },
    mdx: {
        rehypePlugins: [
            rehypeSlug,
            [
                rehypePrettyCode,
                {
                    theme: "github-dark",
                    keepBackground: false,
                },
            ],
        ],
    },
});
