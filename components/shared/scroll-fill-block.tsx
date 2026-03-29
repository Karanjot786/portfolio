"use client";

import { useScroll } from "framer-motion";
import { useEffect, useRef } from "react";

interface ScrollFillBlockProps {
    children: React.ReactNode;
    className?: string;
}

export function ScrollFillBlock({ children, className }: ScrollFillBlockProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.85", "end 0.65"],
    });

    useEffect(() => {
        if (!ref.current) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const el = ref.current;
        const setMask = (fill: number) => {
            const fade = Math.min(fill + 12, 100);
            const mask = `linear-gradient(to bottom, rgba(0,0,0,1) ${fill}%, rgba(0,0,0,0.15) ${fade}%)`;
            el.style.maskImage = mask;
            el.style.webkitMaskImage = mask;
        };

        setMask(0);

        const unsubscribe = scrollYProgress.on("change", (v) => setMask(v * 100));
        return () => {
            unsubscribe();
            el.style.maskImage = "";
            el.style.webkitMaskImage = "";
        };
    }, [scrollYProgress]);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
