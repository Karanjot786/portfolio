import { BlogPageClient } from "@/components/blog/blog-page-client";
import { getAllBlogPosts, getAllTags } from "@/lib/blog";

export default function BlogPage() {
    const allBlogPosts = getAllBlogPosts();
    const allTags = getAllTags();

    return <BlogPageClient posts={allBlogPosts} tags={allTags} />;
}
