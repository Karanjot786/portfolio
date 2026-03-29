import { IconType } from "react-icons";

// Site Configuration Types
export interface SiteConfig {
    name: string;
    title: string;
    tagline: string;
    description: string;
    url: string;
    ogImage: string;
    author: {
        name: string;
        email: string;
        avatar: string;
        bio: {
            short: string;
            long: string;
        };
        location: {
            city: string;
            country: string;
            timezone: string;
        };
    };
    social: {
        github: string;
        twitter: string;
        linkedin: string;
        email: string;
    };
    usernames: {
        github: string;
    };
    stats: {
        yearsOfExperience: number;
        projectsCompleted: number;
        githubContributions: number;
        linesOfCode: string;
    };
}

// SEO Configuration Types
export interface SEOConfig {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
    author: string;
    language: string;
    canonicalUrl: string;
    openGraph: {
        type: string;
        locale: string;
        siteName: string;
        images: {
            url: string;
            width: number;
            height: number;
            alt: string;
        }[];
    };
    twitter: {
        handle: string;
        site: string;
        cardType: string;
    };
    structuredData: {
        person: {
            name: string;
            jobTitle: string;
            url: string;
            sameAs: string[];
        };
    };
}

// Navigation Types
export interface NavLink {
    label: string;
    href: string;
    icon?: IconType;
}

export interface NavigationConfig {
    mainNav: NavLink[];
    mobileNav: NavLink[];
    footerNav: {
        sections: {
            title: string;
            links: NavLink[];
        }[];
    };
    social: {
        platform: string;
        href: string;
        icon: IconType;
    }[];
}

// Project Types
export interface TechStack {
    name: string;
    icon: IconType;
    color: string;
}

export interface Project {
    id: string;
    slug: string;
    title: string;
    description: string;
    longDescription: string;
    thumbnail: string;
    coverImage: string;
    screenshots: string[];
    ogImage?: string;
    featured: boolean;
    status: "active" | "completed" | "archived";
    startDate: string;
    endDate?: string;
    techStack: TechStack[];
    categories: string[];
    github?: string;
    liveUrl?: string;
    caseStudyUrl?: string;
    metrics?: {
        users?: string;
        performance?: string;
        coverage?: string;
    };
}

// Experience Types
export type ExperiencePositionIcon = "code" | "design" | "education" | "business" | "idea";

export interface Experience {
    id: string;
    company: string;
    companyUrl?: string;
    /** URL to a company logo image. Takes priority over companyIcon. */
    logo?: string;
    /** react-icons icon to display beside the company name (used when logo is not set). */
    companyIcon?: IconType;
    role: string;
    location: string;
    locationType: "remote" | "hybrid" | "onsite";
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
    highlights: string[];
    technologies: TechStack[];
    teamSize?: number;
    projectsCount?: number;
    positionIcon?: ExperiencePositionIcon;
    isExpanded?: boolean;
}

// Blog Post Types
export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    coverImage?: string;
    thumbnail?: string;
    ogImage?: string;
    author: {
        name: string;
        avatar: string;
        bio: string;
    };
    publishedAt: string;
    updatedAt?: string;
    readTime: string;
    tags: string[];
    categories: string[];
    featured: boolean;
    canonicalUrl?: string;
    series?: {
        name: string;
        order: number;
    };
    relatedPosts?: string[];
}

// Component Types
export interface ComponentProp {
    name: string;
    type: string;
    default: string;
    description: string;
    required?: boolean;
}

export interface UIComponent {
    slug: string;
    name: string;
    description: string;
    category: "Interactive" | "Animation" | "Cards" | "Forms";
    tags: string[];
    preview: string;
    demoUrl?: string;
    code: string;
    usage: string;
    dependencies: string[];
    props: ComponentProp[];
    github?: string;
    npmPackage?: string;
    a11yNotes?: string;
}

// Skills Types
export interface Skill {
    name: string;
    icon: IconType;
    color: string;
    proficiency?: number;
    yearsOfExperience?: number;
    featured?: boolean;
}

export interface SkillCategory {
    category: "Frontend" | "Backend" | "DevOps" | "Tools" | "Other";
    skills: Skill[];
}

// Theme Types
export interface ThemeConfig {
    colors: {
        primary: string;
        accent: string;
    };
    fonts: {
        heading: string;
        body: string;
        mono: string;
    };
    animations: {
        duration: {
            fast: string;
            normal: string;
            slow: string;
        };
        easing: {
            easeInOut: string;
            spring: string;
        };
    };
}

// Analytics Types (optional)
export interface AnalyticsConfig {
    googleAnalyticsId?: string;
    vercelAnalytics?: boolean;
    plausible?: {
        domain: string;
        enabled: boolean;
    };
}
