"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowDown, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { LetterReveal } from "@/components/shared/text-reveal";
import { GradientBlobs, GradientText } from "@/components/shared/gradient-blur";
import { siteConfig } from "@/config/site.config";
import { getFeaturedSkills } from "@/config/data/skills";
import { useEffect } from "react";
import { InlineHighlight } from "@/components/shared/inline-highlight";

// Animated Role Badge with micro-interactions
interface RoleBadgeProps {
    icon: string;
    text: string;
    delay: number;
    colors: { from: string; to: string };
}

function RoleBadge({ icon, text, delay, colors }: RoleBadgeProps) {
    const gradientStyle = {
        backgroundImage: `linear-gradient(to right, ${colors.from}, ${colors.to})`,
    };

    return (
        <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="inline-block"
        >
            <motion.span
                className="group relative inline-flex items-center gap-1.5 font-semibold text-foreground cursor-default"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
                {/* Floating icon on hover */}
                <motion.span
                    className="inline-block text-lg"
                    whileHover={{
                        rotate: [0, -15, 15, -15, 0],
                        scale: 1.3,
                    }}
                    transition={{ duration: 0.5 }}
                >
                    {icon}
                </motion.span>

                {/* Text with underline animation */}
                <span className="relative">
                    <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
                        {text}
                    </span>

                    {/* Animated gradient underline */}
                    <motion.span
                        className="absolute -bottom-0.5 left-0 h-[2px] rounded-full"
                        style={gradientStyle}
                        initial={{ width: 0 }}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                </span>

                {/* Subtle glow effect on hover */}
                <motion.span
                    className="pointer-events-none absolute inset-0 -z-10 rounded-lg blur-xl"
                    style={gradientStyle}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.2 }}
                    transition={{ duration: 0.3 }}
                />
            </motion.span>
        </motion.span>
    );
}

// Get featured skills from config
const techStack = getFeaturedSkills().map(skill => ({
    name: skill.name,
    color: skill.color,
    Icon: skill.icon,
}));

// TechBadge with real icons and micro-interactions
interface TechBadgeProps {
    tech: (typeof techStack)[0];
    index: number;
}

function TechBadge({ tech, index }: TechBadgeProps) {
    const Icon = tech.Icon;

    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                delay: 1.2 + index * 0.1,
                type: "spring",
                stiffness: 200,
                damping: 15,
            }}
            whileHover={{
                scale: 1.08,
                y: -4,
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative cursor-default"
        >
            <span
                className="relative flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all duration-300"
                style={{
                    borderColor: 'var(--border)',
                }}
            >
                {/* Icon with spin animation on hover */}
                <motion.span
                    className="transition-colors duration-300"
                    style={{ color: tech.color }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                    <Icon className="h-5 w-5" />
                </motion.span>

                {/* Tech name */}
                <span className="transition-colors duration-300 group-hover:text-foreground">
                    {tech.name}
                </span>
            </span>

            {/* Glow effect on hover */}
            <motion.span
                className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40"
                style={{ backgroundColor: tech.color }}
            />

            {/* Border glow on hover */}
            <motion.span
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    boxShadow: `0 0 0 1px ${tech.color}40, 0 0 15px ${tech.color}30`,
                }}
            />
        </motion.span>
    );
}

export function Hero() {
    // Mouse parallax for gradient orbs
    const rawMouseX = useMotionValue(0);
    const rawMouseY = useMotionValue(0);
    const springX = useSpring(rawMouseX, { stiffness: 40, damping: 25 });
    const springY = useSpring(rawMouseY, { stiffness: 40, damping: 25 });
    const blobX = useTransform(springX, [0, 1], [-30, 30]);
    const blobY = useTransform(springY, [0, 1], [-20, 20]);

    // Cursor proximity glow for description text
    const glowX = useTransform(springX, [0, 1], [-80, 80]);
    const glowY = useTransform(springY, [0, 1], [-60, 60]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const onMove = (e: MouseEvent) => {
            rawMouseX.set(e.clientX / window.innerWidth);
            rawMouseY.set(e.clientY / window.innerHeight);
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, [rawMouseX, rawMouseY]);

    return (
        <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
            {/* Gradient Background Effects */}
            {/* <motion.div style={{ x: blobX, y: blobY }} className="pointer-events-none absolute inset-0 opacity-50">
                <GradientBlobs />
            </motion.div> */}
            <div className="noise absolute inset-0" />

            {/* Content */}
            <div className="relative mx-auto max-w-7xl px-6 py-20">
                <div className="max-w-4xl">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            boxShadow: [
                                "0 0 0px rgba(34,197,94,0)",
                                "0 0 16px rgba(34,197,94,0.35)",
                                "0 0 0px rgba(34,197,94,0)",
                            ],
                        }}
                        transition={{
                            opacity: { duration: 0.5 },
                            y: { duration: 0.5 },
                            boxShadow: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                        }}
                        className="mb-8 inline-block rounded-full"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                            </span>
                            Available for new projects
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <h1 className="text-display leading-none">
                        <LetterReveal text="Hi, I'm" delay={0.2} />
                        <br />
                        <span className="gradient-text">
                            <LetterReveal text="Karanjot" delay={0.4} />
                        </span>
                    </h1>

                    {/* Role with cursor proximity glow */}
                    <div className="relative">
                        <div className="pointer-events-none absolute -inset-6 -z-10 overflow-hidden rounded-2xl">
                            <motion.div
                                className="absolute left-1/2 top-1/2 h-[400px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.03] blur-[80px]"
                                style={{ x: glowX, y: glowY }}
                            />
                        </div>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="mt-6 text-body-lg max-w-2xl text-muted-foreground highlight-context"
                        >
                        <RoleBadge
                            icon="🚀"
                            text="Founder"
                            delay={1.0}
                            colors={{ from: "#00ffff", to: "#00ffff" }}
                        />
                        {" "}&{" "}
                        <RoleBadge
                            icon="🌟"
                            text="Open-Source Contributor"
                            delay={1.2}
                            colors={{ from: "#00ffff", to: "#00ffff" }}
                        />
                        . I started{" "}
                        <InlineHighlight delay={1.4}>GenZCareer</InlineHighlight>{" "}
                        to fix Gen Z hiring. I ship{" "}
                        <InlineHighlight delay={1.6}>open source tools</InlineHighlight>{" "}
                        researchers rely on.
                        </motion.p>
                    </div>

                    {/* Tech badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1 }}
                        className="mt-6 flex flex-wrap gap-3"
                    >
                        {techStack.map((tech, index) => (
                            <TechBadge key={tech.name} tech={tech} index={index} />
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="mt-10 flex flex-wrap gap-4"
                    >
                        <MagneticButton>
                            <Button
                                asChild
                                size="lg"
                                className="group relative overflow-hidden bg-primary text-primary-foreground hover:glow"
                            >
                                <Link href="/projects">
                                    View My Work
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                        </MagneticButton>

                        <MagneticButton>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="group border-border hover:border-primary hover:bg-primary/10"
                            >
                                <Link
                                    href={siteConfig.social.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Github className="mr-2 h-4 w-4" />
                                    GitHub
                                    <ExternalLink className="ml-2 h-3 w-3 opacity-50" />
                                </Link>
                            </Button>
                        </MagneticButton>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex flex-col items-center gap-2 text-muted-foreground"
                    >
                        <span className="text-xs uppercase tracking-widest">Scroll</span>
                        <ArrowDown className="h-4 w-4" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
