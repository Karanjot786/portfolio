import { Experience } from "@/types/config";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiNodedotjs,
    SiPython,
    SiPostgresql,
    SiTailwindcss,
    SiDocker,
    SiAmazon,
    SiGraphql,
    SiMongodb,
    SiRedis,
    SiGit,
} from "react-icons/si";

export const experienceData: Experience[] = [
    {
        id: "1",
        company: "Tech Innovations Inc.",
        companyUrl: "https://techinnovations.com",
        role: "Senior Full Stack Developer",
        location: "San Francisco, CA",
        locationType: "hybrid",
        startDate: "2022-01",
        current: true,
        description:
            "Leading development of scalable web applications and mentoring junior developers.",
        highlights: [
            "Led a team of 5 developers to deliver a high-traffic e-commerce platform",
            "Improved application performance by 40% through code optimization",
            "Implemented CI/CD pipelines reducing deployment time by 60%",
            "Mentored 3 junior developers, helping them advance to mid-level positions",
        ],
        technologies: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
            { name: "AWS", icon: SiAmazon, color: "#FF9900" },
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
        ],
        teamSize: 5,
        projectsCount: 8,
    },
    {
        id: "2",
        company: "Digital Solutions Ltd.",
        companyUrl: "https://digitalsolutions.com",
        role: "Full Stack Developer",
        location: "Remote",
        locationType: "remote",
        startDate: "2020-03",
        endDate: "2021-12",
        current: false,
        description:
            "Developed and maintained multiple client-facing web applications.",
        highlights: [
            "Built 10+ client projects from conception to deployment",
            "Reduced bug reports by 30% through comprehensive testing",
            "Collaborated with design team to create pixel-perfect UIs",
            "Optimized database queries reducing load times by 50%",
        ],
        technologies: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
            { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
        ],
        teamSize: 8,
        projectsCount: 12,
    },
    {
        id: "3",
        company: "StartupXYZ",
        companyUrl: "https://startupxyz.com",
        role: "Frontend Developer",
        location: "New York, NY",
        locationType: "onsite",
        startDate: "2018-06",
        endDate: "2020-02",
        current: false,
        description:
            "Focused on building responsive and accessible user interfaces.",
        highlights: [
            "Developed the company's design system used across 5 products",
            "Improved accessibility score from 65% to 95%",
            "Reduced page load time by 40% through performance optimization",
            "Contributed to open-source component library with 1K+ stars",
        ],
        technologies: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Redis", icon: SiRedis, color: "#DC382D" },
            { name: "Git", icon: SiGit, color: "#F05032" },
        ],
        teamSize: 4,
        projectsCount: 6,
    },
];

// Helper functions
export const getCurrentExperience = () => {
    return experienceData.find((exp) => exp.current);
};

export const getAllExperience = () => {
    return experienceData.sort((a, b) => {
        // Sort by current first, then by start date
        if (a.current) return -1;
        if (b.current) return 1;
        return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
    });
};

export const getTotalYearsOfExperience = () => {
    const totalMonths = experienceData.reduce((acc, exp) => {
        const start = new Date(exp.startDate);
        const end = exp.current ? new Date() : new Date(exp.endDate!);
        const months =
            (end.getFullYear() - start.getFullYear()) * 12 +
            (end.getMonth() - start.getMonth());
        return acc + months;
    }, 0);
    return Math.floor(totalMonths / 12);
};
