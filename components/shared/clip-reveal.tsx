"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ClipRevealProps {
    children: React.ReactNode;
    /** "ltr" wipes left → right, "rtl" wipes right → left */
    direction?: "ltr" | "rtl";
    delay?: number;
    duration?: number;
    className?: string;
}

export function ClipReveal({
    children,
    direction = "ltr",
    delay = 0,
    duration = 0.9,
    className,
}: ClipRevealProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay }}
                className={className}
            >
                {children}
            </motion.div>
        );
    }

    const initial =
        direction === "ltr"
            ? "inset(0 100% 0 0)"
            : "inset(0 0% 0 100%)";

    return (
        <motion.div
            initial={{ clipPath: initial }}
            whileInView={{ clipPath: "inset(0 0% 0 0%)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration,
                delay,
                ease: [0.76, 0, 0.24, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
