"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useInView } from "framer-motion";

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%!";

interface ScrambleTextProps {
    text: string;
    /** "inView" starts on scroll entry, "hover" on mouse enter, "mount" immediately */
    trigger?: "inView" | "hover" | "mount";
    className?: string;
    charset?: string;
    /** ms per "frame" — lower = faster scramble (default 30ms) */
    interval?: number;
    /** ms added per character before it locks to real value (default 50ms) */
    charDelay?: number;
}

export function ScrambleText({
    text,
    trigger = "inView",
    className,
    charset = DEFAULT_CHARSET,
    interval = 30,
    charDelay = 50,
}: ScrambleTextProps) {
    const [displayed, setDisplayed] = useState(text);
    const [mounted, setMounted] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px 0px" });
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const scramble = useCallback(() => {
        if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        if (timerRef.current) clearInterval(timerRef.current);

        const lockTimes = text.split("").map((_, i) => i * charDelay);
        const startTime = performance.now();

        timerRef.current = setInterval(() => {
            const elapsed = performance.now() - startTime;
            let result = "";
            let allLocked = true;

            for (let i = 0; i < text.length; i++) {
                if (text[i] === " ") {
                    result += " ";
                    continue;
                }
                if (elapsed >= lockTimes[i]) {
                    result += text[i];
                } else {
                    allLocked = false;
                    result += charset[Math.floor(Math.random() * charset.length)];
                }
            }

            setDisplayed(result);

            if (allLocked) {
                if (timerRef.current) clearInterval(timerRef.current);
                setDisplayed(text);
            }
        }, interval);
    }, [text, charset, interval, charDelay]);

    useEffect(() => {
        setMounted(true);
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    // inView trigger
    useEffect(() => {
        if (!mounted || trigger !== "inView") return;
        if (isInView) scramble();
    }, [isInView, mounted, trigger, scramble]);

    // mount trigger
    useEffect(() => {
        if (!mounted || trigger !== "mount") return;
        scramble();
    }, [mounted, trigger, scramble]);

    return (
        <span
            ref={ref}
            className={className}
            aria-label={text}
            onMouseEnter={trigger === "hover" ? scramble : undefined}
        >
            <span aria-hidden="true">{displayed}</span>
        </span>
    );
}
