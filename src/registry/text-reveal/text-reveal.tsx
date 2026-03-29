"use client";

import { motion } from "framer-motion";

export interface TextRevealProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
}

export function TextReveal({
    text,
    className = "",
    delay = 0,
    once = true,
}: TextRevealProps) {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.span
            className={`flex flex-wrap ${className}`}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once }}
        >
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    className="mr-[0.25em] inline-block"
                    variants={child}
                >
                    {word}
                </motion.span>
            ))}
        </motion.span>
    );
}
