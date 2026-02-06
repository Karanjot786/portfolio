"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Home, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 -z-10">
                {/* Floating 404 text in background */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.span
                        key={i}
                        className="absolute text-9xl font-bold text-muted/10 select-none"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            rotate: [0, 5, -5, 0],
                            opacity: [0.05, 0.1, 0.05],
                        }}
                        transition={{
                            duration: 5 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    >
                        404
                    </motion.span>
                ))}

                {/* Gradient blobs */}
                <motion.div
                    className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                />
                <motion.div
                    className="absolute -right-40 bottom-1/4 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 7, repeat: Infinity }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6">
                {/* Glitchy 404 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative mb-8"
                >
                    <motion.h1
                        className="text-[12rem] md:text-[16rem] font-bold leading-none gradient-text"
                        animate={{
                            textShadow: [
                                "0 0 20px rgba(0,255,255,0.5)",
                                "0 0 40px rgba(0,255,255,0.8)",
                                "0 0 20px rgba(0,255,255,0.5)",
                            ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        404
                    </motion.h1>

                    {/* Glitch effect layers */}
                    <motion.span
                        className="absolute inset-0 text-[12rem] md:text-[16rem] font-bold leading-none text-cyan-400 opacity-30"
                        animate={{
                            x: [-2, 2, -2],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 0.5,
                            repeat: Infinity,
                        }}
                    >
                        404
                    </motion.span>
                    <motion.span
                        className="absolute inset-0 text-[12rem] md:text-[16rem] font-bold leading-none text-violet-400 opacity-30"
                        animate={{
                            x: [2, -2, 2],
                            opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            delay: 0.1,
                        }}
                    >
                        404
                    </motion.span>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                        Oops! Page not found
                    </h2>
                    <p className="text-muted-foreground max-w-md mx-auto mb-8">
                        The page you&apos;re looking for seems to have wandered off into the digital void.
                        Let&apos;s get you back on track!
                    </p>
                </motion.div>

                {/* Action buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button asChild size="lg" className="group">
                            <Link href="/">
                                <Home className="mr-2 h-4 w-4" />
                                Go Home
                            </Link>
                        </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => window.history.back()}
                            className="group"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                            Go Back
                        </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="ghost"
                            size="lg"
                            onClick={() => window.location.reload()}
                            className="group"
                        >
                            <RefreshCw className="mr-2 h-4 w-4 transition-transform group-hover:rotate-180" />
                            Refresh
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Fun interaction hint */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-12 text-xs text-muted-foreground/50"
                >
                    💡 Tip: Try the Konami Code anywhere on this site for a surprise!
                </motion.p>
            </div>
        </div>
    );
}
