"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiMongodb, SiDocker, SiAmazon, SiGraphql, SiTailwindcss, SiGit } from "react-icons/si";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { GitHubCalendar } from "@/components/widgets/github-calendar";
import { SpotifyNowPlaying } from "@/components/widgets/spotify-playing";
import { siteConfig } from "@/config/site.config";

// Skills with react-icons
const skills = [
    { name: "React", Icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
    { name: "Python", Icon: SiPython, color: "#3776AB" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "AWS", Icon: SiAmazon, color: "#FF9900" },
    { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
    { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
];

// Stats from site config
const stats = [
    { value: siteConfig.stats.yearsOfExperience, suffix: "+", label: "Years Experience" },
    { value: siteConfig.stats.projectsCompleted, suffix: "+", label: "Projects Completed" },
    { value: siteConfig.stats.githubContributions, suffix: "+", label: "Open Source PRs" },
    { value: 10, suffix: "K+", label: "Lines of Code" },
];

// Animated counter component
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const controls = animate(count, value, { duration: 2, ease: "easeOut" });
        const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));
        return () => {
            controls.stop();
            unsubscribe();
        };
    }, [count, rounded, value]);

    return (
        <span>
            {displayValue}{suffix}
        </span>
    );
}

export function About() {
    return (
        <section className="relative py-32 overflow-hidden" id="about">
            {/* Animated background accent */}
            <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    {/* Left Column - Image/Visual */}
                    <ScrollReveal direction="left">
                        <div className="relative">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-card"
                            >
                                {/* Profile placeholder */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative">
                                        {/* Outer rotating ring */}
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                            className="h-64 w-64 rounded-full border border-dashed border-primary/30"
                                        />
                                        {/* Inner counter-rotating ring */}
                                        <motion.div
                                            animate={{ rotate: -360 }}
                                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                            className="absolute inset-4 rounded-full border border-dotted border-accent/30"
                                        />
                                        {/* Center emoji with bounce */}
                                        <motion.div
                                            className="absolute inset-8 flex items-center justify-center overflow-hidden rounded-full border border-border bg-background"
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                        >
                                            <Image
                                                src="/images/avatar.png"
                                                alt="Karanjot Singh"
                                                fill
                                                className="object-cover object-top"
                                                priority
                                            />
                                        </motion.div>
                                    </div>
                                </div>

                                {/* Floating badges with enhanced animations */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    transition={{ delay: 0.5, type: "spring" }}
                                    className="absolute bottom-6 left-6 rounded-lg border border-border bg-card/80 px-4 py-2 backdrop-blur-xl cursor-default"
                                >
                                    <p className="text-sm font-medium">
                                        <GradientText>Open Source Advocate</GradientText>
                                    </p>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    whileHover={{ scale: 1.05, y: 2 }}
                                    transition={{ delay: 0.7, type: "spring" }}
                                    className="absolute right-6 top-6 rounded-lg border border-border bg-card/80 px-4 py-2 backdrop-blur-xl cursor-default"
                                >
                                    <p className="text-sm font-medium">
                                        🇮🇳 Based in India
                                    </p>
                                </motion.div>

                                {/* New floating badge */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8, x: -20 }}
                                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ delay: 0.9, type: "spring" }}
                                    className="absolute bottom-6 right-6 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 backdrop-blur-xl cursor-default"
                                >
                                    <p className="text-xs font-medium text-primary">
                                        ✨ Available for hire
                                    </p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </ScrollReveal>

                    {/* Right Column - Content */}
                    <ScrollReveal direction="right" delay={0.2}>
                        <div>
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="text-sm font-medium uppercase tracking-widest text-primary"
                            >
                                About Me
                            </motion.span>
                            <h2 className="mt-2 text-headline">
                                Passionate about{" "}
                                <GradientText>crafting</GradientText> digital experiences
                            </h2>
                            <div className="mt-6 space-y-4 text-muted-foreground">
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    {siteConfig.author.bio.long}
                                </motion.p>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    When I'm not coding, you'll find me writing technical articles,
                                    mentoring aspiring developers, or exploring new technologies to
                                    stay ahead of the curve.
                                </motion.p>
                            </div>

                            {/* Stats with animated counters */}
                            <StaggerContainer
                                className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4"
                                staggerDelay={0.1}
                            >
                                {stats.map((stat, index) => (
                                    <StaggerItem key={stat.label}>
                                        <motion.div
                                            whileHover={{ scale: 1.05, y: -3 }}
                                            transition={{ type: "spring", stiffness: 400 }}
                                            className="group relative text-center rounded-xl border border-transparent p-3 transition-all hover:border-primary/30 hover:bg-primary/5"
                                        >
                                            <motion.p
                                                className="text-3xl font-bold text-foreground"
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                            </motion.p>
                                            <p className="mt-1 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                {stat.label}
                                            </p>
                                            {/* Subtle glow on hover */}
                                            <div className="absolute inset-0 -z-10 rounded-xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-30 bg-primary" />
                                        </motion.div>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Skills Grid */}
                <ScrollReveal className="mt-24">
                    <div className="text-center">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Tech Stack
                        </span>
                        <h3 className="mt-2 text-title">Technologies I Work With</h3>
                    </div>
                </ScrollReveal>

                <StaggerContainer
                    className="mt-12 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12"
                    staggerDelay={0.05}
                >
                    {skills.map((skill, index) => (
                        <StaggerItem key={skill.name}>
                            <motion.div
                                whileHover={{ scale: 1.1, y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="group relative flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50"
                            >
                                {/* Glow effect on hover */}
                                <motion.div
                                    className="pointer-events-none absolute inset-0 -z-10 rounded-xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-30"
                                    style={{ backgroundColor: skill.color }}
                                />

                                {/* Icon with rotation */}
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                    transition={{ duration: 0.5 }}
                                    style={{ color: skill.color }}
                                    className="text-2xl"
                                >
                                    <skill.Icon className="h-7 w-7" />
                                </motion.div>

                                {/* Name */}
                                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                    {skill.name}
                                </span>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* Widgets Section - GitHub & Spotify */}
                <ScrollReveal className="mt-24">
                    <div className="text-center mb-12">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Live Activity
                        </span>
                        <h3 className="mt-2 text-title">What I&apos;ve Been Up To</h3>
                    </div>
                </ScrollReveal>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* GitHub Calendar */}
                    <ScrollReveal delay={0.1} className="lg:col-span-2">
                        <motion.div
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm"
                        >
                            <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                <span className="text-2xl">🔥</span>
                                GitHub Contributions
                            </h4>
                            <GitHubCalendar
                                username="Karanjot786"
                                colorScheme="cyan"
                            />
                        </motion.div>
                    </ScrollReveal>

                    {/* Spotify Widget */}
                    <ScrollReveal delay={0.2}>
                        <div className="space-y-6">
                            <motion.div
                                whileHover={{ y: -5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                    <span className="text-2xl">🎧</span>
                                    Now Playing
                                </h4>
                                <SpotifyNowPlaying />
                            </motion.div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}

