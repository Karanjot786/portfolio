"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { initConsoleGreeting } from "@/components/easter-eggs/konami-handler";
import { isFeatureEnabled } from "@/config/features.config";
import { VelocitySkew } from "@/components/effects/velocity-skew";

// Dynamic imports for client-only components
const CustomCursor = dynamic(
    () => import("@/components/effects/custom-cursor").then((mod) => mod.CustomCursor),
    { ssr: false }
);

const CursorTrail = dynamic(
    () => import("@/components/effects/cursor-trail").then((mod) => mod.CursorTrail),
    { ssr: false }
);

const KonamiHandler = dynamic(
    () => import("@/components/easter-eggs/konami-handler").then((mod) => mod.KonamiHandler),
    { ssr: false }
);

const MatrixRain = dynamic(
    () => import("@/components/easter-eggs/matrix-rain").then((mod) => mod.MatrixRain),
    { ssr: false }
);

export function GlobalEffects() {
    // Initialize console greeting on mount (if enabled)
    useEffect(() => {
        if (isFeatureEnabled("consoleGreeting")) {
            initConsoleGreeting();
        }
    }, []);

    return (
        <>
            {isFeatureEnabled("customCursor") && <CustomCursor />}
            {isFeatureEnabled("cursorTrail") && <CursorTrail />}
            {isFeatureEnabled("velocitySkew") && <VelocitySkew />}
            {isFeatureEnabled("scrollProgress") && <ScrollProgress />}
            {isFeatureEnabled("konamiCode") && <KonamiHandler />}
            {isFeatureEnabled("konamiCode") && <MatrixRain />}
        </>
    );
}
