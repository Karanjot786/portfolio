"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github, ExternalLink, ArrowRight } from "lucide-react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiTailwindcss } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";

// Tech icon mapping
const techIcons: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
    "React": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "Python": { icon: SiPython, color: "#3776AB" },
    "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
    "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
    "AI/ML": { icon: SiPython, color: "#FF6F00" },
};

const featuredProjects = [
    {
        title: "Design System",
        description:
            "A comprehensive React component library with 50+ accessible components. Built with TypeScript, Tailwind CSS, and Radix UI primitives.",
        image: "/projects/design-system.jpg",
        tags: ["React", "TypeScript", "Tailwind"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: true,
    },
    {
        title: "AI Dashboard",
        description:
            "Real-time analytics dashboard powered by machine learning. Features interactive charts and predictive insights.",
        image: "/projects/ai-dashboard.jpg",
        tags: ["Next.js", "Python", "AI/ML"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
    },
    {
        title: "E-commerce Platform",
        description:
            "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
        image: "/projects/ecommerce.jpg",
        tags: ["Next.js", "Node.js", "PostgreSQL"],
        github: "https://github.com",
        demo: "https://example.com",
        featured: false,
    },
];

export function FeaturedWork() {
    return (
        <section className="relative py-20 lg:py-32">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="flex items-end justify-between">
                        <div>
                            <span className="text-sm font-medium uppercase tracking-widest text-primary">
                                Portfolio
                            </span>
                            <h2 className="mt-2 text-headline">
                                Featured{" "}
                                <span className="gradient-text">Work</span>
                            </h2>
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

                {/* Featured Project (Large) */}
                <ScrollReveal delay={0.2} className="mt-12">
                    <motion.div
                        whileHover={{ y: -5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/50"
                    >
                        {/* Glow effect on hover */}
                        <motion.div
                            className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                            style={{
                                background: "radial-gradient(circle at 50% 50%, #00ffff, transparent 70%)",
                            }}
                        />

                        <div className="grid lg:grid-cols-2">
                            {/* Image with zoom effect */}
                            <div className="relative aspect-video overflow-hidden bg-muted lg:aspect-auto lg:h-full">
                                <motion.div
                                    className="absolute inset-0"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative h-64 w-64">
                                            <motion.div
                                                className="absolute inset-0 rounded-full bg-primary/20 blur-3xl"
                                                animate={{
                                                    scale: [1, 1.2, 1],
                                                    opacity: [0.3, 0.5, 0.3],
                                                }}
                                                transition={{
                                                    duration: 3,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                }}
                                            />
                                            <div className="absolute inset-4 rounded-2xl border border-primary/30 bg-background/50 backdrop-blur-xl">
                                                <div className="flex h-full items-center justify-center text-6xl">
                                                    🎨
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-center p-8 lg:p-12">
                                <Badge className="mb-4 w-fit border-primary/50 bg-primary/10 text-primary">
                                    Featured Project
                                </Badge>

                                {/* Title as Link */}
                                <Link href="/projects/design-system">
                                    <h3 className="text-title transition-colors hover:text-primary cursor-pointer">
                                        {featuredProjects[0].title}
                                    </h3>
                                </Link>

                                <p className="mt-4 text-muted-foreground">
                                    {featuredProjects[0].description}
                                </p>

                                {/* Tech Stack with Icons and rotation */}
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {featuredProjects[0].tags.map((tag, index) => {
                                        const techInfo = techIcons[tag];
                                        if (techInfo) {
                                            const Icon = techInfo.icon;
                                            return (
                                                <motion.div
                                                    key={tag}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.1 * index, type: "spring" }}
                                                >
                                                    <Badge
                                                        variant="secondary"
                                                        className="group/badge flex items-center gap-1.5 bg-secondary/50 transition-all hover:scale-105 hover:bg-secondary cursor-default"
                                                    >
                                                        <motion.span
                                                            style={{ color: techInfo.color }}
                                                            whileHover={{ rotate: 360 }}
                                                            transition={{ duration: 0.5 }}
                                                        >
                                                            <Icon className="h-3.5 w-3.5" />
                                                        </motion.span>
                                                        {tag}
                                                    </Badge>
                                                </motion.div>
                                            );
                                        }
                                        return (
                                            <Badge key={tag} variant="secondary" className="bg-secondary/50">
                                                {tag}
                                            </Badge>
                                        );
                                    })}
                                </div>

                                {/* Links and View Details with stagger animation */}
                                <motion.div
                                    className="mt-8 flex flex-wrap items-center gap-4"
                                    initial="hidden"
                                    animate="visible"
                                    variants={{
                                        visible: {
                                            transition: {
                                                staggerChildren: 0.1,
                                                delayChildren: 0.3,
                                            },
                                        },
                                    }}
                                >
                                    {/* GitHub Link */}
                                    <motion.a
                                        href={featuredProjects[0].github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0 },
                                        }}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group/btn inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <motion.div
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <Github className="h-4 w-4" />
                                        </motion.div>
                                        <span>Source</span>
                                        <ExternalLink className="h-3 w-3 opacity-50 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                    </motion.a>

                                    {/* Live Demo Link */}
                                    <motion.a
                                        href={featuredProjects[0].demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0 },
                                        }}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group/btn inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <motion.div
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                        </motion.div>
                                        <span>Live Demo</span>
                                    </motion.a>

                                    {/* View Details Button */}
                                    <motion.div
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: { opacity: 1, y: 0 },
                                        }}
                                        className="ml-auto"
                                    >
                                        <Link href="/projects/design-system">
                                            <Button className="group/btn bg-primary text-primary-foreground hover:glow">
                                                View Details
                                                <motion.div
                                                    className="ml-2 inline-block"
                                                    whileHover={{ x: 3 }}
                                                    transition={{ type: "spring", stiffness: 400 }}
                                                >
                                                    <ArrowRight className="h-4 w-4" />
                                                </motion.div>
                                            </Button>
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </ScrollReveal>

                {/* Other Projects Grid */}
                <StaggerContainer
                    className="mt-8 grid gap-6 md:grid-cols-2"
                    staggerDelay={0.15}
                    delay={0.3}
                >
                    {featuredProjects.slice(1).map((project, index) => (
                        <StaggerItem key={project.title}>
                            <ProjectCard project={project} />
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

interface ProjectCardProps {
    project: {
        title: string;
        description: string;
        image: string;
        tags: string[];
        github: string;
        demo: string;
    };
}

function ProjectCard({ project }: ProjectCardProps) {
    const slug = project.title.toLowerCase().replace(/ /g, "-");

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
                        {project.title.includes("AI") ? "🤖" : "🛒"}
                    </motion.div>
                </motion.div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Title as Link */}
                <Link href={`/projects/${slug}`}>
                    <h3 className="text-lg font-semibold transition-colors hover:text-primary cursor-pointer">
                        {project.title}
                    </h3>
                </Link>

                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {project.description}
                </p>

                {/* Tech Stack with Icons and stagger */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => {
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

                    {/* View Details Link */}
                    <Link href={`/projects/${slug}`} className="ml-auto">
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
