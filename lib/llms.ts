import { promises as fs } from "node:fs";
import path from "node:path";
import { blog, projects } from ".velite";
import { getAllExperience } from "@/config/data/experience";
import { siteConfig } from "@/config/site.config";

const sortByPublishedDate = <T extends { publishedAt: string }>(items: T[]) => {
    return [...items].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
};

export function getAboutMarkdown() {
    const socialLinks = [
        `- GitHub: ${siteConfig.social.github}`,
        `- X/Twitter: ${siteConfig.social.twitter}`,
        `- LinkedIn: ${siteConfig.social.linkedin}`,
        `- Email: mailto:${siteConfig.social.email}`,
    ].join("\n");

    return `# About ${siteConfig.author.name}

${siteConfig.author.bio.long}

## Core Info

- Name: ${siteConfig.author.name}
- Role: ${siteConfig.tagline}
- Location: ${siteConfig.author.location.city}, ${siteConfig.author.location.country}
- Timezone: ${siteConfig.author.location.timezone}
- Website: ${siteConfig.url}

## Social

${socialLinks}
`;
}

export function getExperienceMarkdown() {
    const experiences = getAllExperience();

    const content = experiences
        .map((item) => {
            const dateRange = `${item.startDate} - ${item.current ? "Present" : item.endDate || "Present"}`;
            const highlights = item.highlights.map((highlight) => `- ${highlight}`).join("\n");
            const technologies =
                item.technologies.length > 0
                    ? item.technologies.map((tech) => tech.name).join(", ")
                    : "N/A";

            return `## ${item.role} @ ${item.company}

- Duration: ${dateRange}
- Location: ${item.location} (${item.locationType})
- Technologies: ${technologies}

### Highlights
${highlights}`;
        })
        .join("\n\n");

    return `# Experience

${content}
`;
}

export function getProjectsMarkdown() {
    const content = sortByPublishedDate(projects)
        .map((project) => {
            const categoryText =
                project.categories.length > 0
                    ? project.categories.join(", ")
                    : "General";
            const techText = project.techStack.length > 0 ? project.techStack.join(", ") : "N/A";
            const sourceLink = project.github ? `\n- Source: ${project.github}` : "";
            const liveLink = project.liveUrl ? `\n- Live: ${project.liveUrl}` : "";

            return `## ${project.title}

- URL: ${siteConfig.url}/projects/${project.slugAsParams}
- Status: ${project.status}
- Categories: ${categoryText}
- Tech Stack: ${techText}${sourceLink}${liveLink}

${project.description}`;
        })
        .join("\n\n");

    return `# Projects

${content}
`;
}

export function getBlogIndexMarkdown() {
    const items = sortByPublishedDate(blog)
        .map(
            (post) =>
                `- [${post.title}](${siteConfig.url}/blog/${post.slugAsParams}.mdx): ${post.excerpt}`
        )
        .join("\n");

    return `# Blog

${items}
`;
}

export async function getBlogMdxBySlug(slug: string) {
    const post = blog.find((item) => item.slugAsParams === slug);
    if (!post) {
        return null;
    }

    const filePath = path.join(process.cwd(), "content", "blog", `${slug}.mdx`);

    try {
        const source = await fs.readFile(filePath, "utf8");
        return source;
    } catch {
        return `---\ntitle: "${post.title}"\nexcerpt: "${post.excerpt}"\nsource: "${siteConfig.url}/blog/${slug}"\n---\n\n${post.excerpt}`;
    }
}

export async function getFullLlmsMarkdown() {
    const posts = sortByPublishedDate(blog);

    const postSections = await Promise.all(
        posts.map(async (post) => {
            const rawMdx = await getBlogMdxBySlug(post.slugAsParams);
            return `## ${post.title}\n\nSource: ${siteConfig.url}/blog/${post.slugAsParams}\n\n${rawMdx || post.excerpt}`;
        })
    );

    return `<SYSTEM>This document is a machine-readable profile for ${siteConfig.author.name}. It contains portfolio, experience, projects, and blog content.</SYSTEM>

# ${siteConfig.name}

> ${siteConfig.description}

${getAboutMarkdown()}

${getExperienceMarkdown()}

${getProjectsMarkdown()}

# Blog (Full Content)

${postSections.join("\n\n---\n\n")}
`;
}
