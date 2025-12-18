import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "glow-button",
    name: "Glow Button",
    description: "Button with pulsing glow effect on hover",
    category: "Interactive" as const,
    tags: ["React", "Tailwind"],
    preview: "💡",
    dependencies: [],
    github: "https://github.com",
};

export const code = `interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
}`;

export const usage = `import { GlowButton } from "@/components/ui/glow-button";

export function Example() {
  return (
    <GlowButton variant="primary">
      Click me
    </GlowButton>
  );
}`;

export const props: ComponentProp[] = [
    {
        name: "children",
        type: "ReactNode",
        default: "-",
        description: "Button content",
    },
    {
        name: "variant",
        type: '"primary" | "accent"',
        default: '"primary"',
        description: "Glow color variant",
    },
];
