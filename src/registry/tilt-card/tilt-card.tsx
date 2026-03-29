"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef } from "react";

export interface TiltCardProps {
    children: ReactNode;
    className?: string;
    tiltAmount?: number;
}

export function TiltCard({
    children,
    className = "",
    tiltAmount = 10,
}: TiltCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        ref.current.style.transform = `
      perspective(1000px) 
      rotateY(${x * tiltAmount}deg) 
      rotateX(${-y * tiltAmount}deg)
    `;
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transform =
            'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`transition-transform duration-200 ${className}`}
            whileHover={{ scale: 1.02 }}
            style={{ transformStyle: "preserve-3d" }}
        >
            {children}
        </motion.div>
    );
}
