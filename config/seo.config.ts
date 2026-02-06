import { SEOConfig } from "@/types/config";

export const seoConfig: SEOConfig = {
    defaultTitle: "Karanjot Singh | Full Stack Developer & Open-Source Contributor",
    titleTemplate: "%s | Karanjot Singh",
    defaultDescription:
        "Full Stack Developer and Open-Source Contributor. Building beautiful, accessible, and performant web experiences with React, Next.js, and TypeScript.",
    keywords: [
        "Full Stack Developer",
        "Open Source",
        "React Developer",
        "Next.js",
        "TypeScript",
        "Web Development",
        "Frontend Development",
        "Backend Development",
        "Software Engineer",
        "UI Components",
    ],
    author: "Karanjot Singh",
    language: "en",
    canonicalUrl: "https://karanjot.co.in",

    openGraph: {
        type: "website",
        locale: "en_US",
        siteName: "Karanjot Singh",
        images: [
            {
                url: "https://karanjot.co.in/images/og/og-default.jpg",
                width: 1200,
                height: 630,
                alt: "Karanjot Singh - Full Stack Developer",
            },
        ],
    },

    twitter: {
        handle: "@Karanjotdulay",
        site: "@Karanjotdulay",
        cardType: "summary_large_image",
    },

    structuredData: {
        person: {
            name: "Karanjot Singh",
            jobTitle: "Full Stack Developer",
            url: "https://karanjot.co.in",
            sameAs: [
                "https://github.com/karanjot786",
                "https://x.com/Karanjotdulay",
                "https://www.linkedin.com/in/karanjot786/",
            ],
        },
    },
};
