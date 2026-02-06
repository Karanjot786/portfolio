"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { getTechIcons } from "@/lib/tech-icons";
import { projects } from ".velite";

// Define project type from Velite
type Project = (typeof projects)[number];

// Get unique categories from projects data
const categories = ["All", ...new Set(projects.flatMap((p) => p.categories))];

export default function ProjectsPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProjects = useMemo(() => {
        return selectedCategory === "All"
            ? projects
            : projects.filter((p) => p.categories.includes(selectedCategory));
    }, [selectedCategory]);

    const featuredProjects = projects.filter((p) => p.featured);
    const featuredProject = featuredProjects[0];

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
                            Things I've{" "}
                            <GradientText>built</GradientText>
                        </h1>
                        <p className="mt-4 text-body-lg text-muted-foreground">
                            A collection of projects ranging from open-source tools to
                            full-stack applications. Each one taught me something new.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Category Filter */}
                <ScrollReveal delay={0.1} className="mt-12">
                    <div className="flex flex-wrap gap-3">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category)}
                                className={
                                    selectedCategory === category
                                        ? "bg-primary text-primary-foreground"
                                        : "border-border hover:border-primary hover:text-primary"
                                }
                            >
                                {category}
                            </Button>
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
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {filteredProjects
                        .filter((p) => {
                            // Only exclude the first featured project when showing "All" (it's displayed separately)
                            if (selectedCategory === "All" && featuredProject) {
                                return p.slugAsParams !== featuredProject.slugAsParams;
                            }
                            return true;
                        })
                        .map((project) => (
                            <StaggerItem key={project.slugAsParams}>
                                <ProjectCard project={project} />
                            </StaggerItem>
                        ))}
                </StaggerContainer>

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

function FeaturedProjectCard({ project }: { project: Project }) {
    const techStack = getTechIcons(project.techStack);

    return (
        <Link href={`/projects/${project.slugAsParams}`}>
            <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
                <div className="grid lg:grid-cols-2">
                    {/* Image */}
                    <div className="relative aspect-video overflow-hidden bg-muted lg:aspect-auto lg:h-full lg:min-h-[400px]">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative h-48 w-48">
                                <div className="absolute inset-0 animate-pulse rounded-full bg-primary/20 blur-3xl" />
                                <div className="absolute inset-4 flex items-center justify-center rounded-2xl border border-primary/30 bg-background/50 backdrop-blur-xl">
                                    <span className="text-6xl">🎨</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center p-8 lg:p-12">
                        <Badge className="mb-4 w-fit border-primary/50 bg-primary/10 text-primary">
                            Featured Project
                        </Badge>
                        <h2 className="text-title group-hover:text-primary transition-colors">
                            {project.title}
                        </h2>
                        <p className="mt-4 text-muted-foreground">
                            {project.description}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {techStack.map((tech) => {
                                const Icon = tech.icon;
                                return (
                                    <Badge
                                        key={tech.name}
                                        variant="secondary"
                                        className="flex items-center gap-1.5 bg-secondary/50"
                                    >
                                        <span style={{ color: tech.color }}>
                                            <Icon className="h-3 w-3" />
                                        </span>
                                        {tech.name}
                                    </Badge>
                                );
                            })}
                        </div>
                        <div className="mt-8 flex items-center gap-4">
                            {project.github && (
                                <Button variant="outline" size="sm" asChild>
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Github className="mr-2 h-4 w-4" />
                                        Source Code
                                    </a>
                                </Button>
                            )}
                            {project.liveUrl && (
                                <Button variant="outline" size="sm" asChild>
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Live Demo
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}

function ProjectCard({ project }: { project: Project }) {
    const techStack = getTechIcons(project.techStack);

    // Get emoji based on category
    const getCategoryEmoji = (categories: string[]) => {
        if (categories.includes("E-Commerce")) return "🛒";
        if (categories.includes("AI/ML")) return "🤖";
        if (categories.includes("Productivity")) return "✅";
        if (categories.includes("Tools")) return "🔧";
        if (categories.includes("Web")) return "🌐";
        return "🚀";
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative h-full overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50"
        >
            {/* Subtle glow on hover */}
            <motion.div
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20"
                style={{
                    background: "radial-gradient(circle at 50% 0%, #00ffff, transparent 60%)",
                }}
            />

            {/* Image with zoom effect */}
            <div className="relative aspect-video overflow-hidden bg-muted">
                <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-primary/20" />
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center text-4xl"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                    >
                        {getCategoryEmoji(project.categories)}
                    </motion.div>
                </motion.div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Category Badge */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {project.categories.slice(0, 2).map((category) => (
                        <Badge key={category} variant="secondary" className="bg-secondary/50 text-xs">
                            {category}
                        </Badge>
                    ))}
                    {project.status === "active" && (
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/50 text-xs">
                            Active
                        </Badge>
                    )}
                </div>

                {/* Title as Link */}
                <Link href={`/projects/${project.slugAsParams}`}>
                    <h3 className="text-lg font-semibold transition-colors hover:text-primary cursor-pointer">
                        {project.title}
                    </h3>
                </Link>

                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                </p>

                {/* Tech Stack with Icons */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {techStack.slice(0, 3).map((tech, index) => {
                        const Icon = tech.icon;
                        return (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    delay: 0.05 * index,
                                    type: "spring",
                                    stiffness: 200,
                                }}
                            >
                                <Badge
                                    variant="secondary"
                                    className="group/badge flex items-center gap-1.5 bg-secondary/50 text-xs transition-all hover:scale-105 hover:bg-secondary cursor-default"
                                >
                                    <motion.span
                                        style={{ color: tech.color }}
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <Icon className="h-3 w-3" />
                                    </motion.span>
                                    {tech.name}
                                </Badge>
                            </motion.div>
                        );
                    })}
                    {techStack.length > 3 && (
                        <Badge variant="secondary" className="bg-secondary/50 text-xs">
                            +{techStack.length - 3}
                        </Badge>
                    )}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-2">
                    {/* GitHub Button */}
                    {project.github && (
                        <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.08, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/btn flex items-center gap-1.5 rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-medium transition-all hover:border-primary hover:bg-primary/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Github className="h-3.5 w-3.5" />
                            Code
                        </motion.a>
                    )}

                    {/* Live Demo Button */}
                    {project.liveUrl && (
                        <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.08, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/btn flex items-center gap-1.5 rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-medium transition-all hover:border-accent hover:bg-accent/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Demo
                        </motion.a>
                    )}

                    {/* View Details Link */}
                    <Link href={`/projects/${project.slugAsParams}`} className="ml-auto">
                        <motion.button
                            whileHover={{ scale: 1.08, x: 2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/details flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
                        >
                            Details
                            <ArrowRight className="h-3 w-3" />
                        </motion.button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
