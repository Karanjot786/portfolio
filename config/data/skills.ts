import { SkillCategory } from "@/types/config";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiNodedotjs,
    SiPython,
    SiPostgresql,
    SiMongodb,
    SiDocker,
    SiGraphql,
    SiTailwindcss,
    SiGit,
    SiFastapi,
    SiTensorflow,
    SiRedis,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export const skillsData: SkillCategory[] = [
    {
        category: "Frontend",
        skills: [
            {
                name: "React",
                icon: SiReact,
                color: "#61DAFB",
                proficiency: 95,
                yearsOfExperience: 5,
                featured: true,
            },
            {
                name: "Next.js",
                icon: SiNextdotjs,
                color: "#ffffff",
                proficiency: 90,
                yearsOfExperience: 3,
                featured: true,
            },
            {
                name: "TypeScript",
                icon: SiTypescript,
                color: "#3178C6",
                proficiency: 90,
                yearsOfExperience: 4,
                featured: true,
            },
            {
                name: "Tailwind",
                icon: SiTailwindcss,
                color: "#06B6D4",
                proficiency: 85,
                yearsOfExperience: 3,
                featured: true,
            },
        ],
    },
    {
        category: "Backend",
        skills: [
            {
                name: "Node.js",
                icon: SiNodedotjs,
                color: "#339933",
                proficiency: 85,
                yearsOfExperience: 4,
                featured: true,
            },
            {
                name: "Python",
                icon: SiPython,
                color: "#3776AB",
                proficiency: 80,
                yearsOfExperience: 3,
                featured: true,
            },
            {
                name: "GraphQL",
                icon: SiGraphql,
                color: "#E10098",
                proficiency: 75,
                yearsOfExperience: 2,
            },
            {
                name: "FastAPI",
                icon: SiFastapi,
                color: "#009688",
                proficiency: 70,
                yearsOfExperience: 2,
            },
        ],
    },
    {
        category: "DevOps",
        skills: [
            {
                name: "Docker",
                icon: SiDocker,
                color: "#2496ED",
                proficiency: 75,
                yearsOfExperience: 3,
            },
            {
                name: "AWS",
                icon: FaAws,
                color: "#FF9900",
                proficiency: 70,
                yearsOfExperience: 2,
            },
            {
                name: "Git",
                icon: SiGit,
                color: "#F05032",
                proficiency: 90,
                yearsOfExperience: 5,
            },
        ],
    },
    {
        category: "Tools",
        skills: [
            {
                name: "PostgreSQL",
                icon: SiPostgresql,
                color: "#4169E1",
                proficiency: 80,
                yearsOfExperience: 4,
            },
            {
                name: "MongoDB",
                icon: SiMongodb,
                color: "#47A248",
                proficiency: 75,
                yearsOfExperience: 3,
            },
            {
                name: "Redis",
                icon: SiRedis,
                color: "#DC382D",
                proficiency: 70,
                yearsOfExperience: 2,
            },
        ],
    },
];

// Helper to get featured skills for hero section
export const getFeaturedSkills = () => {
    return skillsData
        .flatMap((category) => category.skills)
        .filter((skill) => skill.featured);
};

// Helper to get all skills
export const getAllSkills = () => {
    return skillsData.flatMap((category) => category.skills);
};

// Helper to get skills by category
export const getSkillsByCategory = (category: string) => {
    return skillsData.find((cat) => cat.category === category)?.skills || [];
};
