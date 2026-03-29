"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { getTechIcons } from "@/lib/tech-icons";
import { TechPill } from "@/components/shared/tech-pill";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectNumber } from "@/components/projects/project-number";
import { ProjectFallbackVisual } from "@/components/projects/project-fallback-visual";
import { projects } from ".velite";

// Get unique categories from projects data
const categories = ["All", ...new Set(projects.flatMap((p) => p.categories))];

export default function ProjectsPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProjects = useMemo(() => {
        return selectedCategory === "All"
            ? projects
            : projects.filter((p) => p.categories.includes(selectedCategory));
    }, [selectedCategory]);

    const featuredProject = projects.find((p) => p.featured);

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <ScrollReveal>
                    <div className="max-w-3xl">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Projects
                        </span>
                        <h1 className="mt-2 text-headline">
                            Things I&apos;ve{" "}
                            <GradientText>built</GradientText>
                        </h1>
                        <p className="mt-4 text-body-lg text-muted-foreground">
                            Open-source tools, full-stack apps, and side projects.
                            Each one taught me something.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Category Filter */}
                <ScrollReveal delay={0.1} className="mt-12">
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                                    selectedCategory === category
                                        ? "bg-primary text-primary-foreground"
                                        : "border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                {/* Featured Project */}
                {featuredProject && selectedCategory === "All" && (
                    <ScrollReveal delay={0.2} className="mt-12">
                        <FeaturedProjectCard project={featuredProject} />
                    </ScrollReveal>
                )}

                {/* Projects Grid */}
                <div className="mt-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedCategory}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25 }}
                            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {filteredProjects
                                .filter((p) => {
                                    if (selectedCategory === "All" && featuredProject) {
                                        return p.slugAsParams !== featuredProject.slugAsParams;
                                    }
                                    return true;
                                })
                                .map((project, i) => (
                                    <ProjectCard key={project.slugAsParams} project={project} index={i} />
                                ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* No results */}
                {filteredProjects.length === 0 && (
                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground">
                            No projects found in this category.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

type Project = (typeof projects)[number];

function FeaturedProjectCard({ project }: { project: Project }) {
    const techStack = getTechIcons(project.techStack);

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/30">
            {/* Invisible overlay link covers the entire card */}
            <Link
                href={`/projects/${project.slugAsParams}`}
                className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label={`View details for ${project.title}`}
            />
            <div className="grid lg:grid-cols-2">
                {/* Cover visual */}
                <div className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-[400px]">
                    {project.coverImage ? (
                        <Image
                            src={project.coverImage}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                    ) : (
                        <ProjectFallbackVisual index={0} />
                    )}

                    {/* Large decorative number */}
                    <div className="absolute bottom-4 left-6 z-10">
                        <ProjectNumber number={1} className="!text-[6rem] !text-white/[0.08]" />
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
                        {project.status === "active" && (
                            <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs">
                                <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                Active
                            </Badge>
                        )}
                    </div>

                    <h2 className="mt-4 font-display text-3xl font-bold tracking-tight transition-colors duration-200 group-hover:text-primary">
                        {project.title}
                    </h2>

                    <p className="mt-4 leading-relaxed text-muted-foreground">
                        {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="relative z-20 mt-6 flex flex-wrap items-center gap-2">
                        {techStack.map((tech) => (
                            <TechPill
                                key={tech.name}
                                name={tech.name}
                                color={tech.color}
                                icon={tech.icon}
                            />
                        ))}
                    </div>

                    {/* External links — raised above overlay (z-20) */}
                    <div className="relative z-20 mt-8 flex items-center gap-4">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                <Github className="h-4 w-4" />
                                Source Code
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Live Demo
                            </a>
                        )}

                        <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground/0 transition-all duration-300 group-hover:text-primary">
                            View Details
                            <ArrowRight className="h-4 w-4" />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
