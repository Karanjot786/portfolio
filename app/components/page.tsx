"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Github, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { CopyButton } from "@/components/copy-button";
import { componentsData, getAllCategories } from "@/config/data/components";
import { registryConfig } from "@/config/registry.config";
import { siteConfig } from "@/config/site.config";
import { trackEvent } from "@/lib/events";
import { UIComponent } from "@/types/config";

const packageManagerCommands = {
    pnpm: "pnpm dlx",
    npm: "npx",
    yarn: "npx",
    bun: "bunx --bun",
} as const;

type PackageManager = keyof typeof packageManagerCommands;

export default function ComponentsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [packageManager, setPackageManager] = useState<PackageManager>("pnpm");

    // Get all unique categories from config data
    const categories = useMemo(() => {
        return ["All", ...getAllCategories()];
    }, []);

    const filteredComponents = useMemo(() => {
        return componentsData.filter((component) => {
            const matchesSearch =
                component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                component.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory =
                selectedCategory === "All" || component.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const installTarget = filteredComponents[0]?.slug || componentsData[0]?.slug || "magnetic-button";
    const installCommand = `${packageManagerCommands[packageManager]} shadcn add ${registryConfig.namespace}/${installTarget}`;
    const componentsJsonSnippet = `{\n  \"registries\": {\n    \"${registryConfig.namespace}\": \"${registryConfig.namespaceUrl}\"\n  }\n}`;

    useEffect(() => {
        const normalized = searchQuery.trim();
        if (normalized.length < 2) {
            return;
        }

        const timeout = window.setTimeout(() => {
            trackEvent({
                name: "component_search",
                properties: { queryLength: normalized.length },
            });
        }, 400);

        return () => window.clearTimeout(timeout);
    }, [searchQuery]);

    return (
        <div className="min-h-screen pt-24 pb-12">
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
                            Copy-paste React components for your projects.
                            Free, open-source, and easy to customize.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1} className="mt-8">
                    <div className="rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
                        <div className="flex flex-col gap-5">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-medium uppercase tracking-wider text-primary">
                                        Install From Registry
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Choose your package manager and copy the install command.
                                    </p>
                                </div>
                                <Tabs
                                    value={packageManager}
                                    onValueChange={(value) => setPackageManager(value as PackageManager)}
                                >
                                    <TabsList>
                                        {Object.keys(packageManagerCommands).map((manager) => (
                                            <TabsTrigger key={manager} value={manager}>
                                                {manager}
                                            </TabsTrigger>
                                        ))}
                                    </TabsList>
                                </Tabs>
                            </div>

                            <div className="flex items-center gap-2 rounded-lg border border-border bg-background/60 p-3">
                                <code className="flex-1 overflow-x-auto text-sm">{installCommand}</code>
                                <CopyButton
                                    value={installCommand}
                                    onCopied={() =>
                                        trackEvent({
                                            name: "copy_npm_command",
                                            properties: {
                                                component: installTarget,
                                                packageManager,
                                            },
                                        })
                                    }
                                />
                            </div>

                            <div className="flex items-center gap-2 rounded-lg border border-border bg-background/60 p-3">
                                <code className="flex-1 overflow-x-auto text-sm whitespace-pre">
                                    {componentsJsonSnippet}
                                </code>
                                <CopyButton
                                    value={componentsJsonSnippet}
                                    onCopied={() =>
                                        trackEvent({
                                            name: "copy_components_json",
                                            properties: { source: "components-page" },
                                        })
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Search & Filter */}
                <ScrollReveal delay={0.15} className="mt-12">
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
                            href={siteConfig.social.github}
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
    component: UIComponent;
}

function ComponentCard({ component }: ComponentCardProps) {
    const v0Prompt = encodeURIComponent(
        `Build a React component called "${component.name}" with this behavior: ${component.description}.`
    );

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

                    <button
                        type="button"
                        className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-primary/90 transition-colors hover:text-primary"
                        onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            trackEvent({
                                name: "open_in_v0",
                                properties: { component: component.slug },
                            });
                            window.open(`https://v0.dev/chat?text=${v0Prompt}`, "_blank", "noopener,noreferrer");
                        }}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        Open in v0
                    </button>
                </div>
            </motion.div>
        </Link>
    );
}
