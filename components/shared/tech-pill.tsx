"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";

interface TechPillProps {
    name: string;
    color: string;
    icon: IconType;
    compact?: boolean;
}

export function TechPill({ name, color, icon: Icon, compact = false }: TechPillProps) {
    return (
        <motion.span
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="group relative cursor-default"
        >
            <span
                className={`relative flex items-center rounded-full border border-border bg-secondary/50 backdrop-blur-sm transition-all duration-300 ${
                    compact
                        ? "gap-1.5 px-2.5 py-1 text-xs"
                        : "gap-2 px-4 py-2 text-sm font-medium"
                } text-muted-foreground`}
                style={{ borderColor: 'var(--border)' }}
            >
                <motion.span
                    className="transition-colors duration-300"
                    style={{ color }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                    <Icon className={compact ? "h-3.5 w-3.5" : "h-5 w-5"} />
                </motion.span>

                <span className="transition-colors duration-300 group-hover:text-foreground">
                    {name}
                </span>
            </span>

            {/* Glow on hover */}
            <motion.span
                className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-40"
                style={{ backgroundColor: color }}
            />

            {/* Border glow on hover */}
            <motion.span
                className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    boxShadow: `0 0 0 1px ${color}40, 0 0 15px ${color}30`,
                }}
            />
        </motion.span>
    );
}
