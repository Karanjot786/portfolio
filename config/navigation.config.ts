import { NavigationConfig } from "@/types/config";
import { Home, FolderOpen, FileText, Layout, Mail } from "lucide-react";

export const navigationConfig: NavigationConfig = {
    mainNav: [
        { label: "Home", href: "/", icon: Home },
        { label: "Projects", href: "/projects", icon: FolderOpen },
        { label: "Blog", href: "/blog", icon: FileText },
        { label: "Components", href: "/components", icon: Layout },
        { label: "Contact", href: "/#contact", icon: Mail },
    ],

    mobileNav: [
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "Blog", href: "/blog" },
        { label: "Components", href: "/components" },
        { label: "Contact", href: "/#contact" },
    ],

    footerNav: {
        sections: [
            {
                title: "Quick Links",
                links: [
                    { label: "Home", href: "/" },
                    { label: "Projects", href: "/projects" },
                    { label: "Blog", href: "/blog" },
                    { label: "Components", href: "/components" },
                ],
            },
            {
                title: "Resources",
                links: [
                    { label: "About", href: "/#about" },
                    { label: "Experience", href: "/#experience" },
                    { label: "Contact", href: "/#contact" },
                ],
            },
        ],
    },

    social: [
        {
            platform: "GitHub",
            href: "https://github.com/yourusername",
            icon: Home, // Replace with actual social icons
        },
        {
            platform: "Twitter",
            href: "https://twitter.com/yourusername",
            icon: Home,
        },
        {
            platform: "LinkedIn",
            href: "https://linkedin.com/in/yourusername",
            icon: Home,
        },
    ],
};
