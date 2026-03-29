"use client";

import { useState } from "react";
import { Check, Copy, CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
    value?: string;
    getValue?: () => string;
    className?: string;
    onCopied?: () => void;
}

export function CopyButton({
    value,
    getValue,
    className,
    onCopied,
}: CopyButtonProps) {
    const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

    const copy = async () => {
        const nextValue = getValue ? getValue() : value || "";
        if (!nextValue) {
            return;
        }

        try {
            await navigator.clipboard.writeText(nextValue);
            setState("copied");
            onCopied?.();
        } catch {
            setState("failed");
        } finally {
            window.setTimeout(() => setState("idle"), 1400);
        }
    };

    return (
        <Button
            size="icon"
            variant="secondary"
            type="button"
            className={cn("h-8 w-8 rounded-lg", className)}
            onClick={copy}
        >
            {state === "idle" && <Copy className="h-4 w-4" />}
            {state === "copied" && <Check className="h-4 w-4" />}
            {state === "failed" && <CircleX className="h-4 w-4" />}
            <span className="sr-only">Copy</span>
        </Button>
    );
}
