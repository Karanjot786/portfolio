"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { GradientText } from "@/components/shared/gradient-blur";
import { testimonials } from "@/config/data/testimonials";

const marqueeItems = [...testimonials, ...testimonials];

export function TestimonialsMarquee() {
    return (
        <section className="relative py-24 overflow-hidden" id="testimonials">
            <div className="mx-auto max-w-7xl px-6">
                <ScrollReveal>
                    <div className="text-center">
                        <span className="text-sm font-medium uppercase tracking-widest text-primary">
                            Testimonials
                        </span>
                        <h2 className="mt-2 text-headline">
                            What people say{" "}
                            <GradientText>about working with me</GradientText>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="relative mt-12 overflow-hidden">
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

                    <motion.div
                        className="flex w-max gap-4"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            duration: 35,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                    >
                        {marqueeItems.map((item, index) => (
                            <article
                                key={`${item.id}-${index}`}
                                className="w-[320px] shrink-0 rounded-xl border border-border bg-card/60 p-5 backdrop-blur-sm"
                            >
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    “{item.quote}”
                                </p>
                                <div className="mt-4">
                                    <p className="text-sm font-semibold">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">{item.role}</p>
                                </div>
                            </article>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
