"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Github, Music, Clock, MapPin } from "lucide-react";
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiPython, SiPostgresql, SiMongodb, SiDocker, SiGraphql, SiTailwindcss, SiGit, SiFastapi, SiRedis, SiJavascript, SiPrisma, SiDjango, SiVercel } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ScrambleText } from "@/components/shared/scramble-text";
import { ClipReveal } from "@/components/shared/clip-reveal";
import { InlineHighlight } from "@/components/shared/inline-highlight";
import { ScrollFillBlock } from "@/components/shared/scroll-fill-block";
// import { GitHubCalendar } from "@/components/widgets/github-calendar";
// import { SpotifyNowPlaying } from "@/components/widgets/spotify-playing";
import { WakatimeStats } from "@/components/widgets/wakatime-stats";
import { siteConfig } from "@/config/site.config";
import { isFeatureEnabled } from "@/config/features.config";

// Skills with react-icons — expanded tech stack
const skills = [
    { name: "React", Icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
    { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
    { name: "Python", Icon: SiPython, color: "#3776AB" },
    { name: "Django", Icon: SiDjango, color: "#092E20" },
    { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
    { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "Redis", Icon: SiRedis, color: "#DC382D" },
    { name: "Prisma", Icon: SiPrisma, color: "#2D3748" },
    { name: "Docker", Icon: SiDocker, color: "#2496ED" },
    { name: "AWS", Icon: FaAws, color: "#FF9900" },
    { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
    { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
    { name: "Vercel", Icon: SiVercel, color: "#ffffff" },
];

// Both rows use ALL skills — reversed order for row 2 creates visual variety
const topRow = skills;
const bottomRow = [...skills].reverse();

// Animated counter — triggers on viewport entry
function InlineStat({ value, suffix }: { value: number; suffix: string }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const [display, setDisplay] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (hasAnimated || !ref.current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasAnimated(true);
                    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
                    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
                    return () => {
                        controls.stop();
                        unsubscribe();
                    };
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [count, rounded, value, hasAnimated]);

    return (
        <span ref={ref} className="font-bold text-primary">
            {display}{suffix}
        </span>
    );
}

// Marquee row — doubled items for seamless loop (each set > viewport width)
function MarqueeRow({ items, direction }: { items: typeof skills; direction: "left" | "right" }) {
    const doubled = [...items, ...items];

    return (
        <div
            className="group/marquee flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
            <div
                className={`flex shrink-0 gap-3 py-2 ${
                    direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
                } group-hover/marquee:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]`}
            >
                {doubled.map((skill, i) => {
                    const Icon = skill.Icon;
                    return (
                        <div
                            key={`${skill.name}-${i}`}
                            className="group/pill relative flex cursor-default items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 backdrop-blur-sm transition-all duration-300 hover:scale-[1.08] hover:-translate-y-1"
                        >
                            {/* Icon with spin on hover */}
                            <span
                                className="shrink-0 transition-transform duration-500 ease-in-out group-hover/pill:rotate-[360deg]"
                                style={{ color: skill.color }}
                            >
                                <Icon className="h-4 w-4" />
                            </span>

                            {/* Name */}
                            <span className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover/pill:text-foreground">
                                {skill.name}
                            </span>

                            {/* Color-matched glow behind (like hero TechBadge) */}
                            <span
                                className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover/pill:opacity-40"
                                style={{ backgroundColor: skill.color }}
                            />

                            {/* Border glow on hover */}
                            <span
                                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/pill:opacity-100"
                                style={{
                                    boxShadow: `0 0 0 1px ${skill.color}40, 0 0 15px ${skill.color}30`,
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export function About() {
    const showGithubCalendar = isFeatureEnabled("githubCalendar");
    const showSpotifyNowPlaying = isFeatureEnabled("spotifyNowPlaying");
    const showWakatimeStats = isFeatureEnabled("wakatimeStats");
    const showLiveActivity = showGithubCalendar || showSpotifyNowPlaying || showWakatimeStats;

    return (
        <section className="relative py-32 overflow-hidden" id="about">
            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                    {/* Left Column — Editorial Photo */}
                    <ScrollReveal direction="left">
                        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-card">
                                <Image
                                    src={siteConfig.author.avatar}
                                    alt={siteConfig.author.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                    className="object-cover object-top"
                                    priority
                                />

                                {/* Grain/noise overlay for cinematic texture */}
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-[0.035]"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                                    }}
                                />

                                {/* Bottom gradient fade */}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/60 to-transparent" />
                            </div>

                            {/* Subtle metadata below photo */}
                            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {siteConfig.author.location.city}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-primary text-xs font-medium">
                                    <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                                    Available for work
                                </span>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Right Column — Editorial Bio */}
                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="flex flex-col justify-center">
                            <ScrambleText
                                text="About"
                                trigger="inView"
                                className="text-sm font-medium uppercase tracking-widest text-primary"
                            />

                            <ClipReveal delay={0.1} className="mt-3">
                                <h2 className="font-display text-3xl font-bold tracking-tight lg:text-4xl">
                                    Ship it, fix it, open source it
                                </h2>
                            </ClipReveal>

                            <ScrollFillBlock className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground lg:text-lg highlight-context">
                                <p>
                                    I founded{" "}
                                    <InlineHighlight delay={0.1}>GenZCareer</InlineHighlight>,
                                    {" "}an AI job-matching platform for Gen Z jobseekers.
                                    I built CrateGen during{" "}
                                    <InlineHighlight delay={0.2}>Google Summer of Code 2024</InlineHighlight>
                                    {" "}with GA4GH, a Python library that improved genomic data
                                    interoperability by about 40%. I&apos;ve contributed to{" "}
                                    <InlineHighlight delay={0.3}>ELIXIR Cloud &amp; AAI</InlineHighlight>
                                    {" "}since April 2023, building cloud infrastructure
                                    for life science research.
                                </p>
                                <p>
                                    In{" "}
                                    <InlineStat value={siteConfig.stats.yearsOfExperience} suffix="+" />{" "}
                                    years, I&apos;ve built{" "}
                                    <InlineStat value={siteConfig.stats.projectsCompleted} suffix="+" />{" "}
                                    projects and made{" "}
                                    <InlineStat value={siteConfig.stats.githubContributions} suffix="+" />{" "}
                                    contributions on GitHub. GenZCareer got into
                                    Microsoft for Startups, AWS Activate, and Google Cloud
                                    for Startups.{" "}
                                    <InlineHighlight delay={0.2} icon="📬">1MinSummary</InlineHighlight>,
                                    {" "}my daily newsletter, has over 10,000 subscribers.
                                </p>
                                <p>
                                    Outside of code, I write the 1MinSummary newsletter every
                                    morning. I read about product strategy and startups.
                                    Most weekends I&apos;m fixing something in my open source
                                    repos or trying to break something new.
                                </p>
                            </ScrollFillBlock>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Skills Marquee */}
                <ScrollReveal className="mt-24">
                    <div className="text-center">
                        <ScrambleText
                            text="Tech Stack"
                            trigger="inView"
                            className="text-sm font-medium uppercase tracking-widest text-primary"
                        />
                        <h3 className="mt-2 text-title">What I Work With</h3>
                    </div>
                </ScrollReveal>

                {/* Screen-reader accessible list */}
                <div className="sr-only">
                    {skills.map((s) => s.name).join(", ")}
                </div>

                <div aria-hidden="true" className="mt-10 space-y-4">
                    <MarqueeRow items={topRow} direction="left" />
                    <MarqueeRow items={bottomRow} direction="right" />
                </div>

                {/* Live Activity */}
                {/* {showLiveActivity && (
                    <>
                        <ScrollReveal className="mt-24">
                            <div className="text-center mb-12">
                                <span className="text-sm font-medium uppercase tracking-widest text-primary">
                                    Live Activity
                                </span>
                                <h3 className="mt-2 text-title">What I&apos;ve Been Up To</h3>
                            </div>
                        </ScrollReveal>

                        <div className="grid gap-8 lg:grid-cols-3">
                            {showGithubCalendar && (
                                <ScrollReveal
                                    delay={0.1}
                                    className={showSpotifyNowPlaying || showWakatimeStats ? "lg:col-span-2" : "lg:col-span-3"}
                                >
                                    <div className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
                                        <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                            <Github className="h-5 w-5 text-primary" />
                                            GitHub Contributions
                                        </h4>
                                        <GitHubCalendar
                                            username={siteConfig.usernames.github}
                                            colorScheme="cyan"
                                        />
                                    </div>
                                </ScrollReveal>
                            )}

                            {(showSpotifyNowPlaying || showWakatimeStats) && (
                                <ScrollReveal delay={0.2}>
                                    <div className="space-y-6">
                                        {showSpotifyNowPlaying && (
                                            <div>
                                                <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                                    <Music className="h-5 w-5 text-primary" />
                                                    Now Playing
                                                </h4>
                                                <SpotifyNowPlaying />
                                            </div>
                                        )}
                                        {showWakatimeStats && (
                                            <div>
                                                <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                                    <Clock className="h-5 w-5 text-primary" />
                                                    Coding Stats
                                                </h4>
                                                <WakatimeStats />
                                            </div>
                                        )}
                                    </div>
                                </ScrollReveal>
                            )}
                        </div>
                    </>
                )} */}
            </div>
        </section>
    );
}
