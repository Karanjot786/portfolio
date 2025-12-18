"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Calendar, Tag } from "lucide-react";
import { motion } from "framer-motion";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiTailwindcss, SiFastapi, SiTensorflow, SiStripe, SiRadixui, SiStorybook, SiRedis } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { use } from "react";

// Tech icon mapping
const techIcons: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
    "React": { icon: SiReact, color: "#61DAFB" },
    "React 18": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
    "Next.js 15": { icon: SiNextdotjs, color: "#ffffff" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "Python": { icon: SiPython, color: "#3776AB" },
    "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
    "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
    "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
    "FastAPI": { icon: SiFastapi, color: "#009688" },
    "TensorFlow": { icon: SiTensorflow, color: "#FF6F00" },
    "Stripe": { icon: SiStripe, color: "#635BFF" },
    "Radix UI": { icon: SiRadixui, color: "#8B5CF6" },
    "Storybook": { icon: SiStorybook, color: "#FF4785" },
    "Redis": { icon: SiRedis, color: "#DC382D" },
};

// Sample project data
const projects: Record<string, {
    title: string;
    description: string;
    fullDescription: string;
    tags: string[];
    github: string;
    demo: string | null;
    category: string;
    date: string;
    features: string[];
    techStack: { name: string; description: string }[];
}> = {
    "design-system": {
        title: "Design System",
        description: "A comprehensive React component library with 50+ accessible components.",
        fullDescription: "A production-ready design system built with React, TypeScript, and Tailwind CSS. It provides a comprehensive set of accessible, customizable components that follow modern design principles and best practices.",
        tags: ["React", "TypeScript", "Tailwind", "Radix UI"],
        github: "https://github.com",
        demo: "https://example.com",
        category: "Open Source",
        date: "2024",
        features: [
            "50+ accessible components built on Radix UI primitives",
            "Full TypeScript support with comprehensive types",
            "Dark mode support out of the box",
            "Customizable theme with CSS variables",
            "Comprehensive documentation with live examples",
            "Tree-shakeable for optimal bundle size",
        ],
        techStack: [
            { name: "React 18", description: "UI library with concurrent features" },
            { name: "TypeScript", description: "Type safety and better DX" },
            { name: "Tailwind CSS", description: "Utility-first styling" },
            { name: "Radix UI", description: "Accessible component primitives" },
            { name: "Storybook", description: "Component documentation" },
        ],
    },
    "ai-dashboard": {
        title: "AI Analytics Dashboard",
        description: "Real-time analytics dashboard powered by machine learning.",
        fullDescription: "An enterprise-grade analytics platform that leverages machine learning to provide predictive insights, anomaly detection, and intelligent reporting. Built for scale with real-time data processing.",
        tags: ["Next.js", "Python", "FastAPI", "TensorFlow"],
        github: "https://github.com",
        demo: "https://example.com",
        category: "Full Stack",
        date: "2024",
        features: [
            "Real-time data visualization with interactive charts",
            "ML-powered anomaly detection",
            "Custom report builder with drag-and-drop",
            "Role-based access control",
            "Export to PDF, Excel, and CSV",
            "Slack and email notifications",
        ],
        techStack: [
            { name: "Next.js 15", description: "React framework for production" },
            { name: "Python", description: "ML model development" },
            { name: "FastAPI", description: "High-performance API layer" },
            { name: "TensorFlow", description: "Machine learning models" },
            { name: "PostgreSQL", description: "Data persistence" },
        ],
    },
    "ecommerce-platform": {
        title: "E-commerce Platform",
        description: "Full-stack e-commerce solution with payment integration.",
        fullDescription: "A complete e-commerce solution featuring product management, shopping cart, secure payments, order tracking, and an admin dashboard. Designed for scalability and performance.",
        tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
        github: "https://github.com",
        demo: "https://example.com",
        category: "Full Stack",
        date: "2023",
        features: [
            "Product catalog with advanced filtering",
            "Shopping cart with real-time updates",
            "Secure checkout with Stripe integration",
            "Order tracking and notifications",
            "Admin dashboard for inventory management",
            "Customer reviews and ratings",
        ],
        techStack: [
            { name: "Next.js", description: "Full-stack React framework" },
            { name: "Node.js", description: "Backend runtime" },
            { name: "PostgreSQL", description: "Relational database" },
            { name: "Stripe", description: "Payment processing" },
            { name: "Redis", description: "Caching and sessions" },
        ],
    },
};

type Params = Promise<{ slug: string }>;

export default function ProjectPage({ params }: { params: Params }) {
    const { slug } = use(params);
    const project = projects[slug];

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen py-12">
            <div className="mx-auto max-w-5xl px-6">
                {/* Back link */}
                <Link
                    href="/projects"
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Projects
                </Link>

                {/* Header */}
                <header className="mt-8">
                    <div className="flex items-center gap-4">
                        <Badge className="bg-primary/10 text-primary border-primary/50">
                            {project.category}
                        </Badge>
                        <span className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {project.date}
                        </span>
                    </div>
                    <h1 className="mt-4 text-headline">{project.title}</h1>
                    <p className="mt-4 text-body-lg text-muted-foreground">
                        {project.fullDescription}
                    </p>

                    {/* Tags with Icons */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {project.tags.map((tag, index) => {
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
                                            className="group flex items-center gap-1.5 bg-secondary/50 transition-all hover:scale-105 hover:bg-secondary cursor-default"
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

                    {/* Links with micro-interactions */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button className="group bg-primary hover:glow">
                                <motion.div
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                    className="mr-2 inline-block"
                                >
                                    <Github className="h-4 w-4" />
                                </motion.div>
                                View Source
                            </Button>
                        </motion.a>
                        {project.demo && (
                            <motion.a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="outline" className="group hover:border-accent hover:bg-accent/10">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                        className="mr-2 inline-block"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                    </motion.div>
                                    Live Demo
                                </Button>
                            </motion.a>
                        )}
                    </div>
                </header>

                <Separator className="my-12" />

                {/* Project image placeholder */}
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <span className="text-8xl">
                                {project.category === "Open Source" && "🎨"}
                                {project.category === "Full Stack" && "🚀"}
                            </span>
                            <p className="mt-4 text-muted-foreground">Project Screenshot</p>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <section className="mt-16">
                    <h2 className="text-title">Key Features</h2>
                    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {project.features.map((feature, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                            >
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm text-primary">
                                    ✓
                                </div>
                                <span className="text-muted-foreground">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Tech Stack with micro-interactions */}
                <section className="mt-16">
                    <h2 className="text-title">Tech Stack</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {project.techStack.map((tech, index) => {
                            const techInfo = techIcons[tech.name];
                            return (
                                <motion.div
                                    key={tech.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index, type: "spring" }}
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    className="group relative rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50"
                                >
                                    {techInfo && (
                                        <motion.div
                                            className="pointer-events-none absolute inset-0 -z-10 rounded-lg opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-20"
                                            style={{ backgroundColor: techInfo.color }}
                                        />
                                    )}
                                    <div className="flex items-center gap-2">
                                        {techInfo && (
                                            <motion.span
                                                style={{ color: techInfo.color }}
                                                whileHover={{ rotate: 360, scale: 1.2 }}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <techInfo.icon className="h-5 w-5" />
                                            </motion.span>
                                        )}
                                        <h3 className="font-semibold text-foreground">{tech.name}</h3>
                                    </div>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {tech.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                <Separator className="my-12" />

                {/* Navigation */}
                <div className="flex justify-between">
                    <Link
                        href="/projects"
                        className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        All Projects
                    </Link>
                </div>
            </div>
        </div>
    );
}
