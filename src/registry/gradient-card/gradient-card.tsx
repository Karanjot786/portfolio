"use client";

import { ReactNode } from "react";

export interface GradientCardProps {
    children: ReactNode;
    className?: string;
}

export function GradientCard({ children, className = "" }: GradientCardProps) {
    return (
        <div className={`group relative overflow-hidden rounded-xl ${className}`}>
            {/* Gradient border */}
            <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: "linear-gradient(135deg, #00ffff 0%, #7c3aed 50%, #f472b6 100%)",
                    padding: "1px",
                    borderRadius: "inherit",
                }}
            />

            {/* Content */}
            <div className="relative rounded-xl border border-gray-700 bg-gray-900 p-6 transition-all duration-300 group-hover:border-transparent">
                {children}
            </div>
        </div>
    );
}
