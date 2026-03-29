import type { MetadataRoute } from "next";
import { blog, projects } from ".velite";
import { componentsData } from "@/config/data/components";
import { siteConfig } from "@/config/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = siteConfig.url;
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
        { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${baseUrl}/components`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ];

    const blogRoutes: MetadataRoute.Sitemap = blog.map((post) => ({
        url: `${baseUrl}/blog/${post.slugAsParams}`,
        lastModified: new Date(post.updatedAt || post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${project.slugAsParams}`,
        lastModified: new Date(project.updatedAt || project.publishedAt),
        changeFrequency: "monthly",
        priority: 0.75,
    }));

    const componentRoutes: MetadataRoute.Sitemap = componentsData.map((component) => ({
        url: `${baseUrl}/components/${component.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...blogRoutes, ...projectRoutes, ...componentRoutes];
}
