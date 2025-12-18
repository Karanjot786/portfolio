"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ExternalLink, ChevronRight } from "lucide-react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiTailwindcss, SiAmazon, SiDocker, SiGraphql, SiMongodb, SiRedis, SiGit } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import Link from "next/link";

// Tech icon mapping
const techIcons: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
    "React": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },
    "Python": { icon: SiPython, color: "#3776AB" },
    "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
    "Tailwind": { icon: SiTailwindcss, color: "#06B6D4" },
    "AWS": { icon: SiAmazon, color: "#FF9900" },
    "Docker": { icon: SiDocker, color: "#2496ED" },
    "GraphQL": { icon: SiGraphql, color: "#E10098" },
    "MongoDB": { icon: SiMongodb, color: "#47A248" },
    "Redis": { icon: SiRedis, color: "#DC382D" },
    "Git": { icon: SiGit, color: "#F05032" },
};

// Work experience data
const experiences = [
    {
        id: 1,
        role: "Senior Full Stack Developer",
        company: "TechCorp Inc.",
        companyUrl: "https://example.com",
        location: "San Francisco, CA",
        type: "Full-time",
        period: "2022 - Present",
        description: "Leading development of enterprise-scale web applications. Architecting microservices and mentoring junior developers. Driving technical decisions and implementing best practices.",
        highlights: [
            "Led migration of monolithic app to microservices, improving scalability by 300%",
            "Reduced page load times by 60% through performance optimization",
            "Mentored team of 5 junior developers",
            "Implemented CI/CD pipeline reducing deployment time by 80%",
        ],
        technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Docker"],
        current: true,
    },
    {
        id: 2,
        role: "Full Stack Developer",
        company: "StartupXYZ",
        companyUrl: "https://example.com",
        location: "Remote",
        type: "Full-time",
        period: "2020 - 2022",
        description: "Developed and maintained multiple client-facing applications. Collaborated with design team to implement pixel-perfect UIs with smooth animations.",
        highlights: [
            "Built real-time collaboration features serving 10k+ daily users",
            "Developed mobile-first responsive designs",
            "Integrated third-party APIs and payment systems",
            "Reduced bug reports by 40% through comprehensive testing",
        ],
        technologies: ["React", "TypeScript", "Node.js", "MongoDB", "GraphQL", "Tailwind"],
        current: false,
    },
    {
        id: 3,
        role: "Frontend Developer",
        company: "Digital Agency Co.",
        companyUrl: "https://example.com",
        location: "New York, NY",
        type: "Full-time",
        period: "2018 - 2020",
        description: "Created interactive web experiences for various clients across industries. Focused on accessibility and performance optimization.",
        highlights: [
            "Delivered 20+ client projects on time and within budget",
            "Achieved 95+ Lighthouse scores across all projects",
            "Introduced component library reducing development time by 30%",
        ],
        technologies: ["React", "TypeScript", "Tailwind", "Git"],
        current: false,
    },
];

export function Experience() {
    return (
        <section className="relative py-32" id="experience">
            <div className="mx-auto max-w-7xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="text-center">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Career Journey
                        </span>
                        <h2 className="mt-2 text-headline">
                            Work <GradientText>Experience</GradientText>
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-muted-foreground">
                            A timeline of my professional journey, highlighting key roles and achievements
                            that have shaped my expertise in full-stack development.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Timeline */}
                <div className="relative mt-16">
                    {/* Timeline line */}
                    <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-transparent md:block" />

                    {/* Experience Cards */}
                    <StaggerContainer className="space-y-8" staggerDelay={0.2}>
                        {experiences.map((experience, index) => (
                            <StaggerItem key={experience.id}>
                                <ExperienceCard experience={experience} index={index} />
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </div>
        </section>
    );
}

interface ExperienceCardProps {
    experience: typeof experiences[0];
    index: number;
}

function ExperienceCard({ experience, index }: ExperienceCardProps) {
    return (
        <motion.div
            whileHover={{ x: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative"
        >
            {/* Timeline dot */}
            <div className="absolute left-8 top-8 hidden md:block">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                    className="relative"
                >
                    {/* Pulse animation for current role */}
                    {experience.current && (
                        <motion.div
                            className="absolute -inset-2 rounded-full bg-primary/30"
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.5, 0, 0.5],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                    )}
                    <div className={`h-4 w-4 rounded-full border-2 ${experience.current ? 'border-primary bg-primary' : 'border-border bg-background'}`} />
                </motion.div>
            </div>

            {/* Card */}
            <div className="ml-0 md:ml-20">
                <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 md:p-8"
                >
                    {/* Glow effect on hover */}
                    <motion.div
                        className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20"
                        style={{
                            background: "radial-gradient(circle at 0% 50%, #00ffff, transparent 50%)",
                        }}
                    />

                    {/* Header */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex-1">
                            {/* Role */}
                            <div className="flex items-center gap-3">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"
                                >
                                    <Briefcase className="h-5 w-5" />
                                </motion.div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                                        {experience.role}
                                    </h3>
                                    <motion.a
                                        href={experience.companyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ x: 3 }}
                                        className="group/link inline-flex items-center gap-1 text-primary transition-colors hover:text-primary/80"
                                    >
                                        {experience.company}
                                        <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover/link:opacity-100" />
                                    </motion.a>
                                </div>
                            </div>
                        </div>

                        {/* Meta info */}
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{experience.period}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                <span>{experience.location}</span>
                            </div>
                            {experience.current && (
                                <Badge className="border-green-500/50 bg-green-500/10 text-green-500">
                                    Current
                                </Badge>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-muted-foreground">
                        {experience.description}
                    </p>

                    {/* Highlights */}
                    <ul className="mt-4 space-y-2">
                        {experience.highlights.map((highlight, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i }}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 90 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <ChevronRight className="mt-0.5 h-4 w-4 text-primary" />
                                </motion.div>
                                <span>{highlight}</span>
                            </motion.li>
                        ))}
                    </ul>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {experience.technologies.map((tech, i) => {
                            const techInfo = techIcons[tech];
                            if (techInfo) {
                                const Icon = techInfo.icon;
                                return (
                                    <motion.div
                                        key={tech}
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: 0.05 * i,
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
                                            {tech}
                                        </Badge>
                                    </motion.div>
                                );
                            }
                            return (
                                <Badge key={tech} variant="secondary" className="bg-secondary/50 text-xs">
                                    {tech}
                                </Badge>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Experience;
