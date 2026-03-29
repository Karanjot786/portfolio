"use client";

import Image from "next/image";
import { MapPin, ExternalLink, ChevronRight, Infinity, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleTrigger, CollapsibleContent, CollapsibleChevron } from "@/components/ui/collapsible";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { TechPill } from "@/components/shared/tech-pill";
import { ScrambleText } from "@/components/shared/scramble-text";
import { ClipReveal } from "@/components/shared/clip-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { getAllExperience, getTotalYearsOfExperience } from "@/config/data/experience";
import { ExperienceIcon } from "./experience-position-icon";
import type { Experience } from "@/types/config";

// Get experience data from config
const experiences = getAllExperience();
const totalYears = getTotalYearsOfExperience();

// Format date for display
function formatDate(dateString: string): string {
    const [year, month] = dateString.split("-");
    if (!month) return year;
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

// Format location type for display
function formatLocationType(type: string): string {
    return type.charAt(0).toUpperCase() + type.slice(1);
}

export function Experience() {
    return (
        <section className="relative py-32" id="experience">
            <div className="mx-auto max-w-4xl px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="text-center">
                        <ScrambleText
                            text="Experience"
                            trigger="inView"
                            className="text-sm font-medium uppercase tracking-widest text-primary"
                        />
                        <ClipReveal delay={0.1} className="mt-2">
                            <h2 className="text-headline">
                                Work <GradientText>Experience</GradientText>
                            </h2>
                        </ClipReveal>
                        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-muted-foreground">
                            Where I&apos;ve worked, what I&apos;ve shipped, and what I learned along the way.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Experience List */}
                <div className="mt-16">
                    <StaggerContainer className="space-y-2" staggerDelay={0.15}>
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
    experience: Experience;
    index: number;
}

function CompanyVisual({ experience }: { experience: Experience }) {
    if (experience.logo) {
        return (
            <div className="flex h-6 w-6 shrink-0 items-center justify-center select-none">
                <Image
                    src={experience.logo}
                    alt={`${experience.company} logo`}
                    width={24}
                    height={24}
                    quality={100}
                    className="rounded-full"
                    unoptimized
                />
            </div>
        );
    }

    if (experience.companyIcon) {
        const Icon = experience.companyIcon;
        return (
            <div className="flex h-6 w-6 shrink-0 items-center justify-center text-muted-foreground">
                <Icon className="h-5 w-5" />
            </div>
        );
    }

    return (
        <div className="flex h-6 w-6 shrink-0 items-center justify-center text-muted-foreground">
            <Building2 className="h-5 w-5" />
        </div>
    );
}

function ExperienceCard({ experience, index }: ExperienceCardProps) {
    const isOngoing = experience.current;

    return (
        <div className="scroll-mt-14 border-b border-border py-6 last:border-b-0">
            {/* Company Header */}
            <div className="mb-4 flex items-center gap-3">
                <CompanyVisual experience={experience} />
                <h3 className="text-lg font-semibold leading-snug">
                    {experience.companyUrl ? (
                        <a
                            className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline hover:text-primary transition-colors"
                            href={experience.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {experience.company}
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    ) : (
                        experience.company
                    )}
                </h3>

                {experience.current && (
                    <span className="relative flex items-center justify-center">
                        <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-primary opacity-50" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                        <span className="sr-only">Current Employer</span>
                    </span>
                )}
            </div>

            {/* Position with Collapsible */}
            <div className="relative space-y-4 pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-border">
                <Collapsible defaultOpen={experience.isExpanded}>
                    <div className="relative">
                        {/* Position Icon on Timeline */}
                        <div className="absolute -left-8 top-0 z-10 bg-background">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-border ring-offset-1 ring-offset-background">
                                <ExperienceIcon className="h-4 w-4" icon={experience.positionIcon} />
                            </div>
                        </div>

                        {/* Trigger */}
                        <CollapsibleTrigger className="group relative block w-full text-left rounded-lg -ml-1 pl-1 pr-2 py-1 transition-colors hover:bg-muted/50">
                            <div className="flex items-center justify-between gap-3">
                                <h4 className="flex-1 font-medium text-balance">{experience.role}</h4>
                                <CollapsibleChevron />
                            </div>

                            {/* Meta Info */}
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                                <span>{formatLocationType(experience.locationType)}</span>
                                <Separator orientation="vertical" className="h-4" />
                                <span className="flex items-center gap-1">
                                    <span>{formatDate(experience.startDate)}</span>
                                    <span className="font-mono">—</span>
                                    {isOngoing ? (
                                        <>
                                            <Infinity className="h-4 w-4 translate-y-[0.5px]" />
                                            <span className="sr-only">Present</span>
                                        </>
                                    ) : (
                                        <span>{formatDate(experience.endDate!)}</span>
                                    )}
                                </span>
                                <Separator orientation="vertical" className="h-4" />
                                <span className="flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {experience.location}
                                </span>
                            </div>
                        </CollapsibleTrigger>

                        {/* Collapsible Content */}
                        <CollapsibleContent>
                            {/* Description */}
                            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                                {experience.description}
                            </p>

                            {/* Highlights */}
                            {experience.highlights.length > 0 && (
                                <ul className="mt-3 space-y-1.5">
                                    {experience.highlights.map((highlight, i) => (
                                        <li
                                            key={i}
                                            className="flex items-start gap-2 text-sm text-muted-foreground"
                                        >
                                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </CollapsibleContent>
                    </div>
                </Collapsible>

                {/* Technologies */}
                {experience.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                        {experience.technologies.map((tech) => (
                            <TechPill
                                key={tech.name}
                                name={tech.name}
                                color={tech.color}
                                icon={tech.icon}
                                compact
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Experience;
