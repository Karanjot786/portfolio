"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LogoSecretProps {
    children: React.ReactNode;
    className?: string;
}

export function LogoSecret({ children, className }: LogoSecretProps) {
    const [clickCount, setClickCount] = useState(0);
    const [showMessage, setShowMessage] = useState(false);
    const [isBouncing, setIsBouncing] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

    const handleClick = useCallback(() => {
        // Clear previous timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        const newCount = clickCount + 1;
        setClickCount(newCount);

        // Reset count after 2 seconds of no clicking
        timeoutRef.current = setTimeout(() => {
            setClickCount(0);
        }, 2000);

        // 5 clicks triggers the secret
        if (newCount >= 5) {
            setIsBouncing(true);
            setShowMessage(true);
            setClickCount(0);

            // Reset after animation
            setTimeout(() => {
                setIsBouncing(false);
                setShowMessage(false);
            }, 3000);
        }
    }, [clickCount]);

    return (
        <div className="relative">
            <motion.div
                onClick={handleClick}
                animate={isBouncing ? {
                    scale: [1, 1.2, 0.9, 1.1, 1],
                    rotate: [0, -10, 10, -5, 0],
                } : {}}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={className}
                style={{ cursor: "pointer" }}
            >
                {children}
            </motion.div>

            {/* Click indicator */}
            {clickCount > 0 && clickCount < 5 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold"
                >
                    {clickCount}
                </motion.div>
            )}

            {/* Secret message */}
            <AnimatePresence>
                {showMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-4 px-4 py-2 rounded-lg bg-card border border-border shadow-xl whitespace-nowrap z-50"
                    >
                        <div className="flex items-center gap-2">
                            <span className="text-xl">🎯</span>
                            <span className="text-sm font-medium">
                                Persistent! I like that 😄
                            </span>
                        </div>
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-border" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
