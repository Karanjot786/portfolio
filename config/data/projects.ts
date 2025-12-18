import { Project } from "@/types/config";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiNodedotjs,
    SiPython,
    SiPostgresql,
    SiTailwindcss,
    SiMongodb,
} from "react-icons/si";

export const projectsData: Project[] = [
    {
        id: "1",
        slug: "ecommerce-platform",
        title: "E-Commerce Platform",
        description: "A full-featured e-commerce platform with real-time inventory management",
        longDescription:
            "Built a comprehensive e-commerce platform featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard. Implemented advanced search and filtering, personalized recommendations, and mobile-first responsive design.",
        thumbnail: "/images/projects/ecommerce-thumbnail.jpg",
        coverImage: "/images/projects/ecommerce-cover.jpg",
        screenshots: [
            "/images/projects/ecommerce-screenshot-1.jpg",
            "/images/projects/ecommerce-screenshot-2.jpg",
        ],
        featured: true,
        status: "completed",
        startDate: "2023-06",
        endDate: "2024-01",
        techStack: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        ],
        categories: ["Web", "E-Commerce"],
        github: "https://github.com/yourusername/ecommerce-platform",
        liveUrl: "https://ecommerce-demo.com",
        metrics: {
            users: "10K+",
            performance: "95/100",
            coverage: "85%",
        },
    },
    {
        id: "2",
        slug: "ai-content-generator",
        title: "AI Content Generator",
        description: "AI-powered content generation tool for marketing and social media",
        longDescription:
            "Developed an AI-powered content generation platform that helps marketers create compelling copy for various channels. Features include tone customization, SEO optimization, and multi-language support.",
        thumbnail: "/images/projects/ai-generator-thumbnail.jpg",
        coverImage: "/images/projects/ai-generator-cover.jpg",
        screenshots: [],
        featured: true,
        status: "active",
        startDate: "2024-01",
        techStack: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        ],
        categories: ["Web", "AI/ML"],
        github: "https://github.com/yourusername/ai-content-generator",
        liveUrl: "https://ai-content-demo.com",
    },
    {
        id: "3",
        slug: "task-management-app",
        title: "Task Management App",
        description: "Collaborative task management tool with real-time updates",
        longDescription:
            "Created a modern task management application with real-time collaboration features, drag-and-drop interfaces, and advanced filtering. Supports team workflows and integrations with popular tools.",
        thumbnail: "/images/projects/task-app-thumbnail.jpg",
        coverImage: "/images/projects/task-app-cover.jpg",
        screenshots: [],
        featured: false,
        status: "completed",
        startDate: "2023-03",
        endDate: "2023-08",
        techStack: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        ],
        categories: ["Web", "Productivity"],
        github: "https://github.com/yourusername/task-management",
        liveUrl: "https://tasks-demo.com",
    },
    {
        id: "4",
        slug: "portfolio-builder",
        title: "Portfolio Builder",
        description: "No-code portfolio builder for developers and designers",
        longDescription:
            "Built a drag-and-drop portfolio builder that enables developers and designers to create stunning portfolios without coding. Features include custom domains, analytics, and SEO optimization.",
        thumbnail: "/images/projects/portfolio-builder-thumbnail.jpg",
        coverImage: "/images/projects/portfolio-builder-cover.jpg",
        screenshots: [],
        featured: false,
        status: "completed",
        startDate: "2022-10",
        endDate: "2023-02",
        techStack: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
        ],
        categories: ["Web", "Tools"],
        github: "https://github.com/yourusername/portfolio-builder",
    },
];

// Helper functions
export const getFeaturedProjects = () => {
    return projectsData.filter((project) => project.featured);
};

export const getProjectBySlug = (slug: string) => {
    return projectsData.find((project) => project.slug === slug);
};

export const getProjectsByCategory = (category: string) => {
    return projectsData.filter((project) =>
        project.categories.includes(category)
    );
};
