"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, Check, Loader2, Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { GradientBlobs, GradientText } from "@/components/shared/gradient-blur";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { siteConfig } from "@/config/site.config";

const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

// Social links from site config
const socialLinks = [
    { href: siteConfig.social.github, icon: Github, label: "GitHub" },
    { href: siteConfig.social.twitter, icon: Twitter, label: "Twitter" },
    { href: siteConfig.social.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${siteConfig.social.email}`, icon: Mail, label: "Email" },
];

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSubmitted(true);
        reset();
        // Reset success state after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="relative py-32 overflow-hidden">
            {/* Background */}
            <GradientBlobs className="opacity-30" />
            <div className="noise absolute inset-0" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    {/* Left Column - Info */}
                    <ScrollReveal direction="left">
                        <div>
                            <span className="text-sm font-medium uppercase tracking-widest text-primary">
                                Get in Touch
                            </span>
                            <h2 className="mt-2 text-headline">
                                Let's build something{" "}
                                <GradientText>amazing</GradientText> together
                            </h2>
                            <p className="mt-6 text-muted-foreground">
                                I'm always open to discussing new projects, creative ideas, or
                                opportunities to be part of your vision. Whether you need a
                                full-stack developer, want to collaborate on open source, or
                                just want to say hi — my inbox is always open.
                            </p>

                            {/* Contact Info */}
                            <div className="mt-10 space-y-6">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Email
                                    </p>
                                    <a
                                        href={`mailto:${siteConfig.social.email}`}
                                        className="mt-1 text-lg font-medium hover:text-primary transition-colors"
                                    >
                                        {siteConfig.social.email}
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Location
                                    </p>
                                    <p className="mt-1 text-lg font-medium">{siteConfig.author.location.country} 🇮🇳</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">
                                        Availability
                                    </p>
                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                                        </span>
                                        <span className="text-lg font-medium">
                                            Available for new projects
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="mt-10">
                                <p className="text-sm font-medium text-muted-foreground">
                                    Connect with me
                                </p>
                                <div className="mt-4 flex gap-4">
                                    {socialLinks.map((social) => (
                                        <MagneticButton key={social.label}>
                                            <a
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary hover:bg-primary/10 hover:glow"
                                                aria-label={social.label}
                                            >
                                                <social.icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                                            </a>
                                        </MagneticButton>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Right Column - Form */}
                    <ScrollReveal direction="right" delay={0.2}>
                        <motion.div
                            className="rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-xl"
                            whileHover={{ borderColor: "rgba(0, 255, 255, 0.3)" }}
                            transition={{ duration: 0.3 }}
                        >
                            <h3 className="text-xl font-semibold">Send a message</h3>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Fill out the form below and I'll get back to you as soon as
                                possible.
                            </p>

                            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Name
                                    </label>
                                    <Input
                                        id="name"
                                        placeholder="John Doe"
                                        className="mt-2 bg-background/50"
                                        {...register("name")}
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Email
                                    </label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        className="mt-2 bg-background/50"
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Message */}
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="text-sm font-medium text-foreground"
                                    >
                                        Message
                                    </label>
                                    <Textarea
                                        id="message"
                                        placeholder="Tell me about your project..."
                                        rows={5}
                                        className="mt-2 resize-none bg-background/50"
                                        {...register("message")}
                                    />
                                    {errors.message && (
                                        <p className="mt-1 text-sm text-destructive">
                                            {errors.message.message}
                                        </p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <Button
                                    type="submit"
                                    size="lg"
                                    className="w-full bg-primary text-primary-foreground hover:glow"
                                    disabled={isSubmitting || isSubmitted}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending...
                                        </>
                                    ) : isSubmitted ? (
                                        <>
                                            <Check className="mr-2 h-4 w-4" />
                                            Message Sent!
                                        </>
                                    ) : (
                                        <>
                                            <Send className="mr-2 h-4 w-4" />
                                            Send Message
                                        </>
                                    )}
                                </Button>
                            </form>
                        </motion.div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
