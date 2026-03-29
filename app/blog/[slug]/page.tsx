"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ShareButtons } from "@/components/blog/share-buttons";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { RelatedPosts } from "@/components/blog/related-posts";
import { BlogFallbackVisual } from "@/components/blog/blog-fallback-visual";
import { use } from "react";
import { blog } from ".velite";
import { getAllBlogPosts, formatDate, calculateReadTime } from "@/lib/blog";

type Params = Promise<{ slug: string }>;

// Reading time ring SVG
function ReadTimeRing({ minutes }: { minutes: number }) {
    const maxMinutes = 20;
    const ratio = Math.min(minutes / maxMinutes, 1);
    const circumference = 2 * Math.PI * 18;
    const offset = circumference * (1 - ratio);

    return (
        <div className="relative flex h-12 w-12 items-center justify-center">
            <svg className="h-12 w-12 -rotate-90" viewBox="0 0 40 40">
                <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-border"
                />
                <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="text-primary"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-xs font-bold text-foreground leading-none">{minutes}</span>
                <span className="text-[8px] text-muted-foreground leading-none">min</span>
            </div>
        </div>
    );
}

export default function BlogPostPage({ params }: { params: Params }) {
    const { slug } = use(params);
    const post = blog.find((p) => p.slugAsParams === slug);

    if (!post) {
        notFound();
    }

    const readTime = post.readTime || calculateReadTime(post.content);
    const minutes = parseInt(readTime) || 5;
    const allPosts = getAllBlogPosts();

    return (
        <>
            {/* Reading progress bar */}
            <ReadingProgress />

            <article className="min-h-screen">
                {/* Hero Header */}
                <header className="relative overflow-hidden border-b border-border bg-card/50 pt-24 pb-16">
                    {/* Background pattern */}
                    <div className="pointer-events-none absolute inset-0 opacity-30">
                        {post.coverImage ? (
                            <Image
                                src={post.coverImage}
                                alt=""
                                fill
                                sizes="100vw"
                                className="object-cover blur-3xl saturate-150"
                                aria-hidden="true"
                            />
                        ) : (
                            <BlogFallbackVisual index={0} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background" />
                    </div>

                    <div className="relative mx-auto max-w-4xl px-6">
                        {/* Back link */}
                        <Link
                            href="/blog"
                            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                            Back to Blog
                        </Link>

                        {/* Tags */}
                        <motion.div
                            className="mt-8 flex flex-wrap gap-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            {post.tags.map((tag) => (
                                <Badge
                                    key={tag}
                                    className="bg-primary/10 text-primary border-primary/50 cursor-default"
                                >
                                    {tag}
                                </Badge>
                            ))}
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {post.title}
                        </motion.h1>

                        {/* Excerpt */}
                        <motion.p
                            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            {post.excerpt}
                        </motion.p>

                        {/* Meta bar: author + date + read time + share */}
                        <motion.div
                            className="mt-8 flex flex-wrap items-center gap-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{post.author?.name}</span>
                                    {post.author?.bio && (
                                        <span className="text-xs text-muted-foreground">{post.author.bio}</span>
                                    )}
                                </div>
                            </div>

                            <Separator orientation="vertical" className="h-5" />

                            {/* Date */}
                            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                                <Calendar className="h-3.5 w-3.5" />
                                {formatDate(post.publishedAt)}
                            </span>

                            {/* Read time ring */}
                            <ReadTimeRing minutes={minutes} />

                            {/* Share buttons */}
                            <div className="ml-auto">
                                <ShareButtons
                                    title={post.title}
                                    url={typeof window !== "undefined" ? window.location.href : ""}
                                />
                            </div>
                        </motion.div>
                    </div>
                </header>

                {/* Content area: Two-column layout on desktop */}
                <div className="mx-auto max-w-6xl px-6 py-12">
                    <div className="grid gap-12 lg:grid-cols-[1fr_240px]">
                        {/* Main content */}
                        <motion.div
                            className="min-w-0"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <MDXContent code={post.content} />
                        </motion.div>

                        {/* Sticky TOC sidebar — desktop only */}
                        <aside className="hidden lg:block">
                            <div className="sticky top-24">
                                <TableOfContents />
                            </div>
                        </aside>
                    </div>
                </div>

                <Separator className="mx-auto max-w-4xl" />

                {/* Related Posts */}
                <div className="mx-auto max-w-6xl px-6 py-12">
                    <RelatedPosts
                        currentSlug={slug}
                        currentTags={post.tags}
                        allPosts={allPosts}
                    />
                </div>

                {/* Bottom navigation */}
                <div className="mx-auto max-w-4xl px-6 pb-16">
                    <Link
                        href="/blog"
                        className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        All Articles
                    </Link>
                </div>
            </article>
        </>
    );
}
