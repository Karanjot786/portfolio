"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientBlobsProps {
    className?: string;
}

export function GradientBlobs({ className }: GradientBlobsProps) {
    return (
        <div
            className={cn(
                "pointer-events-none absolute inset-0 overflow-hidden",
                className
            )}
        >
            {/* Primary blob - Cyan */}
            <motion.div
                className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/30 blur-3xl"
                animate={{
                    x: [0, 100, 50, 0],
                    y: [0, 50, 100, 0],
                    scale: [1, 1.2, 0.9, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Secondary blob - Cyan darker */}
            <motion.div
                className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
                animate={{
                    x: [0, -80, -40, 0],
                    y: [0, 80, 40, 0],
                    scale: [1, 0.8, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Tertiary blob - Cyan light */}
            <motion.div
                className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
                animate={{
                    x: [0, 60, -30, 0],
                    y: [0, -40, 30, 0],
                    scale: [1, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

interface GradientTextProps {
    children: React.ReactNode;
    className?: string;
}

export function GradientText({ children, className }: GradientTextProps) {
    return (
        <span
            className={cn(
                "text-primary",
                className
            )}
        >
            {children}
        </span>
    );
}
