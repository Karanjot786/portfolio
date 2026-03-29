export type RegistryItemFileType = "registry:component";

export interface RegistryItemFile {
    path: string;
    type: RegistryItemFileType;
}

export interface RegistryItem {
    name: string;
    title: string;
    description?: string;
    author?: string;
    type: "registry:component";
    dependencies?: string[];
    registryDependencies?: string[];
    files: RegistryItemFile[];
    docs?: string;
}

export interface RegistryDefinition {
    name: string;
    homepage: string;
    items: RegistryItem[];
}

const registryHomepage = `${process.env.NEXT_PUBLIC_SITE_URL || "https://karanjot.co.in"}/components`;
const author = `${process.env.REGISTRY_AUTHOR_NAME || "Karanjot Singh"} <${process.env.REGISTRY_AUTHOR_EMAIL || "karanjot@genzcareer.in"}>`;
const registryName = "karanjot";
const docsBase = registryHomepage;

export const registryItems: RegistryItem[] = [
    {
        name: "magnetic-button",
        title: "Magnetic Button",
        description: "A button wrapper that subtly follows cursor movement.",
        author,
        type: "registry:component",
        dependencies: ["framer-motion"],
        files: [
            {
                path: "magnetic-button/magnetic-button.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/magnetic-button`,
    },
    {
        name: "text-reveal",
        title: "Text Reveal",
        description: "Staggered reveal animation for words and headlines.",
        author,
        type: "registry:component",
        dependencies: ["framer-motion"],
        files: [
            {
                path: "text-reveal/text-reveal.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/text-reveal`,
    },
    {
        name: "scroll-reveal",
        title: "Scroll Reveal",
        description: "Viewport-based entrance animations for sections and cards.",
        author,
        type: "registry:component",
        dependencies: ["framer-motion"],
        files: [
            {
                path: "scroll-reveal/scroll-reveal.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/scroll-reveal`,
    },
    {
        name: "gradient-card",
        title: "Gradient Card",
        description: "Card with animated gradient border on hover.",
        author,
        type: "registry:component",
        files: [
            {
                path: "gradient-card/gradient-card.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/gradient-card`,
    },
    {
        name: "glow-button",
        title: "Glow Button",
        description: "Call-to-action button with configurable glow behavior.",
        author,
        type: "registry:component",
        files: [
            {
                path: "glow-button/glow-button.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/glow-button`,
    },
    {
        name: "tilt-card",
        title: "3D Tilt Card",
        description: "Interactive tilt card reacting to cursor position.",
        author,
        type: "registry:component",
        dependencies: ["framer-motion"],
        files: [
            {
                path: "tilt-card/tilt-card.tsx",
                type: "registry:component",
            },
        ],
        docs: `${docsBase}/tilt-card`,
    },
];

export const registry: RegistryDefinition = {
    name: registryName,
    homepage: registryHomepage,
    items: registryItems,
};

export const registryComponentNames = registryItems
    .map((item) => item.name)
    .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
