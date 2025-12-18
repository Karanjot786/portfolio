import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "tilt-card",
    name: "3D Tilt Card",
    description: "Card that tilts based on mouse position with 3D effect",
    category: "Interactive" as const,
    tags: ["React", "Framer Motion", "TypeScript"],
    preview: "🎴",
    dependencies: ["framer-motion"],
    github: "https://github.com",
};

export const code = `"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
}

export function TiltCard({ 
  children, 
  className,
  tiltAmount = 10,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    ref.current.style.transform = \`
      perspective(1000px) 
      rotateY(\${x * tiltAmount}deg) 
      rotateX(\${-y * tiltAmount}deg)
    \`;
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
      className={\`transition-transform duration-200 \${className}\`}
      whileHover={{ scale: 1.02 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
}`;

export const usage = `import { TiltCard } from "@/components/ui/tilt-card";

export function Example() {
  return (
    <TiltCard tiltAmount={15}>
      <div className="p-6 bg-card rounded-xl border">
        <h3>3D Card</h3>
        <p>Move your mouse around!</p>
      </div>
    </TiltCard>
  );
}`;

export const props: ComponentProp[] = [
    {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Card content",
    },
    {
        name: "className",
        type: "string",
        default: "-",
        description: "Additional CSS classes",
    },
    {
        name: "tiltAmount",
        type: "number",
        default: "10",
        description: "Maximum tilt in degrees",
    },
];
