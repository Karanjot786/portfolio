"use client";

import { FileText } from "lucide-react";

interface BlogFallbackVisualProps {
    index?: number;
    className?: string;
}

function WaveLines() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="blog-waves" width="100" height="20" patternUnits="userSpaceOnUse">
                    <path
                        d="M0 10 Q25 0 50 10 T100 10"
                        stroke="currentColor"
                        strokeWidth="0.8"
                        fill="none"
                    />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-waves)" />
        </svg>
    );
}

function ConcentricCircles() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="blog-circles" width="60" height="60" patternUnits="userSpaceOnUse">
                    <circle cx="30" cy="30" r="10" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="0.5" fill="none" />
                    <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="0.3" fill="none" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-circles)" />
        </svg>
    );
}

function GridDots() {
    return (
        <svg className="absolute inset-0 h-full w-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="blog-grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.2" fill="currentColor" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-grid-dots)" />
        </svg>
    );
}

const patterns = [WaveLines, ConcentricCircles, GridDots];

export function BlogFallbackVisual({ index = 0, className }: BlogFallbackVisualProps) {
    const Pattern = patterns[index % patterns.length];

    return (
        <div className={`absolute inset-0 overflow-hidden bg-muted ${className ?? ""}`}>
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/4" />

            {/* SVG pattern */}
            <Pattern />

            {/* Centered frosted icon */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-sm">
                    <FileText className="h-5 w-5 text-muted-foreground/50" />
                </div>
            </div>
        </div>
    );
}
