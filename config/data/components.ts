import { UIComponent } from "@/types/config";
import * as magneticButton from "@/components/showcase/magnetic-button";
import * as textReveal from "@/components/showcase/text-reveal";
import * as gradientCard from "@/components/showcase/gradient-card";
import * as scrollReveal from "@/components/showcase/scroll-reveal";
import * as glowButton from "@/components/showcase/glow-button";
import * as tiltCard from "@/components/showcase/tilt-card";

// Build component objects from showcase files
const buildComponent = (showcase: {
    meta: any;
    code: string;
    usage: string;
    props: any[];
}): UIComponent => ({
    ...showcase.meta,
    code: showcase.code,
    usage: showcase.usage,
    props: showcase.props,
});

// Components registry - auto-collected from showcase files
export const componentsData: UIComponent[] = [
    buildComponent(magneticButton),
    buildComponent(textReveal),
    buildComponent(gradientCard),
    buildComponent(scrollReveal),
    buildComponent(glowButton),
    buildComponent(tiltCard),
];

// Helper functions for easy data access
// =====================================

/**
 * Get all components
 */
export const getAllComponents = () => componentsData;

/**
 * Get a component by its slug
 */
export const getComponentBySlug = (slug: string) => {
    return componentsData.find((component) => component.slug === slug);
};

/**
 * Get components by category
 */
export const getComponentsByCategory = (category: string) => {
    return componentsData.filter((component) => component.category === category);
};

/**
 * Get all unique categories from components
 */
export const getAllCategories = () => {
    return Array.from(new Set(componentsData.map((c) => c.category))).sort();
};

/**
 * Search components by name or description
 */
export const searchComponents = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return componentsData.filter(
        (component) =>
            component.name.toLowerCase().includes(lowerQuery) ||
            component.description.toLowerCase().includes(lowerQuery) ||
            component.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
};

/**
 * Get components that have framer-motion as a dependency
 */
export const getAnimatedComponents = () => {
    return componentsData.filter((component) =>
        component.dependencies.includes("framer-motion")
    );
};
