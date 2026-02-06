"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ShareButtons } from "@/components/blog/share-buttons";
import { use } from "react";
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

type Params = Promise<{ slug: string }>;

export default function BlogPostPage({ params }: { params: Params }) {
    const { slug } = use(params);
    // Velite slugs include 'blog/' prefix, so we prepend it for matching
    const post = blog.find((p) => p.slug === `blog/${slug}`);

    if (!post) {
        notFound();
    }

    const readTime = post.readTime || calculateReadTime(post.content);

    return (
        <article className="min-h-screen py-12">
            <div className="mx-auto max-w-4xl px-6">
                {/* Back link */}
                <Link
                    href="/blog"
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Blog
                </Link>

                {/* Header */}
                <header className="mt-8">
                    {/* Tags with staggered animation */}
                    <div className="flex flex-wrap gap-2">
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
                                <Badge className="bg-primary/10 text-primary border-primary/50 transition-all hover:scale-110 cursor-default">
                                    {tag}
                                </Badge>
                            </motion.div>
                        ))}
                    </div>

                    <motion.h1
                        className="mt-4 text-headline"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {post.title}
                    </motion.h1>

                    <motion.p
                        className="mt-4 text-body-lg text-muted-foreground"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        {post.excerpt}
                    </motion.p>

                    {/* Metadata with animated icons */}
                    <motion.div
                        className="mt-6 flex items-center gap-6 text-sm text-muted-foreground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <motion.span
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                transition={{ duration: 0.5 }}
                            >
                                <Calendar className="h-4 w-4" />
                            </motion.div>
                            {formatDate(post.publishedAt)}
                        </motion.span>
                        <motion.span
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                            >
                                <Clock className="h-4 w-4" />
                            </motion.div>
                            {readTime} read
                        </motion.span>
                    </motion.div>

                    {/* Share buttons with staggered animation */}
                    <ShareButtons
                        title={post.title}
                        url={typeof window !== "undefined" ? window.location.href : ""}
                    />
                </header>

                <Separator className="my-8" />

                {/* MDX Content */}
                <motion.div
                    className="mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <MDXContent code={post.content} />
                </motion.div>

                <Separator className="my-12" />

                {/* Navigation */}
                <div className="flex justify-between">
                    <Link
                        href="/blog"
                        className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        All Articles
                    </Link>
                </div>
            </div>
        </article>
    );
}
