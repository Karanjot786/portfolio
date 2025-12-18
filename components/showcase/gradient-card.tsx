import { ComponentProp } from "@/types/config";

export const meta = {
    slug: "gradient-card",
    name: "Gradient Card",
    description: "Card with animated gradient border on hover",
    category: "Cards" as const,
    tags: ["React", "Tailwind"],
    preview: "🌈",
    dependencies: [],
    github: "https://github.com",
};

export const code = `interface GradientCardProps {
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
}`;

export const usage = `import { GradientCard } from "@/components/ui/gradient-card";

export function Example() {
  return (
    <GradientCard>
      <h3>Card Title</h3>
      <p>Card content goes here.</p>
    </GradientCard>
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
];
