import { blog } from ".velite";

type BlogSourcePost = (typeof blog)[number];

export interface BlogPostSummary {
    slug: BlogSourcePost["slug"];
    slugAsParams: BlogSourcePost["slugAsParams"];
    title: BlogSourcePost["title"];
    excerpt: BlogSourcePost["excerpt"];
    publishedAt: BlogSourcePost["publishedAt"];
    date: string;
    readTime: string;
    tags: BlogSourcePost["tags"];
    featured: BlogSourcePost["featured"];
    coverImage?: string;
}

// Format date helper
export const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

// Calculate read time helper
export const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min`;
};

// Get all blog posts
export const getAllBlogPosts = (): BlogPostSummary[] => {
    return blog.map((post) => ({
        slug: post.slug,
        slugAsParams: post.slugAsParams,
        title: post.title,
        excerpt: post.excerpt,
        publishedAt: post.publishedAt,
        date: formatDate(post.publishedAt),
        readTime: post.readTime || calculateReadTime(post.content),
        tags: post.tags,
        featured: post.featured,
        coverImage: post.coverImage,
    }));
};

// Get recent blog posts (for preview)
export const getRecentBlogPosts = (limit: number = 3) => {
    return getAllBlogPosts()
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, limit);
};

// Get featured blog posts
export const getFeaturedBlogPosts = () => {
    return getAllBlogPosts().filter((post) => post.featured);
};

// Get all unique tags
export const getAllTags = () => {
    const allPosts = getAllBlogPosts();
    return Array.from(new Set(allPosts.flatMap((post) => post.tags))).sort();
};

// Get related posts by shared tags
export const getRelatedPosts = (
    slug: string,
    tags: string[],
    limit: number = 3
): BlogPostSummary[] => {
    return getAllBlogPosts()
        .filter((post) => post.slugAsParams !== slug)
        .map((post) => ({
            post,
            score: post.tags.filter((t) => tags.includes(t)).length,
        }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score || new Date(b.post.publishedAt).getTime() - new Date(a.post.publishedAt).getTime())
        .slice(0, limit)
        .map(({ post }) => post);
};
