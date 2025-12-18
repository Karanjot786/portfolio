import { ThemeConfig } from "@/types/config";

export const themeConfig: ThemeConfig = {
    colors: {
        primary: "#00ffff", // Cyan
        accent: "#7c3aed", // Purple
    },

    fonts: {
        heading: "var(--font-syne)",
        body: "var(--font-space-grotesk)",
        mono: "var(--font-jetbrains-mono)",
    },

    animations: {
        duration: {
            fast: "150ms",
            normal: "300ms",
            slow: "500ms",
        },
        easing: {
            easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
            spring: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
    },
};
