import { SEOConfig } from "@/types/config";

export const seoConfig: SEOConfig = {
    defaultTitle: "Your Name - Full Stack Developer",
    titleTemplate: "%s | Your Name",
    defaultDescription:
        "Full Stack Developer specializing in React, Next.js, and TypeScript. Creating scalable, accessible, and performant web applications.",
    keywords: [
        "Full Stack Developer",
        "React Developer",
        "Next.js",
        "TypeScript",
        "Web Development",
        "Frontend Development",
        "Backend Development",
        "Software Engineer",
    ],
    author: "Your Name",
    language: "en",
    canonicalUrl: "https://yoursite.com",

    openGraph: {
        type: "website",
        locale: "en_US",
        siteName: "Your Name Portfolio",
        images: [
            {
                url: "https://yoursite.com/images/og/og-default.jpg",
                width: 1200,
                height: 630,
                alt: "Your Name - Full Stack Developer",
            },
        ],
    },

    twitter: {
        handle: "@yourusername",
        site: "@yourusername",
        cardType: "summary_large_image",
    },

    structuredData: {
        person: {
            name: "Your Name",
            jobTitle: "Full Stack Developer",
            url: "https://yoursite.com",
            sameAs: [
                "https://github.com/yourusername",
                "https://twitter.com/yourusername",
                "https://linkedin.com/in/yourusername",
            ],
        },
    },
};
