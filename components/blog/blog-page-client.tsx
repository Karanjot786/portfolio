"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Calendar, Clock, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { trackEvent } from "@/lib/events";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogFallbackVisual } from "@/components/blog/blog-fallback-visual";

interface BlogPost {
    slug: string;
    slugAsParams: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    featured?: boolean;
    coverImage?: string;
}

interface BlogPageClientProps {
    posts: BlogPost[];
    tags: string[];
}

export function BlogPageClient({ posts, tags }: BlogPageClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    useEffect(() => {
        const normalized = searchQuery.trim();
        if (normalized.length < 2) {
            return;
        }

        const timeout = window.setTimeout(() => {
            trackEvent({
                name: "blog_search",
                properties: { queryLength: normalized.length },
            });
        }, 400);

        return () => window.clearTimeout(timeout);
    }, [searchQuery]);

    const filteredPosts = posts.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTags =
            selectedTags.length === 0 ||
            selectedTags.some((tag) => post.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    const featuredPost = posts.find((post) => post.featured);

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <ScrollReveal>
                    <div className="max-w-3xl">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Blog
                        </span>
                        <h1 className="mt-2 text-headline">
                            Thoughts on{" "}
                            <GradientText>code</GradientText>, design & more
                        </h1>
                        <p className="mt-4 text-body-lg text-muted-foreground">
                            Articles about web development, open source, design systems, and
                            building products that matter.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Search & Filter */}
                <ScrollReveal delay={0.1} className="mt-12">
                    <div className="flex flex-col gap-6 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                        {/* Search */}
                        <div className="relative max-w-md flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-background/50 pl-10"
                            />
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <Badge
                                    key={tag}
                                    variant={selectedTags.includes(tag) ? "default" : "secondary"}
                                    className={`cursor-pointer transition-all hover:scale-105 ${selectedTags.includes(tag)
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary/50 hover:bg-secondary"
                                        }`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                    {selectedTags.includes(tag) && (
                                        <X className="ml-1 h-3 w-3" />
                                    )}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>

                {/* Featured Post */}
                {featuredPost && searchQuery === "" && selectedTags.length === 0 && (
                    <ScrollReveal delay={0.2} className="mt-12">
                        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/30">
                            {/* Overlay Link */}
                            <Link
                                href={`/blog/${featuredPost.slugAsParams}`}
                                className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                aria-label={`Read ${featuredPost.title}`}
                            />

                            <div className="grid lg:grid-cols-2">
                                {/* Cover visual */}
                                <div className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                                    {featuredPost.coverImage ? (
                                        <Image
                                            src={featuredPost.coverImage}
                                            alt={featuredPost.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <BlogFallbackVisual index={0} />
                                    )}

                                    {/* Decorative number */}
                                    <div className="absolute bottom-4 left-6 z-[5] lg:bottom-8 lg:left-8">
                                        <span
                                            className="pointer-events-none select-none font-display text-[6rem] font-bold leading-none tracking-tighter text-white/[0.08] lg:text-[8rem]"
                                            aria-hidden="true"
                                        >
                                            01
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-col justify-center p-8 lg:p-12">
                                    <Badge
                                        variant="outline"
                                        className="w-fit border-primary/40 text-primary text-xs"
                                    >
                                        Featured Article
                                    </Badge>

                                    <h2 className="mt-4 font-display text-3xl font-bold tracking-tight transition-colors duration-200 group-hover:text-primary lg:text-4xl">
                                        {featuredPost.title}
                                    </h2>

                                    <p className="mt-4 leading-relaxed text-muted-foreground">
                                        {featuredPost.excerpt}
                                    </p>

                                    <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {featuredPost.date}
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <Clock className="h-3.5 w-3.5" />
                                            {featuredPost.readTime}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {featuredPost.tags.slice(0, 5).map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full bg-secondary/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                        {featuredPost.tags.length > 5 && (
                                            <span className="text-xs text-muted-foreground/50">
                                                +{featuredPost.tags.length - 5}
                                            </span>
                                        )}
                                    </div>

                                    {/* Arrow indicator */}
                                    <span className="mt-8 ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground/0 transition-all duration-300 group-hover:text-primary">
                                        Read Article
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                )}

                {/* Blog Grid */}
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {filteredPosts
                        .filter((post) => {
                            if (!searchQuery && selectedTags.length === 0 && featuredPost) {
                                return post.slugAsParams !== featuredPost.slugAsParams;
                            }
                            return true;
                        })
                        .map((post, i) => (
                            <StaggerItem key={post.slugAsParams}>
                                <BlogCard post={post} index={i} />
                            </StaggerItem>
                        ))}
                </StaggerContainer>

                {/* No results */}
                {filteredPosts.length === 0 && (
                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground">
                            No articles found matching your criteria.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedTags([]);
                            }}
                            className="mt-2 text-primary hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
