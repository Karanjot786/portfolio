"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface InlineHighlightProps {
    children: React.ReactNode;
    color?: string;
    icon?: string;
    href?: string;
    delay?: number;
}

export function InlineHighlight({
    children,
    color = "#00ffff",
    icon,
    href,
    delay = 0,
}: InlineHighlightProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const content = (
        <motion.span
            ref={ref}
            className="inline-hl group/hl relative inline-flex items-baseline gap-0.5"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            {icon && (
                <motion.span
                    className="inline-block text-xs self-center mr-0.5"
                    whileHover={{
                        rotate: [0, -12, 12, -12, 0],
                        scale: 1.3,
                    }}
                    transition={{ duration: 0.5 }}
                >
                    {icon}
                </motion.span>
            )}
            <span className="relative inline-block">
                <span
                    className="relative z-10 font-semibold transition-colors duration-300"
                    style={{ color }}
                >
                    {children}
                </span>

                {/* Underline sweeps in on viewport entry */}
                <motion.span
                    className="absolute -bottom-px left-0 h-[1.5px] rounded-full"
                    style={{ backgroundColor: color }}
                    initial={{ width: "0%" }}
                    animate={isInView ? { width: "100%" } : { width: "0%" }}
                    transition={{
                        duration: 0.6,
                        delay: delay,
                        ease: [0.76, 0, 0.24, 1],
                    }}
                />

                {/* Shimmer sweep on viewport entry */}
                <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded">
                    <motion.span
                        className="absolute inset-y-0 w-1/3"
                        style={{
                            background: `linear-gradient(90deg, transparent, ${color}25, transparent)`,
                        }}
                        initial={{ left: "-33%" }}
                        animate={isInView ? { left: "133%" } : { left: "-33%" }}
                        transition={{
                            duration: 0.7,
                            delay: delay + 0.15,
                            ease: "easeInOut",
                        }}
                    />
                </span>

                {/* Glow on hover */}
                <motion.span
                    className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 -z-10 rounded opacity-0 blur-md transition-opacity duration-300 group-hover/hl:opacity-20"
                    style={{ backgroundColor: color }}
                />
            </span>
        </motion.span>
    );

    if (href) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline"
            >
                {content}
            </a>
        );
    }

    return content;
}
