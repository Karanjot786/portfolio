"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, ArrowUpRight, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/scroll-reveal";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { siteConfig } from "@/config/site.config";
import { navigationConfig } from "@/config/navigation.config";

// Social links from site config with icons
const socialLinks = [
    { href: siteConfig.social.github, icon: Github, label: "GitHub" },
    { href: siteConfig.social.twitter, icon: Twitter, label: "Twitter" },
    { href: siteConfig.social.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${siteConfig.social.email}`, icon: Mail, label: "Email" },
];

// Footer links from navigation config
const footerLinks = navigationConfig.footerNav.sections[0]?.links || [];

export function Footer() {
    return (
        <footer className="border-t border-border/50 bg-card/50 relative overflow-hidden">
            {/* Background Glow */}
            {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            </div> */}

            <div className="relative mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <ScrollReveal>
                            <Link href="/" className="group inline-block">
                                <span className="text-2xl font-bold">
                                    <motion.span
                                        className="gradient-text inline-block"
                                        whileHover={{ rotate: [0, -10, 10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        K
                                    </motion.span>
                                    <span className="text-foreground transition-colors group-hover:text-primary/90">aranjot</span>
                                </span>
                            </Link>
                            <p className="mt-4 max-w-sm text-muted-foreground leading-relaxed">
                                {siteConfig.author.bio.short}
                            </p>

                            <div className="mt-8 flex gap-3">
                                {socialLinks.map((social, index) => (
                                    <MagneticButton key={social.label} strength={0.2}>
                                        <motion.a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background transition-all hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                                            aria-label={social.label}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1, type: "spring" }}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <social.icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                                        </motion.a>
                                    </MagneticButton>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <ScrollReveal delay={0.2}>
                            <h3 className="font-semibold text-foreground">Quick Links</h3>
                            <StaggerContainer className="mt-4 space-y-3" staggerDelay={0.1}>
                                {footerLinks.map((link) => (
                                    <StaggerItem key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                                        >
                                            <span className="relative">
                                                {link.label}
                                                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                                            </span>
                                            <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                        </Link>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </ScrollReveal>
                    </div>

                    {/* Status */}
                    <div>
                        <ScrollReveal delay={0.3}>
                            <h3 className="font-semibold text-foreground">Status</h3>
                            <div className="mt-4 space-y-4">
                                <motion.div
                                    className="flex items-center gap-3 rounded-lg border border-border/50 bg-background/50 p-3 backdrop-blur-sm transition-colors hover:border-green-500/50 hover:bg-green-500/5"
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <span className="relative flex h-3 w-3">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        Available for work
                                    </span>
                                </motion.div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <span className="text-xl">🇮🇳</span>
                                    <span>Based in India</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>

                {/* Bottom Bar */}
                <ScrollReveal delay={0.4}>
                    <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 md:flex-row">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Karanjot. All rights reserved.
                        </p>
                        <p className="flex items-center gap-1 text-sm text-muted-foreground">
                            Built with{" "}
                            <span className="font-medium text-foreground hover:text-primary transition-colors cursor-default">Next.js</span>
                            ,{" "}
                            <span className="font-medium text-foreground hover:text-accent transition-colors cursor-default">Shadcn UI</span>
                            {" "}&{" "}
                            <motion.span
                                className="inline-block"
                                whileHover={{ scale: 1.2, rotate: [0, 10, -10, 0] }}
                            >
                                <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
                            </motion.span>
                        </p>
                    </div>
                </ScrollReveal>

                {/* Big Footer Text with Micro-Interactions */}
                <div className="mt-24 overflow-hidden">
                    <motion.div
                        className="flex justify-center items-center cursor-default select-none"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        {"KARANJOT".split("").map((letter, index) => (
                            <motion.span
                                key={index}
                                data-no-magnify
                                className="text-[12vw] md:text-[15vw] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-foreground/20 via-foreground/10 to-transparent hover:from-primary/40 hover:via-accent/30 hover:to-transparent transition-all duration-500 cursor-pointer"
                                variants={{
                                    hidden: {
                                        opacity: 0,
                                        y: 100,
                                        rotateX: -90,
                                    },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        rotateX: 0,
                                    }
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.08,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                                whileHover={{
                                    y: -20,
                                    scale: 1.1,
                                    transition: { type: "spring", stiffness: 300, damping: 15 }
                                }}
                                style={{
                                    textShadow: "0 0 0 transparent",
                                }}
                                onHoverStart={(e) => {
                                    const target = e.target as HTMLElement;
                                    target.style.textShadow = "0 0 60px rgba(0, 255, 255, 0.5)";
                                }}
                                onHoverEnd={(e) => {
                                    const target = e.target as HTMLElement;
                                    target.style.textShadow = "0 0 0 transparent";
                                }}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}
