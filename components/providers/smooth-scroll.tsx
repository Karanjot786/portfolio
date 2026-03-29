"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "@studio-freight/lenis";

interface SmoothScrollProviderProps {
    children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
    const lenisRef = useRef<Lenis | null>(null);
    const rafIdRef = useRef<number | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        const hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

        // Keep native scroll behavior for touch-first and reduced-motion environments.
        if (prefersReducedMotion || hasCoarsePointer) {
            document.documentElement.classList.add("lenis-native");
            return () => {
                document.documentElement.classList.remove("lenis-native");
            };
        }

        const lenis = new Lenis({
            // Lerp-driven motion feels smoother and more responsive than long duration easing.
            lerp: 0.08,
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1,
            syncTouch: false,
            autoResize: true,
        });

        lenisRef.current = lenis;
        document.documentElement.classList.remove("lenis-native");

        function raf(time: number) {
            lenis.raf(time);
            rafIdRef.current = requestAnimationFrame(raf);
        }

        rafIdRef.current = requestAnimationFrame(raf);

        const handleVisibilityChange = () => {
            if (document.hidden) {
                lenis.stop();
                return;
            }
            lenis.start();
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            if (rafIdRef.current !== null) {
                cancelAnimationFrame(rafIdRef.current);
            }
            lenis.destroy();
            lenisRef.current = null;
            rafIdRef.current = null;
        };
    }, []);

    return <>{children}</>;
}
