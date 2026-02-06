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

const projects = defineCollection({
    name: "Project",
    pattern: "projects/**/*.mdx",
    schema: s
        .object({
            slug: s.path(),
            title: s.string().max(99),
            description: s.string().max(500),
            content: s.mdx(),
            publishedAt: s.isodate(),
            updatedAt: s.isodate().optional(),
            featured: s.boolean().default(false),
            status: s.enum(["active", "completed", "archived"]).default("completed"),
            categories: s.array(s.string()).default([]),
            techStack: s.array(s.string()).default([]),
            github: s.string().optional(),
            liveUrl: s.string().optional(),
            coverImage: s.string().optional(),
            thumbnail: s.string().optional(),
            startDate: s.string().optional(),
            endDate: s.string().optional(),
            metrics: s.object({
                users: s.string().optional(),
                performance: s.string().optional(),
                coverage: s.string().optional(),
            }).optional(),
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
    collections: { blog, projects },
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
