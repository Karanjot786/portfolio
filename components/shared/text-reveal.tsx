"use client";

import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
}

export function TextReveal({
    text,
    className,
    delay = 0,
    once = true,
}: TextRevealProps) {
    const words = text.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay },
        },
    };

    const child: Variants = {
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
            className={cn("flex flex-wrap", className)}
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

interface LetterRevealProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
}

export function LetterReveal({
    text,
    className,
    delay = 0,
    once = true,
}: LetterRevealProps) {
    const letters = text.split("");

    return (
        <motion.span
            className={cn("inline-block", className)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once }}
        >
            {letters.map((letter, index) => (
                <motion.span
                    key={index}
                    className="inline-block"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once }}
                    transition={{
                        delay: delay + index * 0.03,
                        duration: 0.5,
                        ease: [0.215, 0.61, 0.355, 1],
                    }}
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.span>
    );
}
