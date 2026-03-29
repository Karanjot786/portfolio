"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Github, ExternalLink, Calendar, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { TechPill } from "@/components/shared/tech-pill";
import { getTechIcons } from "@/lib/tech-icons";
import { ProjectNumber } from "@/components/projects/project-number";
import { ProjectFallbackVisual } from "@/components/projects/project-fallback-visual";
import { use } from "react";
import { projects } from ".velite";

type Params = Promise<{ slug: string }>;

export default function ProjectPage({ params }: { params: Params }) {
    const { slug } = use(params);

    const project = projects.find((p) => p.slugAsParams === slug);

    if (!project) {
        notFound();
    }

    const techStack = getTechIcons(project.techStack);
    const projectIndex = projects.findIndex((p) => p.slugAsParams === slug);
    const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
    const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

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

                {/* Hero section */}
                <header className="relative mt-8">
                    {/* Decorative project number */}
                    <div className="absolute -left-4 -top-6 z-0 hidden lg:block">
                        <ProjectNumber number={projectIndex + 1} className="!text-[10rem]" />
                    </div>

                    {/* Cover image */}
                    {project.coverImage && (
                        <div className="relative mb-10 aspect-[21/9] overflow-hidden rounded-2xl">
                            <Image
                                src={project.coverImage}
                                alt={project.title}
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        </div>
                    )}

                    {!project.coverImage && (
                        <div className="relative mb-10 aspect-[21/9] overflow-hidden rounded-2xl">
                            <ProjectFallbackVisual index={projectIndex} />
                        </div>
                    )}

                    {/* Meta row */}
                    <div className="relative z-10 flex flex-wrap items-center gap-3">
                        {project.categories.map((category) => (
                            <Badge
                                key={category}
                                variant="outline"
                                className="border-primary/40 text-primary text-xs"
                            >
                                {category}
                            </Badge>
                        ))}
                        <span className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {formatDateRange()}
                        </span>
                        {project.status === "active" && (
                            <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs">
                                <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                Active Development
                            </Badge>
                        )}
                    </div>

                    {/* Title */}
                    <h1 className="relative z-10 mt-4 font-display text-4xl font-bold tracking-tight lg:text-5xl">
                        {project.title}
                    </h1>

                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                        {techStack.map((tech) => (
                            <TechPill
                                key={tech.name}
                                name={tech.name}
                                color={tech.color}
                                icon={tech.icon}
                            />
                        ))}
                    </div>

                    {/* Action buttons */}
                    <div className="mt-8 flex flex-wrap gap-4">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                                <Github className="h-4 w-4" />
                                View Source
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Live Demo
                            </a>
                        )}
                    </div>
                </header>

                <Separator className="my-12" />

                {/* MDX Content */}
                <article>
                    <MDXContent code={project.content} />
                </article>

                {/* Metrics */}
                {project.metrics && (
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold">Key Metrics</h2>
                        <StaggerContainer className="mt-6 grid gap-4 sm:grid-cols-3" staggerDelay={0.1}>
                            {project.metrics.users && (
                                <StaggerItem>
                                    <div className="rounded-lg border border-border bg-card p-6 text-center">
                                        <div className="text-2xl font-bold text-primary">{project.metrics.users}</div>
                                        <div className="mt-2 text-sm text-muted-foreground">Target Users</div>
                                    </div>
                                </StaggerItem>
                            )}
                            {project.metrics.performance && (
                                <StaggerItem>
                                    <div className="rounded-lg border border-border bg-card p-6 text-center">
                                        <div className="text-2xl font-bold text-primary">{project.metrics.performance}</div>
                                        <div className="mt-2 text-sm text-muted-foreground">Performance</div>
                                    </div>
                                </StaggerItem>
                            )}
                            {project.metrics.coverage && (
                                <StaggerItem>
                                    <div className="rounded-lg border border-border bg-card p-6 text-center">
                                        <div className="text-2xl font-bold text-primary">{project.metrics.coverage}</div>
                                        <div className="mt-2 text-sm text-muted-foreground">Coverage</div>
                                    </div>
                                </StaggerItem>
                            )}
                        </StaggerContainer>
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
