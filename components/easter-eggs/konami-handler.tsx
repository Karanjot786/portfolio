"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Konami Code sequence
const KONAMI_CODE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
];

interface KonamiHandlerProps {
    onActivate?: () => void;
}

export function KonamiHandler({ onActivate }: KonamiHandlerProps) {
    const [isActivated, setIsActivated] = useState(false);
    const sequenceRef = useRef<string[]>([]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const key = e.key;

            // Add key to sequence, keep only last N keys
            sequenceRef.current = [...sequenceRef.current, key].slice(-KONAMI_CODE.length);

            // Check if sequence matches
            if (sequenceRef.current.length === KONAMI_CODE.length) {
                const isMatch = KONAMI_CODE.every(
                    (k, i) => sequenceRef.current[i]?.toLowerCase() === k.toLowerCase()
                );

                if (isMatch) {
                    setIsActivated(true);
                    onActivate?.();
                    sequenceRef.current = [];

                    // Reset after animation
                    setTimeout(() => setIsActivated(false), 5000);
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onActivate]);

    return (
        <AnimatePresence>
            {isActivated && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none"
                >
                    {/* Confetti/particles */}
                    <div className="absolute inset-0">
                        {Array.from({ length: 50 }).map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute h-3 w-3 rounded-full"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    background: [
                                        "#00ffff",
                                        "#00ffff",
                                        "#00ffff",
                                        "#22c55e",
                                        "#f59e0b",
                                    ][i % 5],
                                }}
                                initial={{
                                    y: -20,
                                    opacity: 1,
                                    scale: Math.random() * 0.5 + 0.5,
                                }}
                                animate={{
                                    y: window.innerHeight + 50,
                                    x: (Math.random() - 0.5) * 200,
                                    rotate: Math.random() * 720,
                                    opacity: 0,
                                }}
                                transition={{
                                    duration: Math.random() * 2 + 2,
                                    delay: Math.random() * 0.5,
                                    ease: "easeOut",
                                }}
                            />
                        ))}
                    </div>

                    {/* Secret message */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        className="relative z-10 rounded-2xl border border-primary/50 bg-background/90 px-8 py-6 text-center backdrop-blur-xl"
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 0.5 }}
                            className="mb-4 text-6xl"
                        >
                            🎮
                        </motion.div>
                        <h3 className="text-2xl font-bold gradient-text">
                            You found the secret!
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                            Konami Code activated! You&apos;re a true developer 👨‍💻
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// Console greeting easter egg
export function initConsoleGreeting() {
    if (typeof window === "undefined") return;

    const styles = [
        "color: #00ffff",
        "font-size: 14px",
        "font-weight: bold",
        "text-shadow: 0 0 10px #00ffff",
    ].join(";");

    const art = `
    ██╗  ██╗ █████╗ ██████╗  █████╗ ███╗   ██╗     ██╗ ██████╗ ████████╗
    ██║ ██╔╝██╔══██╗██╔══██╗██╔══██╗████╗  ██║     ██║██╔═══██╗╚══██╔══╝
    █████╔╝ ███████║██████╔╝███████║██╔██╗ ██║     ██║██║   ██║   ██║   
    ██╔═██╗ ██╔══██║██╔══██╗██╔══██║██║╚██╗██║██   ██║██║   ██║   ██║   
    ██║  ██╗██║  ██║██║  ██║██║  ██║██║ ╚████║╚█████╔╝╚██████╔╝   ██║   
    ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚════╝  ╚═════╝    ╚═╝   
    `;

    console.log("%c" + art, styles);
    console.log(
        "%c👋 Hey there, curious developer!",
        "color: #00ffff; font-size: 16px; font-weight: bold"
    );
    console.log(
        "%c📧 Want to work together? Email me at hello@karanjot.dev",
        "color: #00ffff; font-size: 12px"
    );
    console.log(
        "%c💡 Try the Konami Code for a surprise! ↑↑↓↓←→←→BA",
        "color: #22c55e; font-size: 12px"
    );
}
