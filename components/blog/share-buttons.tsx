"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Twitter, Linkedin, LinkIcon, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
    title: string;
    url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false);

    const shareLinks = [
        {
            icon: Twitter,
            label: "Twitter",
            getUrl: () => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
        },
        {
            icon: Linkedin,
            label: "LinkedIn",
            getUrl: () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
        },
    ];

    const handleCopyLink = async () => {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            className="mt-6 flex items-center gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
        >
            <span className="text-sm text-muted-foreground">Share:</span>
            <div className="flex gap-2">
                {shareLinks.map((social, index) => (
                    <motion.div
                        key={social.label}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            delay: 0.6 + index * 0.1,
                            type: "spring",
                            stiffness: 200,
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 transition-colors hover:border-primary hover:text-primary"
                                onClick={() => window.open(social.getUrl(), "_blank", "noopener,noreferrer")}
                                aria-label={`Share on ${social.label}`}
                            >
                                <social.icon className="h-4 w-4" />
                            </Button>
                        </motion.div>
                    </motion.div>
                ))}

                {/* Copy Link Button */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 0.8,
                        type: "spring",
                        stiffness: 200,
                    }}
                >
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 transition-colors hover:border-primary hover:text-primary"
                            onClick={handleCopyLink}
                            aria-label="Copy link"
                        >
                            {copied ? (
                                <Check className="h-4 w-4 text-green-400" />
                            ) : (
                                <LinkIcon className="h-4 w-4" />
                            )}
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}
