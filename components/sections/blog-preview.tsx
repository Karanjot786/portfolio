"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { ScrambleText } from "@/components/shared/scramble-text";
import { ClipReveal } from "@/components/shared/clip-reveal";
import { getRecentBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/blog-card";

const blogPosts = getRecentBlogPosts(3);

export function BlogPreview() {
    if (blogPosts.length === 0) return null;

    return (
        <section className="relative py-32">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="flex items-end justify-between">
                        <div>
                            <ScrambleText
                                text="Blog"
                                trigger="inView"
                                className="text-sm font-medium uppercase tracking-widest text-primary"
                            />
                            <ClipReveal delay={0.1} className="mt-2">
                                <h2 className="text-headline">
                                    Latest{" "}
                                    <span className="gradient-text">Articles</span>
                                </h2>
                            </ClipReveal>
                            <p className="mt-4 max-w-xl text-muted-foreground">
                                Notes on web development, open source, and shipping products.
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

                {/* Blog Cards Grid */}
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {blogPosts.map((post, i) => (
                        <StaggerItem key={post.slugAsParams}>
                            <BlogCard post={post} index={i} />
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
