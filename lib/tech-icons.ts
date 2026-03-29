import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiNodedotjs,
    SiPython,
    SiPostgresql,
    SiTailwindcss,
    SiMongodb,
    SiDjango,
    SiDigitalocean,
    SiGit,
    SiGithub,
    SiOpencv,
    SiPandas,
    SiPlotly,
    SiJavascript,
    SiDocker,
    SiPrisma,
    SiRedis,
    SiVercel,
    SiStripe,
    SiFastapi,
    SiApachekafka,
    SiScrapy,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { IconType } from "react-icons";

export interface TechIcon {
    icon: IconType;
    color: string;
}

/**
 * Tech stack icon mapping
 * Contributors: Add new technologies here
 */
export const techIcons: Record<string, TechIcon> = {
    // JavaScript/TypeScript ecosystem
    "React": { icon: SiReact, color: "#61DAFB" },
    "Next.js": { icon: SiNextdotjs, color: "#ffffff" },
    "TypeScript": { icon: SiTypescript, color: "#3178C6" },
    "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
    "Node.js": { icon: SiNodedotjs, color: "#339933" },

    // Python ecosystem
    "Python": { icon: SiPython, color: "#3776AB" },
    "Django": { icon: SiDjango, color: "#092E20" },
    "FastAPI": { icon: SiFastapi, color: "#009688" },
    "Pandas": { icon: SiPandas, color: "#150458" },
    "Matplotlib": { icon: SiPlotly, color: "#3F4F75" },
    "OpenCV": { icon: SiOpencv, color: "#5C3EE8" },
    "Scrapy": { icon: SiScrapy, color: "#60A839" },

    // Databases
    "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
    "MongoDB": { icon: SiMongodb, color: "#47A248" },
    "Redis": { icon: SiRedis, color: "#DC382D" },
    "Prisma": { icon: SiPrisma, color: "#2D3748" },

    // Styling
    "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },

    // DevOps & Cloud
    "Docker": { icon: SiDocker, color: "#2496ED" },
    "AWS": { icon: FaAws, color: "#FF9900" },
    "DigitalOcean": { icon: SiDigitalocean, color: "#0080FF" },
    "Vercel": { icon: SiVercel, color: "#ffffff" },
    "Kafka": { icon: SiApachekafka, color: "#231F20" },

    // Tools & Services
    "Git": { icon: SiGit, color: "#F05032" },
    "GitHub": { icon: SiGithub, color: "#ffffff" },
    "Stripe": { icon: SiStripe, color: "#635BFF" },
};

/**
 * Get tech icon by name with fallback
 */
export function getTechIcon(name: string): TechIcon | null {
    return techIcons[name] || null;
}

/**
 * Get multiple tech icons from an array of names
 */
export function getTechIcons(names: string[]): Array<{ name: string } & TechIcon> {
    return names
        .map((name) => {
            const tech = techIcons[name];
            if (tech) {
                return { name, ...tech };
            }
            return null;
        })
        .filter((tech): tech is { name: string } & TechIcon => tech !== null);
}
