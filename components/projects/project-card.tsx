"use client";

import { useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getTechIcons } from "@/lib/tech-icons";
import { TechPill } from "@/components/shared/tech-pill";
import { ProjectFallbackVisual } from "./project-fallback-visual";

interface ProjectCardProps {
    project: {
        slugAsParams: string;
        title: string;
        description: string;
        coverImage?: string;
        categories: string[];
        techStack: string[];
        status: string;
    };
    index?: number;
    className?: string;
}

export function ProjectCard({ project, index = 0, className }: ProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);
    const techStack = getTechIcons(project.techStack);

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
                href={`/projects/${project.slugAsParams}`}
                className="block h-full overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
                {/* Cursor-following spotlight */}
                <div
                    ref={spotlightRef}
                    className="pointer-events-none absolute inset-0 z-10 rounded-xl opacity-0 transition-opacity duration-300"
                />

                {/* Cover image / fallback */}
                <div className="relative aspect-[16/10] overflow-hidden">
                    {project.coverImage ? (
                        <Image
                            src={project.coverImage}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                    ) : (
                        <ProjectFallbackVisual index={index} />
                    )}

                    {/* Status badge overlay */}
                    {project.status === "active" && (
                        <div className="absolute left-4 top-4 z-20">
                            <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs backdrop-blur-sm">
                                <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                Active
                            </Badge>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex flex-col p-5">
                    {/* Categories */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.categories.slice(0, 2).map((cat) => (
                            <span
                                key={cat}
                                className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70"
                            >
                                {cat}
                            </span>
                        ))}
                    </div>

                    {/* Title + arrow */}
                    <div className="mt-2 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight transition-colors duration-200 group-hover:text-primary">
                            {project.title}
                        </h3>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-muted-foreground/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary" />
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {techStack.slice(0, 5).map((tech) => (
                            <TechPill
                                key={tech.name}
                                name={tech.name}
                                color={tech.color}
                                icon={tech.icon}
                                compact
                            />
                        ))}
                        {techStack.length > 5 && (
                            <span className="text-xs text-muted-foreground/50">
                                +{techStack.length - 5}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </div>
    );
}
