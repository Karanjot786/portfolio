"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ReadingProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-primary"
            style={{
                scaleX,
                boxShadow: "0 0 10px rgba(0, 255, 255, 0.5), 0 0 5px rgba(0, 255, 255, 0.3)",
            }}
        />
    );
}
