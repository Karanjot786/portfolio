import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "scroll-reveal",
    name: "Scroll Reveal",
    description: "Elements that animate in when scrolled into view",
    category: "Animation" as const,
    tags: ["React", "Framer Motion", "TypeScript"],
    preview: "📜",
    dependencies: ["framer-motion"],
    github: "https://github.com",
};

export const code = `"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}`;

export const usage = `import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function Example() {
  return (
    <ScrollReveal direction="up" delay={0.2}>
      <div className="card">
        Content that animates in when scrolled into view
      </div>
    </ScrollReveal>
  );
}`;

export const props: ComponentProp[] = [
    {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Content to reveal",
    },
    {
        name: "className",
        type: "string",
        default: "-",
        description: "Additional CSS classes",
    },
    {
        name: "delay",
        type: "number",
        default: "0",
        description: "Animation delay in seconds",
    },
    {
        name: "direction",
        type: '"up" | "down" | "left" | "right"',
        default: '"up"',
        description: "Direction to animate from",
    },
];
