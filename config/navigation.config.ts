import { NavigationConfig } from "@/types/config";
import { Home, FolderOpen, FileText, Layout, Mail } from "lucide-react";

export const navigationConfig: NavigationConfig = {
    mainNav: [
        { label: "Home", href: "/", icon: Home },
        { label: "Blog", href: "/blog", icon: FileText },
        { label: "Projects", href: "/projects", icon: FolderOpen },
        // { label: "Components", href: "/components", icon: Layout },
        { label: "Contact", href: "/#contact", icon: Mail },
    ],

    mobileNav: [
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog" },
        { label: "Projects", href: "/projects" },
        // { label: "Components", href: "/components" },
        { label: "Contact", href: "/#contact" },
    ],

    footerNav: {
        sections: [
            {
                title: "Quick Links",
                links: [
                    { label: "Home", href: "/" },
                    { label: "Blog", href: "/blog" },
                    { label: "Projects", href: "/projects" },
                    // { label: "Components", href: "/components" },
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
            href: "https://github.com/karanjot786",
            icon: Home,
        },
        {
            platform: "Twitter",
            href: "https://x.com/Karanjotdulay",
            icon: Home,
        },
        {
            platform: "LinkedIn",
            href: "https://www.linkedin.com/in/karanjot786/",
            icon: Home,
        },
    ],
};
