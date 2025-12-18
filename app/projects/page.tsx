"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight, Filter, ArrowRight } from "lucide-react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiTailwindcss, SiFastapi, SiTensorflow, SiStripe, SiRadixui } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";

// Tech icon mapping
const techIcons: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
    "React": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "Python": { icon: SiPython, color: "#3776AB" },
    "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
    "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
    "FastAPI": { icon: SiFastapi, color: "#009688" },
    "TensorFlow": { icon: SiTensorflow, color: "#FF6F00" },
    "Stripe": { icon: SiStripe, color: "#635BFF" },
    "Radix UI": { icon: SiRadixui, color: "#8B5CF6" },
    "React Native": { icon: SiReact, color: "#61DAFB" },
    "Chrome APIs": { icon: SiReact, color: "#4285F4" },
    "Commander": { icon: SiNodedotjs, color: "#339933" },
};

const projects = [
    {
        slug: "design-system",
        title: "Design System",
        description:
            "A comprehensive React component library with 50+ accessible, customizable components. Built with TypeScript, Tailwind CSS, and Radix UI primitives.",
        tags: ["React", "TypeScript", "Tailwind", "Radix UI"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: true,
        category: "Open Source",
    },
    {
        slug: "ai-dashboard",
        title: "AI Analytics Dashboard",
        description:
            "Real-time analytics dashboard powered by machine learning. Features interactive charts, predictive insights, and custom reporting.",
        tags: ["Next.js", "Python", "FastAPI", "TensorFlow"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
        category: "Full Stack",
    },
    {
        slug: "ecommerce-platform",
        title: "E-commerce Platform",
        description:
            "Full-stack e-commerce solution with payment integration, inventory management, admin dashboard, and real-time notifications.",
        tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
        category: "Full Stack",
    },
    {
        slug: "cli-tool",
        title: "Dev CLI Tool",
        description:
            "A powerful CLI tool for automating common development tasks. Features scaffolding, code generation, and project management.",
        tags: ["Node.js", "TypeScript", "Commander"],
        github: "https://github.com",
        demo: null,
        featured: false,
        category: "Open Source",
    },
    {
        slug: "mobile-app",
        title: "Fitness Tracker App",
        description:
            "Cross-platform mobile app for tracking workouts, nutrition, and health metrics. Syncs with wearables and provides AI-powered insights.",
        tags: ["React Native", "TypeScript", "Node.js"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
        category: "Mobile",
    },
    {
        slug: "chrome-extension",
        title: "Productivity Extension",
        description:
            "Chrome extension for developers that enhances productivity with quick actions, snippets, and integrations with popular tools.",
        tags: ["TypeScript", "Chrome APIs", "React"],
        github: "https://github.com",
        demo: "https://chrome.google.com",
        featured: false,
        category: "Tools",
    },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function ProjectsPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProjects =
        selectedCategory === "All"
            ? projects
            : projects.filter((p) => p.category === selectedCategory);

    const featuredProject = projects.find((p) => p.featured);

    return (
        <div className="min-h-screen py-12">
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
                        <Link href={`/projects/${featuredProject.slug}`}>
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
                                            {featuredProject.title}
                                        </h2>
                                        <p className="mt-4 text-muted-foreground">
                                            {featuredProject.description}
                                        </p>
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {featuredProject.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="secondary"
                                                    className="bg-secondary/50"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                        <div className="mt-8 flex items-center gap-4">
                                            <Button variant="outline" size="sm" asChild>
                                                <a
                                                    href={featuredProject.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <Github className="mr-2 h-4 w-4" />
                                                    Source Code
                                                </a>
                                            </Button>
                                            {featuredProject.demo && (
                                                <Button variant="outline" size="sm" asChild>
                                                    <a
                                                        href={featuredProject.demo}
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
                    </ScrollReveal>
                )}

                {/* Projects Grid */}
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {filteredProjects
                        .filter((p) => !p.featured || selectedCategory !== "All")
                        .map((project) => (
                            <StaggerItem key={project.slug}>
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

interface ProjectCardProps {
    project: {
        slug: string;
        title: string;
        description: string;
        tags: string[];
        github: string;
        demo: string | null;
        category: string;
    };
}

function ProjectCard({ project }: ProjectCardProps) {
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
                        {project.category === "Open Source" && "🔧"}
                        {project.category === "Full Stack" && "🚀"}
                        {project.category === "Mobile" && "📱"}
                        {project.category === "Tools" && "⚡"}
                    </motion.div>
                </motion.div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Category Badge */}
                <Badge variant="secondary" className="mb-3 bg-secondary/50 text-xs">
                    {project.category}
                </Badge>

                {/* Title as Link */}
                <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-lg font-semibold transition-colors hover:text-primary cursor-pointer">
                        {project.title}
                    </h3>
                </Link>

                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                </p>

                {/* Tech Stack with Icons and stagger */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, index) => {
                        const techInfo = techIcons[tag];
                        if (techInfo) {
                            const Icon = techInfo.icon;
                            return (
                                <motion.div
                                    key={tag}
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
                                            style={{ color: techInfo.color }}
                                            whileHover={{ rotate: 360, scale: 1.2 }}
                                            transition={{ duration: 0.4 }}
                                        >
                                            <Icon className="h-3 w-3" />
                                        </motion.span>
                                        {tag}
                                    </Badge>
                                </motion.div>
                            );
                        }
                        return (
                            <Badge key={tag} variant="secondary" className="bg-secondary/50 text-xs">
                                {tag}
                            </Badge>
                        );
                    })}
                    {project.tags.length > 3 && (
                        <Badge variant="secondary" className="bg-secondary/50 text-xs">
                            +{project.tags.length - 3}
                        </Badge>
                    )}
                </div>

                {/* Actions with enhanced animations */}
                <div className="mt-6 flex items-center gap-2">
                    {/* GitHub Button */}
                    <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="group/btn flex items-center gap-1.5 rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-medium transition-all hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Github className="h-3.5 w-3.5" />
                        </motion.div>
                        Code
                    </motion.a>

                    {/* Live Demo Button */}
                    {project.demo && (
                        <motion.a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.08, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/btn flex items-center gap-1.5 rounded-lg border border-border bg-secondary/30 px-3 py-1.5 text-xs font-medium transition-all hover:border-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                            >
                                <ExternalLink className="h-3.5 w-3.5" />
                            </motion.div>
                            Demo
                        </motion.a>
                    )}

                    {/* View Details Link */}
                    <Link href={`/projects/${project.slug}`} className="ml-auto">
                        <motion.button
                            whileHover={{ scale: 1.08, x: 2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group/details flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
                        >
                            Details
                            <motion.div
                                whileHover={{ x: 2 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <ArrowRight className="h-3 w-3" />
                            </motion.div>
                        </motion.button>
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
