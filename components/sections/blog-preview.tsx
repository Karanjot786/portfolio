"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";

const blogPosts = [
    {
        slug: "building-accessible-components",
        title: "Building Accessible React Components",
        excerpt:
            "A comprehensive guide to creating inclusive web components that work for everyone.",
        date: "Dec 15, 2024",
        readTime: "8 min",
        tags: ["React", "Accessibility"],
        featured: true,
    },
    {
        slug: "nextjs-performance-tips",
        title: "Next.js Performance Optimization Tips",
        excerpt:
            "Learn how to make your Next.js applications blazing fast with these proven techniques.",
        date: "Dec 10, 2024",
        readTime: "12 min",
        tags: ["Next.js", "Performance"],
        featured: false,
    },
    {
        slug: "typescript-best-practices",
        title: "TypeScript Best Practices in 2024",
        excerpt:
            "Modern TypeScript patterns and practices to write cleaner, more maintainable code.",
        date: "Dec 5, 2024",
        readTime: "10 min",
        tags: ["TypeScript", "Best Practices"],
        featured: false,
    },
];

export function BlogPreview() {
    return (
        <section className="relative py-32 bg-card/30">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="flex items-end justify-between">
                        <div>
                            <span className="text-sm font-medium uppercase tracking-widest text-primary">
                                Blog
                            </span>
                            <h2 className="mt-2 text-headline">
                                Latest{" "}
                                <span className="gradient-text">Articles</span>
                            </h2>
                            <p className="mt-4 max-w-xl text-muted-foreground">
                                Thoughts on web development, open source, and building products
                                that matter.
                            </p>
                        </div>
                        <Link
                            href="/blog"
                            className="group hidden items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:flex"
                        >
                            View all posts
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </ScrollReveal>

                {/* Blog Cards */}
                <StaggerContainer
                    className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {blogPosts.map((post) => (
                        <StaggerItem key={post.slug}>
                            <BlogCard post={post} />
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Mobile View All Link */}
                <ScrollReveal delay={0.4} className="mt-8 md:hidden">
                    <Link
                        href="/blog"
                        className="group flex items-center justify-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        View all posts
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </ScrollReveal>
            </div>
        </section>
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
        featured?: boolean;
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

                {/* Gradient border on hover */}
                <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="gradient-border h-full w-full rounded-xl" />
                </div>

                {/* Featured badge */}
                {post.featured && (
                    <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="absolute right-4 top-4 z-10"
                    >
                        <div className="relative">
                            {/* Pulse ring */}
                            <motion.div
                                className="absolute -inset-2 rounded-full bg-primary/30"
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <Badge className="border-primary/50 bg-primary/10 text-primary">
                                ⭐ Featured
                            </Badge>
                        </div>
                    </motion.div>
                )}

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

                    {/* Title with gradient on hover */}
                    <motion.h3
                        className="mt-4 text-lg font-semibold transition-colors group-hover:text-primary"
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        {post.title}
                    </motion.h3>

                    {/* Excerpt */}
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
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

                    {/* Read more indicator with enhanced animation */}
                    <motion.div
                        className="mt-4 flex items-center gap-1 text-sm font-medium text-primary"
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ x: 5 }}
                        animate={{ opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        style={{
                            opacity: 0,
                        }}
                        whileInView={{
                            opacity: [0, 1],
                        }}
                        viewport={{ once: false }}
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

