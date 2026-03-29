"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useCallback } from "react";
import { ArrowUpRight, Github, ExternalLink, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { ScrambleText } from "@/components/shared/scramble-text";
import { ClipReveal } from "@/components/shared/clip-reveal";
import { TechPill } from "@/components/shared/tech-pill";
import { getTechIcons } from "@/lib/tech-icons";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectNumber } from "@/components/projects/project-number";
import { ProjectFallbackVisual } from "@/components/projects/project-fallback-visual";
import { projects } from ".velite";

// Get featured projects from Velite
const featuredProjects = projects.filter((p) => p.featured);

export function FeaturedWork() {
    const mainProject = featuredProjects[0];
    const cardRef = useRef<HTMLDivElement>(null);
    const spotlightRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        const spotlight = spotlightRef.current;
        if (!card || !spotlight) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        spotlight.style.opacity = "1";
        spotlight.style.background = `radial-gradient(700px circle at ${x}px ${y}px, rgba(0, 255, 255, 0.07), transparent 40%)`;
    }, []);

    const handleMouseLeave = useCallback(() => {
        const spotlight = spotlightRef.current;
        if (spotlight) spotlight.style.opacity = "0";
    }, []);
    const mainTechStack = mainProject ? getTechIcons(mainProject.techStack) : [];

    if (!mainProject) return null;

    return (
        <section className="relative py-20 lg:py-32">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="flex items-end justify-between">
                        <div>
                            <ScrambleText
                                text="Portfolio"
                                trigger="inView"
                                className="text-sm font-medium uppercase tracking-widest text-primary"
                            />
                            <ClipReveal delay={0.1} className="mt-2">
                                <h2 className="text-headline">
                                    Featured{" "}
                                    <span className="gradient-text">Work</span>
                                </h2>
                            </ClipReveal>
                        </div>
                        <Link
                            href="/projects"
                            className="group hidden items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:flex"
                        >
                            View all projects
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </ScrollReveal>

                {/* Hero Featured Project — editorial spread */}
                <ScrollReveal delay={0.2} className="mt-12">
                    <div
                        ref={cardRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/30"
                    >
                        {/* Cursor-following spotlight */}
                        <div
                            ref={spotlightRef}
                            className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-300 rounded-2xl"
                        />
                        {/* Invisible overlay link covers entire card */}
                        <Link
                            href={`/projects/${mainProject.slugAsParams}`}
                            className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            aria-label={`View details for ${mainProject.title}`}
                        />
                        <div className="grid lg:grid-cols-2">
                            {/* Cover visual */}
                            <div className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-[420px]">
                                {mainProject.coverImage ? (
                                    <Image
                                        src={mainProject.coverImage}
                                        alt={mainProject.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                ) : (
                                    <ProjectFallbackVisual index={0} />
                                )}

                                {/* Large decorative number */}
                                <div className="absolute bottom-4 left-6 z-10 lg:bottom-8 lg:left-8">
                                    <ProjectNumber number={1} className="!text-[6rem] !text-white/[0.08] lg:!text-[8rem]" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-center p-8 lg:p-12">
                                <div className="flex items-center gap-3">
                                    <Badge
                                        variant="outline"
                                        className="border-primary/40 text-primary text-xs"
                                    >
                                        Featured
                                    </Badge>
                                    {mainProject.status === "active" && (
                                        <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs">
                                            <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                            Active
                                        </Badge>
                                    )}
                                </div>

                                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight transition-colors duration-200 group-hover:text-primary lg:text-4xl">
                                    {mainProject.title}
                                </h3>

                                <p className="mt-4 leading-relaxed text-muted-foreground">
                                    {mainProject.description}
                                </p>

                                {/* Tech stack — interactive pills */}
                                <div className="relative z-20 mt-6 flex flex-wrap items-center gap-2">
                                    {mainTechStack.map((tech) => (
                                        <TechPill
                                            key={tech.name}
                                            name={tech.name}
                                            color={tech.color}
                                            icon={tech.icon}
                                        />
                                    ))}
                                </div>

                                {/* External links — raised above overlay link (z-20) */}
                                <div className="relative z-20 mt-8 flex items-center gap-4">
                                    {mainProject.github && (
                                        <a
                                            href={mainProject.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                                        >
                                            <Github className="h-4 w-4" />
                                            Source
                                        </a>
                                    )}
                                    {mainProject.liveUrl && (
                                        <a
                                            href={mainProject.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                            Live Demo
                                        </a>
                                    )}

                                    {/* View arrow slides in on hover */}
                                    <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground/0 transition-all duration-300 group-hover:text-primary">
                                        View Details
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Secondary projects — 3-column grid */}
                <StaggerContainer
                    className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                    delay={0.3}
                >
                    {featuredProjects.slice(1).map((project, i) => (
                        <StaggerItem key={project.slugAsParams}>
                            <ProjectCard project={project} index={i + 1} />
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Mobile View All Link */}
                <ScrollReveal delay={0.4} className="mt-8 md:hidden">
                    <Link
                        href="/projects"
                        className="group flex items-center justify-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        View all projects
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </ScrollReveal>
            </div>
        </section>
    );
}
