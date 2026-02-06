"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MDXContent } from "@/components/mdx/mdx-content";
import { getTechIcons } from "@/lib/tech-icons";
import { use } from "react";
import { projects } from ".velite";

type Params = Promise<{ slug: string }>;

export default function ProjectPage({ params }: { params: Params }) {
    const { slug } = use(params);

    // Get project from Velite (single source of truth)
    const project = projects.find((p) => p.slugAsParams === slug);

    if (!project) {
        notFound();
    }

    // Get tech stack icons from mapping
    const techStack = getTechIcons(project.techStack);

    // Get next and previous projects for navigation
    const currentIndex = projects.findIndex((p) => p.slugAsParams === slug);
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    // Format date range
    const formatDateRange = () => {
        const start = project.startDate || "Unknown";
        const end = project.endDate || "Present";
        return `${start} — ${end}`;
    };

    return (
        <div className="min-h-screen py-12">
            <div className="mx-auto max-w-4xl px-6">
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
                    <div className="flex flex-wrap items-center gap-4">
                        {project.categories.map((category) => (
                            <Badge
                                key={category}
                                className="bg-primary/10 text-primary border-primary/50"
                            >
                                {category}
                            </Badge>
                        ))}
                        <span className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {formatDateRange()}
                        </span>
                        {project.status === "active" && (
                            <Badge className="bg-green-500/10 text-green-500 border-green-500/50">
                                Active Development
                            </Badge>
                        )}
                    </div>
                    <h1 className="mt-4 text-4xl font-bold tracking-tight">{project.title}</h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {project.description}
                    </p>

                    {/* Tech Stack Tags with Icons */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {techStack.map((tech, index) => {
                            const Icon = tech.icon;
                            return (
                                <motion.div
                                    key={tech.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.1 * index, type: "spring" }}
                                >
                                    <Badge
                                        variant="secondary"
                                        className="group flex items-center gap-1.5 bg-secondary/50 transition-all hover:scale-105 hover:bg-secondary cursor-default"
                                    >
                                        <motion.span
                                            style={{ color: tech.color }}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <Icon className="h-3.5 w-3.5" />
                                        </motion.span>
                                        {tech.name}
                                    </Badge>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Links with micro-interactions */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        {project.github && (
                            <motion.a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button className="group bg-primary hover:glow">
                                    <Github className="mr-2 h-4 w-4" />
                                    View Source
                                </Button>
                            </motion.a>
                        )}
                        {project.liveUrl && (
                            <motion.a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button variant="outline" className="group hover:border-accent hover:bg-accent/10">
                                    <ExternalLink className="mr-2 h-4 w-4" />
                                    Live Demo
                                </Button>
                            </motion.a>
                        )}
                    </div>
                </header>

                <Separator className="my-12" />

                {/* MDX Content */}
                <motion.article
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <MDXContent code={project.content} />
                </motion.article>

                {/* Metrics (if available) */}
                {project.metrics && (
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold">Key Metrics</h2>
                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                            {project.metrics.users && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="rounded-lg border border-border bg-card p-6 text-center"
                                >
                                    <div className="text-2xl font-bold text-primary">{project.metrics.users}</div>
                                    <div className="mt-2 text-sm text-muted-foreground">Target Users</div>
                                </motion.div>
                            )}
                            {project.metrics.performance && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="rounded-lg border border-border bg-card p-6 text-center"
                                >
                                    <div className="text-2xl font-bold text-primary">{project.metrics.performance}</div>
                                    <div className="mt-2 text-sm text-muted-foreground">Performance</div>
                                </motion.div>
                            )}
                            {project.metrics.coverage && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="rounded-lg border border-border bg-card p-6 text-center"
                                >
                                    <div className="text-2xl font-bold text-primary">{project.metrics.coverage}</div>
                                    <div className="mt-2 text-sm text-muted-foreground">Coverage</div>
                                </motion.div>
                            )}
                        </div>
                    </section>
                )}

                <Separator className="my-12" />

                {/* Navigation */}
                <div className="flex justify-between">
                    <div>
                        {prevProject ? (
                            <Link
                                href={`/projects/${prevProject.slugAsParams}`}
                                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                                <span className="text-sm">{prevProject.title}</span>
                            </Link>
                        ) : (
                            <Link
                                href="/projects"
                                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                                All Projects
                            </Link>
                        )}
                    </div>
                    <div>
                        {nextProject && (
                            <Link
                                href={`/projects/${nextProject.slugAsParams}`}
                                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                <span className="text-sm">{nextProject.title}</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
