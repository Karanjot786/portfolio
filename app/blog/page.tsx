"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowUpRight, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { blog } from ".velite";

// Format date helper
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

// Calculate read time helper
const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min`;
};

// Transform Velite data to match our component interface
const allBlogPosts = blog.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: formatDate(post.publishedAt),
    readTime: post.readTime || calculateReadTime(post.content),
    tags: post.tags,
    featured: post.featured,
}));

const allTags = Array.from(
    new Set(allBlogPosts.flatMap((post) => post.tags))
).sort();

export default function BlogPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const filteredPosts = allBlogPosts.filter((post) => {
        const matchesSearch =
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTags =
            selectedTags.length === 0 ||
            selectedTags.some((tag) => post.tags.includes(tag));
        return matchesSearch && matchesTags;
    });

    const featuredPost = allBlogPosts.find((post) => post.featured);

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    return (
        <div className="min-h-screen py-12">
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
                            {allTags.map((tag) => (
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
                        <Link href={`/blog/${featuredPost.slug}`}>
                            <motion.article
                                whileHover={{ y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="group relative overflow-hidden rounded-2xl border border-border bg-card"
                            >
                                <div className="grid lg:grid-cols-2">
                                    {/* Image */}
                                    <div className="relative aspect-video overflow-hidden bg-muted lg:aspect-auto lg:h-full">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                                        <div className="absolute inset-0 flex items-center justify-center text-8xl">
                                            📝
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-col justify-center p-8 lg:p-12">
                                        <Badge className="mb-4 w-fit border-primary/50 bg-primary/10 text-primary">
                                            Featured Article
                                        </Badge>
                                        <h2 className="text-title group-hover:text-primary transition-colors">
                                            {featuredPost.title}
                                        </h2>
                                        <p className="mt-4 text-muted-foreground">
                                            {featuredPost.excerpt}
                                        </p>
                                        <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                {featuredPost.date}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {featuredPost.readTime}
                                            </span>
                                        </div>
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {featuredPost.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="secondary"
                                                    className="bg-secondary/50"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        </Link>
                    </ScrollReveal>
                )}

                {/* Blog Grid */}
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {filteredPosts
                        .filter((post) => !post.featured || searchQuery || selectedTags.length > 0)
                        .map((post) => (
                            <StaggerItem key={post.slug}>
                                <BlogCard post={post} />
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

interface BlogCardProps {
    post: {
        slug: string;
        title: string;
        excerpt: string;
        date: string;
        readTime: string;
        tags: string[];
    };
}

function BlogCard({ post }: BlogCardProps) {
    return (
        <Link href={`/blog/${post.slug}`}>
            <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50"
            >
                {/* Glow effect on hover */}
                <motion.div
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20"
                    style={{
                        background: "radial-gradient(circle at 50% 0%, #00ffff, transparent 60%)",
                    }}
                />

                <div className="relative p-6">
                    {/* Meta with animated icons */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <motion.span
                            className="flex items-center gap-1"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                transition={{ duration: 0.5 }}
                            >
                                <Calendar className="h-3.5 w-3.5" />
                            </motion.div>
                            {post.date}
                        </motion.span>
                        <motion.span
                            className="flex items-center gap-1"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                            >
                                <Clock className="h-3.5 w-3.5" />
                            </motion.div>
                            {post.readTime}
                        </motion.span>
                    </div>

                    {/* Title with slide on hover */}
                    <motion.h3
                        className="mt-4 text-lg font-semibold transition-colors group-hover:text-primary"
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        {post.title}
                    </motion.h3>

                    {/* Excerpt */}
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                        {post.excerpt}
                    </p>

                    {/* Tags with staggered animation */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag, index) => (
                            <motion.div
                                key={tag}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    delay: 0.1 * index,
                                    type: "spring",
                                    stiffness: 200,
                                }}
                            >
                                <Badge
                                    variant="secondary"
                                    className="bg-secondary/50 text-xs transition-all hover:scale-110 hover:bg-secondary cursor-default"
                                >
                                    {tag}
                                </Badge>
                            </motion.div>
                        ))}
                    </div>

                    {/* Read more with enhanced animation */}
                    <motion.div
                        className="mt-4 flex items-center gap-1 text-sm font-medium text-primary"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        <span className="opacity-0 transition-opacity group-hover:opacity-100">
                            Read article
                        </span>
                        <motion.div
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                            whileHover={{ x: 2, y: -2 }}
                        >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </motion.div>
                    </motion.div>
                </div>
            </motion.article>
        </Link>
    );
}

