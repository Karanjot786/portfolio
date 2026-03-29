"use client";

import { useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogFallbackVisual } from "./blog-fallback-visual";

interface BlogCardProps {
    post: {
        slugAsParams: string;
        title: string;
        excerpt: string;
        date: string;
        readTime: string;
        tags: string[];
        featured?: boolean;
        coverImage?: string;
    };
    index?: number;
    className?: string;
}

// Small circular SVG ring showing relative read time (visual indicator)
function ReadTimeRing({ minutes }: { minutes: number }) {
    const maxMinutes = 20;
    const ratio = Math.min(minutes / maxMinutes, 1);
    const circumference = 2 * Math.PI * 10;
    const offset = circumference * (1 - ratio);

    return (
        <div className="relative flex h-9 w-9 items-center justify-center">
            <svg className="h-9 w-9 -rotate-90" viewBox="0 0 24 24">
                <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-border"
                />
                <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="text-primary transition-all duration-700"
                />
            </svg>
            <span className="absolute text-[10px] font-semibold text-foreground">
                {minutes}
            </span>
        </div>
    );
}

export function BlogCard({ post, index = 0, className }: BlogCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);

    const minutes = parseInt(post.readTime) || 5;

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        const spotlight = spotlightRef.current;
        if (!card || !spotlight) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // 3D tilt
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        // Cursor spotlight
        spotlight.style.opacity = "1";
        spotlight.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 255, 255, 0.06), transparent 40%)`;
    }, []);

    const handleMouseLeave = useCallback(() => {
        const card = cardRef.current;
        const spotlight = spotlightRef.current;
        if (card) card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
        if (spotlight) spotlight.style.opacity = "0";
    }, []);

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`group relative h-full transition-transform duration-200 ease-out ${className ?? ""}`}
            style={{ transformStyle: "preserve-3d" }}
        >
            <Link
                href={`/blog/${post.slugAsParams}`}
                className="block h-full overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
                {/* Cursor-following spotlight */}
                <div
                    ref={spotlightRef}
                    className="pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300"
                />

                {/* Cover image / fallback */}
                <div className="relative aspect-[16/10] overflow-hidden">
                    {post.coverImage ? (
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                    ) : (
                        <BlogFallbackVisual index={index} />
                    )}

                    {/* Featured badge overlay */}
                    {post.featured && (
                        <div className="absolute left-4 top-4 z-20">
                            <Badge className="border-primary/40 bg-primary/10 text-primary text-xs backdrop-blur-sm">
                                Featured
                            </Badge>
                        </div>
                    )}

                    {/* Reading time ring — bottom right */}
                    <div className="absolute bottom-3 right-3 z-20">
                        <div className="rounded-full border border-white/[0.08] bg-background/80 p-1 backdrop-blur-sm">
                            <ReadTimeRing minutes={minutes} />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col p-5">
                    {/* Metadata line */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {post.readTime}
                        </span>
                    </div>

                    {/* Title + arrow */}
                    <div className="mt-2.5 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight transition-colors duration-200 group-hover:text-primary">
                            {post.title}
                        </h3>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-muted-foreground/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary" />
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full bg-secondary/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                            >
                                {tag}
                            </span>
                        ))}
                        {post.tags.length > 3 && (
                            <span className="text-[11px] text-muted-foreground/50">
                                +{post.tags.length - 3}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </div>
    );
}
