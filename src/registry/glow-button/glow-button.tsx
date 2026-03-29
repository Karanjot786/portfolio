"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";

export interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "accent";
    glowColor?: string;
}

export function GlowButton({
    children,
    variant = "primary",
    glowColor,
    className = "",
    ...props
}: GlowButtonProps) {
    const defaultGlow = variant === "primary"
        ? "rgba(0,255,255,0.4)"
        : "rgba(124,58,237,0.4)";

    const glow = glowColor || defaultGlow;

    return (
        <button
            className={`
        relative px-6 py-3 rounded-lg font-medium
        bg-cyan-500 text-white
        transition-all duration-300
        hover:scale-105
        ${className}
      `}
            style={{
                boxShadow: `0 0 0 ${glow}`,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 20px ${glow}`;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 ${glow}`;
            }}
            {...props}
        >
            {children}
        </button>
    );
}
