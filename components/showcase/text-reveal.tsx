import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "text-reveal",
    name: "Text Reveal",
    description: "Animated text reveal with staggered letter animations",
    category: "Animation" as const,
    tags: ["React", "Framer Motion", "TypeScript"],
    preview: "✨",
    dependencies: ["framer-motion"],
    github: "https://github.com",
};

export const code = `"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function TextReveal({
  text,
  className,
  delay = 0,
  once = true,
}: TextRevealProps) {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.span
      className={cn("flex flex-wrap", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="mr-[0.25em] inline-block"
          variants={child}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}`;

export const usage = `import { TextReveal } from "@/components/shared/text-reveal";

export function Example() {
  return (
    <h1 className="text-4xl font-bold">
      <TextReveal text="Hello, World!" delay={0.2} />
    </h1>
  );
}`;

export const props: ComponentProp[] = [
    {
        name: "text",
        type: "string",
        default: "-",
        description: "The text to animate",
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
        description: "Delay before animation starts (seconds)",
    },
    {
        name: "once",
        type: "boolean",
        default: "true",
        description: "Whether to animate only once",
    },
];
