import { Experience } from "@/types/config";
import {
    SiNextdotjs,
    SiJavascript,
    SiPython,
    SiDocker,
    SiDjango,
    SiDigitalocean,
    SiGit,
    SiGithub,
    SiKubernetes,
    SiC,
    SiGnubash,
    SiGooglescholar,
} from "react-icons/si";
import { FaAws, FaRocket, FaNewspaper, FaCode, FaServer } from "react-icons/fa";

export const experienceData: Experience[] = [
    {
        id: "1",
        company: "GenZCareer",
        companyUrl: "",
        companyIcon: FaRocket,
        role: "Founder & CEO",
        location: "Ludhiana, Punjab, India",
        locationType: "onsite",
        startDate: "2025-01",
        current: true,
        positionIcon: "idea",
        isExpanded: true,
        description:
            "Started GenZCareer to make job search less painful for Gen Z. Built the product from zero.",
        highlights: [
            "Built and launched an AI-driven platform for youth employment.",
            "Shipped the MVP in under 3 months: web scraper, AI recommendation engine, and resume builder.",
            "Owned product strategy and user experience from day one.",
            "Ran product, architecture, user acquisition, and investor conversations.",
        ],
        technologies: [
            { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
            { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "AWS", icon: FaAws, color: "#FF9900" },
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
        ],
        teamSize: undefined,
        projectsCount: 1,
    },
    {
        id: "2",
        company: "Global Alliance for Genomics and Health (GA4GH)",
        companyUrl: "",
        companyIcon: SiGooglescholar,
        role: "Google Summer of Code 2024 Contributor",
        location: "Remote",
        locationType: "remote",
        startDate: "2024-05",
        endDate: "2024-11",
        current: false,
        positionIcon: "code",
        description:
            "Built CrateGen during GSoC 2024. Translated GA4GH API schemas to RO-Crate profiles.",
        highlights: [
            "Translated GA4GH API schemas to RO-Crate profiles, cutting data exchange friction by ~40%.",
            "Wrote a Python library for schema translation that made GA4GH data more accessible.",
            "Worked with 2 international mentors, fully remote. Delivered milestones ahead of schedule.",
            "Applied FAIR data principles throughout the project.",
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
        companyIcon: FaCode,
        role: "Open Source Contributor",
        location: "Remote",
        locationType: "remote",
        startDate: "2023-04",
        current: true,
        positionIcon: "code",
        description:
            "Open-source contributor since April 2023. Worked on cloud infrastructure and data tooling for scientific research.",
        highlights: [
            "Worked on cloud infrastructure with Docker and AWS.",
            "Improved data converters for smoother integration and faster processing.",
            "Helped onboard new contributors and reviewed pull requests.",
            "Contributed to CrateGen for reproducibility in scientific research.",
        ],
        technologies: [
            { name: "Docker", icon: SiDocker, color: "#2496ED" },
            { name: "AWS", icon: FaAws, color: "#FF9900" },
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
        companyIcon: FaServer,
        role: "Back-End Developer",
        location: "Punjab, India",
        locationType: "onsite",
        startDate: "2023-02",
        endDate: "2023-05",
        current: false,
        positionIcon: "code",
        description:
            "Wrote backend services and REST APIs. Focused on performance.",
        highlights: [
            "Built RESTful APIs with C and Docker.",
            "Reduced load times by optimizing database queries and server-side logic.",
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
        companyIcon: FaNewspaper,
        role: "Founder & Author",
        location: "Ludhiana, Punjab, India",
        locationType: "onsite",
        startDate: "2024-07",
        current: true,
        positionIcon: "idea",
        description:
            "Started a daily book-summary newsletter. Grew it to 10,000+ subscribers.",
        highlights: [
            "Grew to 10,000 subscribers.",
            "Sent 550K emails in 90 days.",
            "Readers used 1-minute summaries as a starting point for full books.",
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
    const toMonthIndex = (date: string) => {
        const [year, month = "1"] = date.split("-");
        return Number(year) * 12 + (Number(month) - 1);
    };

    return [...experienceData].sort((a, b) => {
        // Sort current roles first, then by start date (desc), then by id for stability
        if (a.current !== b.current) return a.current ? -1 : 1;

        const startDiff = toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
        if (startDiff !== 0) return startDiff;

        return a.id.localeCompare(b.id);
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
