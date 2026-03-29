"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Send, Check, Loader2, Github, Twitter, Linkedin, Mail,
    ArrowRight, ArrowLeft, CheckCircle2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ScrambleText } from "@/components/shared/scramble-text";
import { ClipReveal } from "@/components/shared/clip-reveal";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { siteConfig } from "@/config/site.config";

const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    message: z.string().min(10, "Message must be at least 10 characters").max(5000),
    website: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const socialLinks = [
    { href: siteConfig.social.github, icon: Github, label: "GitHub" },
    { href: siteConfig.social.twitter, icon: Twitter, label: "Twitter" },
    { href: siteConfig.social.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${siteConfig.social.email}`, icon: Mail, label: "Email" },
];

const steps = [
    { field: "name" as const, prompt: "What's your name?", placeholder: "Your name" },
    { field: "email" as const, prompt: "What's your email?", placeholder: "you@example.com" },
    { field: "message" as const, prompt: "Tell me about your project.", placeholder: "What are you working on?" },
];

// ── Typewriter prompt ──────────────────────────────────────────────
function TypewriterPrompt({ text }: { text: string }) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        setDisplayed("");
        let i = 0;
        const id = setInterval(() => {
            i++;
            setDisplayed(text.slice(0, i));
            if (i >= text.length) clearInterval(id);
        }, 35);
        return () => clearInterval(id);
    }, [text]);

    return (
        <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            {displayed}
            <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
                className="ml-0.5 inline-block w-[2px] h-[1.1em] align-text-bottom bg-primary"
            />
        </h3>
    );
}

// ── Step indicator dots ────────────────────────────────────────────
function StepIndicator({ current, total }: { current: number; total: number }) {
    return (
        <div className="flex items-center gap-2">
            {Array.from({ length: total }, (_, i) => (
                <motion.div
                    key={i}
                    className="rounded-full"
                    animate={{
                        width: i === current ? 28 : 8,
                        height: 8,
                        backgroundColor:
                            i < current
                                ? "rgba(0, 255, 255, 0.7)"
                                : i === current
                                    ? "rgba(0, 255, 255, 1)"
                                    : "rgba(255, 255, 255, 0.15)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    style={
                        i === current
                            ? { boxShadow: "0 0 12px rgba(0, 255, 255, 0.5)" }
                            : undefined
                    }
                />
            ))}
            <span className="ml-3 text-xs text-muted-foreground">
                {current + 1} / {total}
            </span>
        </div>
    );
}

// ── Slide variants ─────────────────────────────────────────────────
const slideVariants = {
    enter: (dir: number) => ({ x: dir * 50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -50, opacity: 0 }),
};

const MESSAGE_MAX = 5000;

// ════════════════════════════════════════════════════════════════════
export function Contact() {
    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [submitSuccessMessage, setSubmitSuccessMessage] = useState<string | null>(null);
    const [fieldValid, setFieldValid] = useState<Record<string, boolean | null>>({
        name: null,
        email: null,
        message: null,
    });

    const inputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
    const hasInteracted = useRef(false);

    // Fire confetti burst on success
    useEffect(() => {
        if (!isSubmitted) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const canvas = confettiCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const COLORS = ["#00ffff", "#0080ff", "#ffffff", "#7c3aed", "#22c55e"];
        const particles = Array.from({ length: 60 }, () => ({
            x: canvas.width / 2 + (Math.random() - 0.5) * 40,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 10,
            vy: -(Math.random() * 8 + 4),
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            size: Math.random() * 6 + 3,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            alpha: 1,
        }));

        let rafId: number;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let allDone = true;
            for (const p of particles) {
                p.x += p.vx;
                p.vy += 0.25; // gravity
                p.y += p.vy;
                p.rotation += p.rotationSpeed;
                p.alpha -= 0.012;
                if (p.alpha > 0) {
                    allDone = false;
                    ctx.save();
                    ctx.globalAlpha = Math.max(0, p.alpha);
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
                    ctx.restore();
                }
            }
            if (!allDone) rafId = requestAnimationFrame(draw);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        };
        rafId = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(rafId);
    }, [isSubmitted]);

    const {
        register,
        handleSubmit,
        trigger,
        watch,
        formState: { errors },
        reset,
        getValues,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        mode: "onChange",
    });

    const messageValue = watch("message") ?? "";

    // Auto-focus current field after step transition (skip on initial page load)
    useEffect(() => {
        if (!hasInteracted.current) return;
        const timeout = setTimeout(() => {
            if (currentStep < 2) inputRef.current?.focus();
            else if (currentStep === 2) textareaRef.current?.focus();
        }, 350);
        return () => clearTimeout(timeout);
    }, [currentStep]);

    // Validate current step's field
    const validateCurrentField = useCallback(async () => {
        const field = steps[currentStep]?.field;
        if (!field) return false;
        const valid = await trigger(field);
        setFieldValid((prev) => ({ ...prev, [field]: valid }));
        return valid;
    }, [currentStep, trigger]);

    // Advance to next step
    const goNext = useCallback(async () => {
        const valid = await validateCurrentField();
        if (!valid) return;
        if (currentStep < steps.length - 1) {
            hasInteracted.current = true;
            setDirection(1);
            setCurrentStep((s) => s + 1);
        }
    }, [currentStep, validateCurrentField]);

    // Go back
    const goBack = useCallback(() => {
        if (currentStep > 0) {
            hasInteracted.current = true;
            setDirection(-1);
            setCurrentStep((s) => s - 1);
        }
    }, [currentStep]);

    // Keyboard handlers
    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault();
                goBack();
            }
            // Enter on name/email → next step
            if (e.key === "Enter" && currentStep < 2 && !e.shiftKey) {
                e.preventDefault();
                goNext();
            }
            // Cmd/Ctrl+Enter on message → submit
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && currentStep === 2) {
                e.preventDefault();
                handleSubmit(onSubmit)();
            }
        },
        [currentStep, goNext, goBack, handleSubmit]
    );

    // Inline validation on blur
    const handleFieldBlur = useCallback(async () => {
        const field = steps[currentStep]?.field;
        if (!field) return;
        const valid = await trigger(field);
        setFieldValid((prev) => ({ ...prev, [field]: valid }));
    }, [currentStep, trigger]);

    // Submit
    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        setSubmitError(null);
        setSubmitSuccessMessage(null);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(
                    result?.error || result?.message || "Failed to send your message. Please try again."
                );
            }

            setIsSubmitted(true);
            setSubmitSuccessMessage(result?.message || "Got it. I'll reply soon.");
            reset();
            setTimeout(() => {
                setIsSubmitted(false);
                setSubmitSuccessMessage(null);
                setCurrentStep(0);
                setFieldValid({ name: null, email: null, message: null });
            }, 5000);
        } catch (error) {
            setSubmitError(
                error instanceof Error ? error.message : "Failed to send your message. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // Focus-glow classes for inputs
    const focusClasses =
        "h-12 text-lg bg-background/50 border-border transition-all duration-300 focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,255,255,0.12)] focus:ring-0";

    const step = steps[currentStep];
    const currentFieldName = step?.field;
    const currentError = currentFieldName ? errors[currentFieldName] : undefined;
    const currentValid = currentFieldName ? fieldValid[currentFieldName] : null;

    return (
        <section id="contact" className="relative py-32 overflow-hidden">
            <div className="noise absolute inset-0" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    {/* ── Left Column — Info ── */}
                    <ScrollReveal direction="left">
                        <div>
                            <ScrambleText
                                text="Get in Touch"
                                trigger="inView"
                                className="text-sm font-medium uppercase tracking-widest text-primary"
                            />
                            <ClipReveal delay={0.1} className="mt-2">
                                <h2 className="text-headline">
                                    Have a project?{" "}
                                    <span className="text-primary">Let&apos;s talk.</span>
                                </h2>
                            </ClipReveal>
                            <p className="mt-6 text-muted-foreground">
                                I take on freelance work, open source collaborations, and
                                interesting side projects. Send me a note and I&apos;ll
                                get back to you.
                            </p>

                            <div className="mt-10 space-y-6">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                                    <a
                                        href={`mailto:${siteConfig.social.email}`}
                                        className="mt-1 text-lg font-medium hover:text-primary transition-colors"
                                    >
                                        {siteConfig.social.email}
                                    </a>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Location</p>
                                    <p className="mt-1 text-lg font-medium">{siteConfig.author.location.country}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Availability</p>
                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                                        </span>
                                        <span className="text-lg font-medium">Available for new projects</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10">
                                <p className="text-sm font-medium text-muted-foreground">Connect with me</p>
                                <div className="mt-4 flex gap-4">
                                    {socialLinks.map((social) => (
                                        <MagneticButton key={social.label}>
                                            <a
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="group flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary hover:bg-primary/10"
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

                    {/* ── Right Column — Conversational Form ── */}
                    <ScrollReveal direction="right" delay={0.2}>
                        <div className="rounded-2xl border border-border bg-card/50 p-8 backdrop-blur-xl md:p-10">
                            {/* Honeypot */}
                            <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                className="hidden"
                                aria-hidden="true"
                                {...register("website")}
                            />

                            {/* Success state — full card takeover */}
                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="relative flex flex-col items-center justify-center py-16 text-center overflow-hidden"
                                    >
                                        {/* Confetti canvas — sits behind content */}
                                        <canvas
                                            ref={confettiCanvasRef}
                                            className="pointer-events-none absolute inset-0 h-full w-full"
                                            aria-hidden="true"
                                        />
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                                        >
                                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 border border-green-500/30">
                                                <Check className="h-8 w-8 text-green-400" />
                                            </div>
                                        </motion.div>
                                        <motion.h3
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                            className="mt-6 font-display text-2xl font-bold"
                                        >
                                            Message Sent!
                                        </motion.h3>
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                            className="mt-2 text-muted-foreground"
                                        >
                                            {submitSuccessMessage}
                                        </motion.p>
                                    </motion.div>
                                ) : (
                                    <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                        {/* Step indicator */}
                                        <StepIndicator current={currentStep} total={steps.length} />

                                        {/* Typewriter prompt */}
                                        <div className="mt-8 min-h-[4rem]">
                                            <TypewriterPrompt text={step.prompt} key={`step-${currentStep}`} />
                                        </div>

                                        {/* Form field — animated transition */}
                                        <form
                                            onSubmit={handleSubmit(onSubmit)}
                                            onKeyDown={handleKeyDown}
                                            className="mt-6"
                                        >
                                            <AnimatePresence mode="wait" custom={direction}>
                                                {currentStep === 0 && (
                                                    <motion.div
                                                        key="step-name"
                                                        custom={direction}
                                                        variants={slideVariants}
                                                        initial="enter"
                                                        animate="center"
                                                        exit="exit"
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <Input
                                                            {...register("name")}
                                                            ref={(e) => {
                                                                register("name").ref(e);
                                                                (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = e;
                                                            }}
                                                            placeholder={step.placeholder}
                                                            className={focusClasses}
                                                            onBlur={handleFieldBlur}
                                                            autoComplete="name"
                                                        />
                                                    </motion.div>
                                                )}

                                                {currentStep === 1 && (
                                                    <motion.div
                                                        key="step-email"
                                                        custom={direction}
                                                        variants={slideVariants}
                                                        initial="enter"
                                                        animate="center"
                                                        exit="exit"
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <Input
                                                            {...register("email")}
                                                            ref={(e) => {
                                                                register("email").ref(e);
                                                                (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = e;
                                                            }}
                                                            type="email"
                                                            placeholder={step.placeholder}
                                                            className={focusClasses}
                                                            onBlur={handleFieldBlur}
                                                            autoComplete="email"
                                                        />
                                                    </motion.div>
                                                )}

                                                {currentStep === 2 && (
                                                    <motion.div
                                                        key="step-message"
                                                        custom={direction}
                                                        variants={slideVariants}
                                                        initial="enter"
                                                        animate="center"
                                                        exit="exit"
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <Textarea
                                                            {...register("message")}
                                                            ref={(e) => {
                                                                register("message").ref(e);
                                                                (textareaRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = e;
                                                            }}
                                                            placeholder={step.placeholder}
                                                            rows={5}
                                                            className={`${focusClasses} h-auto resize-none`}
                                                            onBlur={handleFieldBlur}
                                                        />
                                                        {/* Character counter */}
                                                        <div className="mt-2 flex justify-end">
                                                            <span
                                                                className={`text-xs transition-colors ${
                                                                    messageValue.length > MESSAGE_MAX * 0.9
                                                                        ? "text-destructive"
                                                                        : messageValue.length > 0
                                                                            ? "text-primary/70"
                                                                            : "text-muted-foreground"
                                                                }`}
                                                            >
                                                                {messageValue.length} / {MESSAGE_MAX}
                                                            </span>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            {/* Inline validation feedback */}
                                            <AnimatePresence>
                                                {currentError && (
                                                    <motion.p
                                                        key="error"
                                                        initial={{ opacity: 0, y: -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -5 }}
                                                        className="mt-2 flex items-center gap-1.5 text-sm text-destructive"
                                                    >
                                                        <AlertCircle className="h-3.5 w-3.5" />
                                                        {currentError.message}
                                                    </motion.p>
                                                )}
                                                {currentValid === true && !currentError && (
                                                    <motion.p
                                                        key="valid"
                                                        initial={{ opacity: 0, y: -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: -5 }}
                                                        className="mt-2 flex items-center gap-1.5 text-sm text-green-400"
                                                    >
                                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                                        Looks good!
                                                    </motion.p>
                                                )}
                                            </AnimatePresence>

                                            {/* Submit error */}
                                            {submitError && (
                                                <p className="mt-3 text-sm text-destructive">{submitError}</p>
                                            )}

                                            {/* Navigation buttons */}
                                            <div className="mt-8 flex items-center justify-between">
                                                {/* Back */}
                                                {currentStep > 0 ? (
                                                    <button
                                                        type="button"
                                                        onClick={goBack}
                                                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                                    >
                                                        <ArrowLeft className="h-4 w-4" />
                                                        Back
                                                    </button>
                                                ) : (
                                                    <div />
                                                )}

                                                {/* Next / Submit */}
                                                {currentStep < steps.length - 1 ? (
                                                    <Button
                                                        type="button"
                                                        onClick={goNext}
                                                        className="group bg-primary text-primary-foreground"
                                                    >
                                                        Next
                                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        type="submit"
                                                        className="bg-primary text-primary-foreground hover:glow"
                                                        disabled={isSubmitting}
                                                    >
                                                        {isSubmitting ? (
                                                            <>
                                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                                Sending...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Send className="mr-2 h-4 w-4" />
                                                                Send Message
                                                            </>
                                                        )}
                                                    </Button>
                                                )}
                                            </div>

                                            {/* Keyboard hint */}
                                            <p className="mt-6 text-center text-xs text-muted-foreground/50">
                                                {currentStep < 2
                                                    ? "Press Enter to continue"
                                                    : "Press Ctrl+Enter to send"}
                                            </p>
                                        </form>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
