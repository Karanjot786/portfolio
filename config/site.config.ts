import { SiteConfig } from "@/types/config";

export const siteConfig: SiteConfig = {
    name: "Portfolio",
    title: "Your Name - Full Stack Developer",
    tagline: "Building exceptional digital experiences",
    description:
        "Full Stack Developer specializing in React, Next.js, and TypeScript. Creating scalable, accessible, and performant web applications.",
    url: "https://yoursite.com",
    ogImage: "/images/og/og-default.jpg",

    author: {
        name: "Your Name",
        email: "your.email@example.com",
        avatar: "/images/avatar.jpg",
        bio: {
            short: "Full Stack Developer passionate about creating exceptional digital experiences.",
            long: "I'm a Full Stack Developer with a passion for building products that make a difference. With over 5 years of experience in web development, I specialize in creating scalable, accessible, and performant applications. My journey in tech started with curiosity about how websites work, and it has evolved into a career where I get to architect complex systems and contribute to the open-source community.",
        },
        location: {
            city: "Your City",
            country: "Your Country",
            timezone: "UTC+0",
        },
    },

    social: {
        github: "https://github.com/yourusername",
        twitter: "https://twitter.com/yourusername",
        linkedin: "https://linkedin.com/in/yourusername",
        email: "your.email@example.com",
    },

    stats: {
        yearsOfExperience: 5,
        projectsCompleted: 50,
        githubContributions: 30,
        linesOfCode: "10K+",
    },
};
