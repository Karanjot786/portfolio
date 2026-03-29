"use client";

import { useEffect } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

export function VelocitySkew() {
    useEffect(() => {
        // Skip on touch/mobile and reduced motion
        if (window.matchMedia("(pointer: coarse)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const main = document.querySelector("main") as HTMLElement | null;
        if (!main) return;

        let prevY = window.scrollY;
        let currentSkew = 0;
        let rafId: number;

        const loop = () => {
            const currentY = window.scrollY;
            const velocity = currentY - prevY;
            prevY = currentY;

            const target = velocity * 0.015;
            currentSkew = lerp(currentSkew, target, 0.1);
            currentSkew = clamp(currentSkew, -1.5, 1.5);

            // Only apply if skew is non-trivial (avoid repaints at 0)
            if (Math.abs(currentSkew) > 0.001) {
                main.style.transform = `skewY(${currentSkew}deg)`;
            } else if (main.style.transform) {
                main.style.transform = "";
            }

            rafId = requestAnimationFrame(loop);
        };

        rafId = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(rafId);
            if (main) main.style.transform = "";
        };
    }, []);

    return null;
}
