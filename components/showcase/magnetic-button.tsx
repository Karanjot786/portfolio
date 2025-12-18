import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "magnetic-button",
    name: "Magnetic Button",
    description: "A button that magnetically attracts to the cursor on hover",
    category: "Interactive" as const,
    tags: ["React", "Framer Motion", "TypeScript"],
    preview: "🧲",
    dependencies: ["framer-motion"],
    github: "https://github.com",
};

export const code = `"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className,
  strength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * strength;
    const y = (e.clientY - top - height / 2) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={cn("relative inline-block", className)}
    >
      {children}
    </motion.div>
  );
}`;

export const usage = `import { MagneticButton } from "@/components/shared/magnetic-button";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <MagneticButton strength={0.4}>
      <Button>Hover me!</Button>
    </MagneticButton>
  );
}`;

export const props: ComponentProp[] = [
    {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "The content to wrap with the magnetic effect",
    },
    {
        name: "className",
        type: "string",
        default: "-",
        description: "Additional CSS classes",
    },
    {
        name: "strength",
        type: "number",
        default: "0.3",
        description: "How strongly the element follows the cursor (0-1)",
    },
];
