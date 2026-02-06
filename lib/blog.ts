import { blog } from ".velite";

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
export const getAllBlogPosts = () => {
    return blog.map((post) => ({
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        date: formatDate(post.publishedAt),
        readTime: post.readTime || calculateReadTime(post.content),
        tags: post.tags,
        featured: post.featured,
    }));
};

// Get recent blog posts (for preview)
export const getRecentBlogPosts = (limit: number = 3) => {
    return getAllBlogPosts()
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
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
