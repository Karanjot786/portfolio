"use client";

import { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Github, Copy, Check, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { MagneticButton } from "@/components/shared/magnetic-button";

// Component data with code
const components: Record<string, {
  name: string;
  description: string;
  category: string;
  tags: string[];
  dependencies: string[];
  github: string;
  code: string;
  usage: string;
  props: { name: string; type: string; default: string; description: string }[];
}> = {
  "magnetic-button": {
    name: "Magnetic Button",
    description: "A button that magnetically attracts to the cursor on hover, creating an engaging interactive effect.",
    category: "Interactive",
    tags: ["React", "Framer Motion", "TypeScript"],
    dependencies: ["framer-motion"],
    github: "https://github.com",
    code: `"use client";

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
}`,
    usage: `import { MagneticButton } from "@/components/shared/magnetic-button";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <MagneticButton strength={0.4}>
      <Button>Hover me!</Button>
    </MagneticButton>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "The content to wrap with the magnetic effect" },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes" },
      { name: "strength", type: "number", default: "0.3", description: "How strongly the element follows the cursor (0-1)" },
    ],
  },
  "text-reveal": {
    name: "Text Reveal",
    description: "Animated text reveal with staggered letter or word animations that trigger on scroll or load.",
    category: "Animation",
    tags: ["React", "Framer Motion", "TypeScript"],
    dependencies: ["framer-motion"],
    github: "https://github.com",
    code: `"use client";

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
}`,
    usage: `import { TextReveal } from "@/components/shared/text-reveal";

export function Example() {
  return (
    <h1 className="text-4xl font-bold">
      <TextReveal text="Hello, World!" delay={0.2} />
    </h1>
  );
}`,
    props: [
      { name: "text", type: "string", default: "-", description: "The text to animate" },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes" },
      { name: "delay", type: "number", default: "0", description: "Delay before animation starts (seconds)" },
      { name: "once", type: "boolean", default: "true", description: "Whether to animate only once" },
    ],
  },
  "gradient-card": {
    name: "Gradient Card",
    description: "A card component with an animated gradient border that appears on hover.",
    category: "Cards",
    tags: ["React", "Tailwind"],
    dependencies: [],
    github: "https://github.com",
    code: `interface GradientCardProps {
  children: React.ReactNode;
  className?: string;
}

export function GradientCard({ children, className }: GradientCardProps) {
  return (
    <div className={\`group relative overflow-hidden rounded-xl \${className}\`}>
      {/* Gradient border */}
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
        <div className="gradient-border h-full w-full rounded-xl" />
      </div>
      
      {/* Content */}
      <div className="relative rounded-xl border border-border bg-card p-6 transition-all group-hover:border-transparent">
        {children}
      </div>
    </div>
  );
}

/* Add to globals.css */
.gradient-border::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: linear-gradient(135deg, #00ffff 0%, #7c3aed 50%, #f472b6 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}`,
    usage: `import { GradientCard } from "@/components/ui/gradient-card";

export function Example() {
  return (
    <GradientCard>
      <h3>Card Title</h3>
      <p>Card content goes here.</p>
    </GradientCard>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Card content" },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes" },
    ],
  },
  "scroll-reveal": {
    name: "Scroll Reveal",
    description: "A wrapper component that animates children into view when they enter the viewport.",
    category: "Animation",
    tags: ["React", "Framer Motion", "TypeScript"],
    dependencies: ["framer-motion"],
    github: "https://github.com",
    code: `"use client";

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
}`,
    usage: `import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function Example() {
  return (
    <ScrollReveal direction="up" delay={0.2}>
      <div className="card">
        Content that animates in when scrolled into view
      </div>
    </ScrollReveal>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Content to reveal" },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes" },
      { name: "delay", type: "number", default: "0", description: "Animation delay in seconds" },
      { name: "direction", type: '"up" | "down" | "left" | "right"', default: '"up"', description: "Direction to animate from" },
    ],
  },
  "glow-button": {
    name: "Glow Button",
    description: "A button with a pulsing glow effect that activates on hover.",
    category: "Interactive",
    tags: ["React", "Tailwind"],
    dependencies: [],
    github: "https://github.com",
    code: `interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "accent";
}

export function GlowButton({ 
  children, 
  variant = "primary",
  className,
  ...props 
}: GlowButtonProps) {
  const glowClass = variant === "primary" 
    ? "hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]"
    : "hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]";

  return (
    <button
      className={\`
        relative px-6 py-3 rounded-lg font-medium
        bg-primary text-primary-foreground
        transition-all duration-300
        \${glowClass}
        \${className}
      \`}
      {...props}
    >
      {children}
    </button>
  );
}`,
    usage: `import { GlowButton } from "@/components/ui/glow-button";

export function Example() {
  return (
    <GlowButton variant="primary">
      Click me
    </GlowButton>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Button content" },
      { name: "variant", type: '"primary" | "accent"', default: '"primary"', description: "Glow color variant" },
    ],
  },
  "tilt-card": {
    name: "3D Tilt Card",
    description: "A card that tilts based on mouse position, creating a 3D perspective effect.",
    category: "Interactive",
    tags: ["React", "Framer Motion", "TypeScript"],
    dependencies: ["framer-motion"],
    github: "https://github.com",
    code: `"use client";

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
}`,
    usage: `import { TiltCard } from "@/components/ui/tilt-card";

export function Example() {
  return (
    <TiltCard tiltAmount={15}>
      <div className="p-6 bg-card rounded-xl border">
        <h3>3D Card</h3>
        <p>Move your mouse around!</p>
      </div>
    </TiltCard>
  );
}`,
    props: [
      { name: "children", type: "ReactNode", default: "-", description: "Card content" },
      { name: "className", type: "string", default: "-", description: "Additional CSS classes" },
      { name: "tiltAmount", type: "number", default: "10", description: "Maximum tilt in degrees" },
    ],
  },
};

type Params = Promise<{ slug: string }>;

export default function ComponentPage({ params }: { params: Params }) {
  const { slug } = use(params);
  const component = components[slug];
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("preview");

  if (!component) {
    notFound();
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(component.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-5xl px-6">
        {/* Back link */}
        <Link
          href="/components"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Components
        </Link>

        {/* Header */}
        <header className="mt-8">
          {/* Category badge with animation */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Badge className="bg-primary/10 text-primary border-primary/50 transition-all hover:scale-110 cursor-default">
              {component.category}
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-4 text-headline"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {component.name}
          </motion.h1>

          <motion.p
            className="mt-4 text-body-lg text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {component.description}
          </motion.p>

          {/* Tags with staggered animation */}
          <div className="mt-6 flex flex-wrap gap-2">
            {component.tags.map((tag, index) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <Badge
                  variant="secondary"
                  className="bg-secondary/50 transition-all hover:scale-110 hover:bg-secondary cursor-default"
                >
                  {tag}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* Actions with enhanced animations */}
          <motion.div
            className="mt-8 flex gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button onClick={copyCode} className="relative overflow-hidden">
                <motion.div
                  className="flex items-center"
                  animate={copied ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {copied ? (
                    <>
                      <motion.div
                        initial={{ rotate: 0, scale: 0 }}
                        animate={{ rotate: 360, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <Check className="mr-2 h-4 w-4" />
                      </motion.div>
                      Copied!
                    </>
                  ) : (
                    <>
                      <motion.div whileHover={{ rotate: 15 }}>
                        <Copy className="mr-2 h-4 w-4" />
                      </motion.div>
                      Copy Code
                    </>
                  )}
                </motion.div>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="outline" asChild>
                <a
                  href={component.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center"
                >
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <Github className="mr-2 h-4 w-4" />
                  </motion.div>
                  View Source
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </header>

        <Separator className="my-12" />

        {/* Preview / Code Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="mt-6">
            <div className="min-h-[300px] rounded-xl border border-border bg-card/50 p-8">
              <div className="flex items-center justify-center">
                {slug === "magnetic-button" && (
                  <MagneticButton strength={0.4}>
                    <Button size="lg" className="bg-primary text-primary-foreground hover:glow">
                      Hover & Move Around
                    </Button>
                  </MagneticButton>
                )}
                {slug === "text-reveal" && (
                  <div className="text-center">
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-4xl font-bold"
                    >
                      Hello, World!
                    </motion.h2>
                    <p className="mt-4 text-muted-foreground">
                      The text animates in on page load
                    </p>
                  </div>
                )}
                {slug === "gradient-card" && (
                  <div className="group relative overflow-hidden rounded-xl">
                    <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="gradient-border h-full w-full rounded-xl" />
                    </div>
                    <div className="relative rounded-xl border border-border bg-card p-6 transition-all group-hover:border-transparent">
                      <h3 className="text-lg font-semibold">Gradient Card</h3>
                      <p className="mt-2 text-muted-foreground">
                        Hover to see the gradient border
                      </p>
                    </div>
                  </div>
                )}
                {slug === "scroll-reveal" && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-semibold">Scroll Reveal</h3>
                    <p className="mt-2 text-muted-foreground">
                      This content animates in when scrolled into view
                    </p>
                  </motion.div>
                )}
                {slug === "glow-button" && (
                  <Button className="bg-primary text-primary-foreground transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                    Hover for Glow
                  </Button>
                )}
                {slug === "tilt-card" && (
                  <motion.div
                    className="cursor-pointer rounded-xl border border-border bg-card p-8"
                    whileHover={{ scale: 1.02 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <h3 className="text-lg font-semibold">3D Tilt Card</h3>
                    <p className="mt-2 text-muted-foreground">
                      Move your mouse to see the tilt effect
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="code" className="mt-6">
            <div className="relative rounded-xl border border-border bg-[#0d0d0d]">
              <div className="flex items-center justify-between border-b border-border px-4 py-2">
                <span className="text-sm text-muted-foreground">
                  {component.name.toLowerCase().replace(/ /g, "-")}.tsx
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyCode}
                  className="h-8"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <pre className="max-h-[500px] overflow-auto p-4">
                <code className="text-sm text-foreground font-mono">
                  {component.code}
                </code>
              </pre>
            </div>
          </TabsContent>

          <TabsContent value="usage" className="mt-6">
            <div className="rounded-xl border border-border bg-[#0d0d0d]">
              <div className="border-b border-border px-4 py-2">
                <span className="text-sm text-muted-foreground">Example</span>
              </div>
              <pre className="p-4">
                <code className="text-sm text-foreground font-mono">
                  {component.usage}
                </code>
              </pre>
            </div>
          </TabsContent>
        </Tabs>

        {/* Installation */}
        {component.dependencies.length > 0 && (
          <section className="mt-12">
            <h2 className="text-title">Installation</h2>
            <p className="mt-4 text-muted-foreground">
              This component requires the following dependencies:
            </p>
            <div className="mt-4 rounded-xl border border-border bg-[#0d0d0d] p-4">
              <code className="text-sm text-foreground font-mono">
                npm install {component.dependencies.join(" ")}
              </code>
            </div>
          </section>
        )}

        {/* Props API */}
        <section className="mt-12">
          <h2 className="text-title">Props</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Prop
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Default
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {component.props.map((prop) => (
                  <tr key={prop.name} className="border-b border-border/50">
                    <td className="py-3 font-mono text-sm text-primary">
                      {prop.name}
                    </td>
                    <td className="py-3 font-mono text-sm text-muted-foreground">
                      {prop.type}
                    </td>
                    <td className="py-3 font-mono text-sm text-muted-foreground">
                      {prop.default}
                    </td>
                    <td className="py-3 text-sm text-muted-foreground">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Navigation */}
        <div className="flex justify-between">
          <Link
            href="/components"
            className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            All Components
          </Link>
        </div>
      </div>
    </div>
  );
}
