"use client";

import { Layers } from "lucide-react";

interface ProjectFallbackVisualProps {
    index?: number;
    className?: string;
}

function DiagonalGrid() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="diagonal" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="16" stroke="currentColor" strokeWidth="1" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal)" />
        </svg>
    );
}

function DotMatrix() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="currentColor" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
    );
}

function PlusGrid() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="plus" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="0.5" fill="none" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#plus)" />
        </svg>
    );
}

const patterns = [DiagonalGrid, DotMatrix, PlusGrid];

export function ProjectFallbackVisual({ index = 0, className }: ProjectFallbackVisualProps) {
    const Pattern = patterns[index % patterns.length];

    return (
        <div className={`absolute inset-0 overflow-hidden bg-muted ${className ?? ""}`}>
            {/* Subtle corner gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3" />

            {/* SVG pattern */}
            <Pattern />

            {/* Centered frosted icon */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm">
                    <Layers className="h-6 w-6 text-muted-foreground/50" />
                </div>
            </div>
        </div>
    );
}
