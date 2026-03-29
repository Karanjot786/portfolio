"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { BlogCard } from "./blog-card";

interface RelatedPostsProps {
    currentSlug: string;
    currentTags: string[];
    allPosts: {
        slug: string;
        slugAsParams: string;
        title: string;
        excerpt: string;
        date: string;
        readTime: string;
        tags: string[];
        featured?: boolean;
        coverImage?: string;
    }[];
}

export function RelatedPosts({ currentSlug, currentTags, allPosts }: RelatedPostsProps) {
    // Score posts by shared tag count, exclude current, take top 3
    const related = allPosts
        .filter((p) => p.slugAsParams !== currentSlug)
        .map((p) => ({
            ...p,
            score: p.tags.filter((t) => currentTags.includes(t)).length,
        }))
        .filter((p) => p.score > 0)
        .sort((a, b) => b.score - a.score || new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    if (related.length === 0) return null;

    return (
        <section className="mt-16">
            <ScrollReveal>
                <div className="mb-8">
                    <span className="text-sm font-medium uppercase tracking-widest text-primary">
                        Keep Reading
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                        Related Articles
                    </h3>
                </div>
            </ScrollReveal>

            <StaggerContainer
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                staggerDelay={0.1}
            >
                {related.map((post, i) => (
                    <StaggerItem key={post.slugAsParams}>
                        <BlogCard post={post} index={i} />
                    </StaggerItem>
                ))}
            </StaggerContainer>
        </section>
    );
}
