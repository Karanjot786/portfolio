"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MATRIX_CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface Column {
    x: number;
    chars: string[];
    speed: number;
    y: number;
}

export function MatrixRain() {
    const [isActive, setIsActive] = useState(false);
    const typedRef = useRef("");
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number | undefined>(undefined);

    // Listen for "matrix" typed anywhere
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key.length === 1) {
            typedRef.current += e.key.toLowerCase();

            // Keep only last 6 characters
            if (typedRef.current.length > 6) {
                typedRef.current = typedRef.current.slice(-6);
            }

            if (typedRef.current === "matrix") {
                typedRef.current = "";
                setIsActive(true);
                setTimeout(() => setIsActive(false), 6000);
            }
        }
    }, []);

    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    // Canvas animation
    useEffect(() => {
        if (!isActive || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const fontSize = 16;
        const columnCount = Math.floor(canvas.width / fontSize);
        const drops: number[] = Array(columnCount).fill(1);

        const draw = () => {
            // Semi-transparent black to create trail effect
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#0f0";
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;

                // Varying green shades
                const brightness = Math.random();
                if (brightness > 0.9) {
                    ctx.fillStyle = "#fff";
                } else if (brightness > 0.7) {
                    ctx.fillStyle = "#0f0";
                } else {
                    ctx.fillStyle = "#090";
                }

                ctx.fillText(char, x, y);

                // Reset drop randomly or when it goes off screen
                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }

            animationRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [isActive]);

    return (
        <AnimatePresence>
            {isActive && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-[9999] pointer-events-none"
                >
                    <canvas
                        ref={canvasRef}
                        className="w-full h-full bg-black"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
                    >
                        <p className="text-green-400 font-mono text-lg">
                            &quot;Wake up, Neo...&quot;
                        </p>
                        <p className="text-green-400/50 font-mono text-sm mt-2">
                            The Matrix has you
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
