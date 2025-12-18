"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Github, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { useState } from "react";

// UI Components data
const uiComponents = [
    {
        slug: "magnetic-button",
        name: "Magnetic Button",
        description: "A button that magnetically attracts to the cursor on hover",
        category: "Interactive",
        tags: ["React", "Framer Motion"],
        preview: "🧲",
    },
    {
        slug: "text-reveal",
        name: "Text Reveal",
        description: "Animated text reveal with staggered letter animations",
        category: "Animation",
        tags: ["React", "Framer Motion"],
        preview: "✨",
    },
    {
        slug: "gradient-card",
        name: "Gradient Card",
        description: "Card with animated gradient border on hover",
        category: "Cards",
        tags: ["React", "Tailwind"],
        preview: "🌈",
    },
    {
        slug: "scroll-reveal",
        name: "Scroll Reveal",
        description: "Elements that animate in when scrolled into view",
        category: "Animation",
        tags: ["React", "Framer Motion"],
        preview: "📜",
    },
    {
        slug: "glow-button",
        name: "Glow Button",
        description: "Button with pulsing glow effect on hover",
        category: "Interactive",
        tags: ["React", "Tailwind"],
        preview: "💡",
    },
    {
        slug: "tilt-card",
        name: "3D Tilt Card",
        description: "Card that tilts based on mouse position with 3D effect",
        category: "Interactive",
        tags: ["React", "Framer Motion"],
        preview: "🎴",
    },
];

const categories = ["All", ...new Set(uiComponents.map((c) => c.category))];

export default function ComponentsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredComponents = uiComponents.filter((component) => {
        const matchesSearch =
            component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            component.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            selectedCategory === "All" || component.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen py-12">
            <div className="mx-auto max-w-7xl px-6">
                {/* Header */}
                <ScrollReveal>
                    <div className="max-w-3xl">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            UI Components
                        </span>
                        <h1 className="mt-2 text-headline">
                            Open-source{" "}
                            <GradientText>React components</GradientText>
                        </h1>
                        <p className="mt-4 text-body-lg text-muted-foreground">
                            A collection of beautifully crafted React components you can copy and
                            paste into your projects. Free, open-source, and customizable.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Search & Filter */}
                <ScrollReveal delay={0.1} className="mt-12">
                    <div className="flex flex-col gap-6 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
                        {/* Search */}
                        <div className="relative max-w-md flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search components..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-background/50 pl-10"
                            />
                        </div>

                        {/* Categories */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <Badge
                                    key={category}
                                    variant={selectedCategory === category ? "default" : "secondary"}
                                    className={`cursor-pointer transition-all hover:scale-105 ${selectedCategory === category
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary/50 hover:bg-secondary"
                                        }`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>

                {/* Components Grid */}
                <StaggerContainer
                    className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    staggerDelay={0.1}
                >
                    {filteredComponents.map((component) => (
                        <StaggerItem key={component.slug}>
                            <ComponentCard component={component} />
                        </StaggerItem>
                    ))}
                </StaggerContainer>

                {/* No results */}
                {filteredComponents.length === 0 && (
                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground">
                            No components found matching your criteria.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("All");
                            }}
                            className="mt-2 text-primary hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* CTA */}
                <ScrollReveal delay={0.3} className="mt-16">
                    <div className="rounded-2xl border border-border bg-card/50 p-8 text-center backdrop-blur-sm">
                        <h2 className="text-title">Want to contribute?</h2>
                        <p className="mt-4 text-muted-foreground">
                            These components are open source. Feel free to contribute new
                            components or improve existing ones.
                        </p>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 text-primary hover:underline"
                        >
                            <Github className="h-5 w-5" />
                            View on GitHub
                        </a>
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
}

interface ComponentCardProps {
    component: {
        slug: string;
        name: string;
        description: string;
        category: string;
        tags: string[];
        preview: string;
    };
}

function ComponentCard({ component }: ComponentCardProps) {
    return (
        <Link href={`/components/${component.slug}`}>
            <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/50"
            >
                {/* Glow effect on hover */}
                <motion.div
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20"
                    style={{
                        background: "radial-gradient(circle at 50% 0%, #00ffff, transparent 60%)",
                    }}
                />

                {/* Preview with emoji zoom and rotation */}
                <div className="relative aspect-video overflow-hidden bg-muted">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center text-5xl"
                        whileHover={{ scale: 1.15, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                        {component.preview}
                    </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="bg-secondary/50 text-xs">
                            {component.category}
                        </Badge>
                    </div>

                    {/* Title with slide on hover */}
                    <motion.h3
                        className="mt-4 text-lg font-semibold transition-colors group-hover:text-primary"
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400 }}
                    >
                        {component.name}
                    </motion.h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {component.description}
                    </p>

                    {/* Tags with staggered animation */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {component.tags.map((tag, index) => (
                            <motion.div
                                key={tag}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    delay: 0.1 * index,
                                    type: "spring",
                                    stiffness: 200,
                                }}
                            >
                                <Badge
                                    variant="secondary"
                                    className="bg-secondary/50 text-xs transition-all hover:scale-110 hover:bg-secondary cursor-default"
                                >
                                    {tag}
                                </Badge>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}

