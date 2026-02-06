import { Experience } from "@/types/config";
import {
    SiNextdotjs,
    SiJavascript,
    SiPython,
    SiAmazon,
    SiDocker,
    SiDjango,
    SiDigitalocean,
    SiGit,
    SiGithub,
    SiKubernetes,
    SiC,
    SiGnubash,
} from "react-icons/si";

export const experienceData: Experience[] = [
    {
        id: "1",
        company: "GenZCareer",
        companyUrl: "",
        role: "Founder & CEO",
        location: "Ludhiana, Punjab, India",
        locationType: "onsite",
        startDate: "2025-01",
        current: true,
        description:
            "Founded GenZCareer to simplify and personalize the job search process for Gen Z with an AI-driven platform.",
        highlights: [
            "Conceptualized and launched an AI-driven platform to address youth unemployment challenges.",
            "Built an MVP in under ~3 months, integrating a web scraper, AI recommendation engine, and beta resume builder.",
            "Led MVP launch by owning product strategy and user experience design.",
            "Coordinated product strategy, technical architecture, user acquisition, and investor outreach.",
        ],
        technologies: [
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "AWS", icon: SiAmazon, color: "#FF9900" },
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
        ],
        teamSize: undefined,
        projectsCount: 1,
    },
    {
        id: "2",
        company: "Global Alliance for Genomics and Health (GA4GH)",
        companyUrl: "",
        role: "Google Summer of Code 2024 Contributor",
        location: "Remote",
        locationType: "remote",
        startDate: "2024-05",
        endDate: "2024-11",
        current: false,
        description:
            "Worked on schema translation and interoperability work related to GA4GH APIs and RO-Crate profiles during GSoC 2024.",
        highlights: [
            "Analyzed and translated GA4GH API schemas to RO-Crate profiles, improving data exchange workflows (stated 40%).",
            "Developed a Python library to translate the GA4GH API schema, improving data accessibility.",
            "Collaborated with 2 international mentors in a fully remote environment and delivered milestones ahead of schedule (as stated).",
            "Applied FAIR data principles (as stated in resume).",
        ],
        technologies: [
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "Django", icon: SiDjango, color: "#092E20" },
            { name: "DigitalOcean", icon: SiDigitalocean, color: "#0080FF" },
            { name: "Git", icon: SiGit, color: "#F05032" },
        ],
        teamSize: 3,
        projectsCount: 1,
    },
    {
        id: "3",
        company: "ELIXIR Cloud AAI",
        companyUrl: "",
        role: "Open Source Contributor",
        location: "Remote",
        locationType: "remote",
        startDate: "2023-04",
        current: true,
        description:
            "Contributed to open-source work focused on cloud infrastructure and data interoperability in scientific research.",
        highlights: [
            "Contributed to cloud infrastructure work using Docker and AWS, improving reliability and scalability (as stated).",
            "Enhanced converters for smoother data integration and improved processing efficiency (as stated).",
            "Helped new contributors navigate the codebase and participated in code reviews/discussions (as stated).",
            "Contributed to the CrateGen project related to reproducibility in scientific research (as stated).",
        ],
        technologies: [
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
            { name: "AWS", icon: SiAmazon, color: "#FF9900" },
            { name: "GitHub", icon: SiGithub, color: "#ffffff" },
            { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
        ],
        teamSize: undefined,
        projectsCount: undefined,
    },
    {
        id: "4",
        company: "Great Developers",
        companyUrl: "",
        role: "Back-End Developer",
        location: "Punjab, India",
        locationType: "onsite",
        startDate: "2023-02",
        endDate: "2023-05",
        current: false,
        description:
            "Built backend services and REST APIs and improved server-side performance for web applications.",
        highlights: [
            "Engineered RESTful APIs using C and Docker, improving application performance and reliability (as stated).",
            "Optimized database queries and server-side logic using Bash and Git to reduce load times (as stated).",
        ],
        technologies: [
            { name: "C", icon: SiC, color: "#A8B9CC" },
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
            { name: "Bash", icon: SiGnubash, color: "#4EAA25" },
            { name: "Git", icon: SiGit, color: "#F05032" },
        ],
        teamSize: undefined,
        projectsCount: undefined,
    },
    {
        id: "5",
        company: "1MinSummary Newsletter",
        companyUrl: "",
        role: "Founder & Author",
        location: "Ludhiana, Punjab, India",
        locationType: "onsite",
        startDate: "2025-09",
        current: true,
        description:
            "Created and scaled a daily book-summary newsletter focused on short, actionable learning.",
        highlights: [
            "Scaled to 10,000 subscribers (as stated).",
            "Sent 550K emails in 90 days (as stated).",
            "Encouraged readers to explore full-length books after quick 1-minute summaries (as stated).",
        ],
        technologies: [],
        teamSize: undefined,
        projectsCount: 1,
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
