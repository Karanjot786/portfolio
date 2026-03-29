"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { hasAnalyticsConsent, setAnalyticsConsent } from "@/lib/events";

const CONSENT_STORAGE_KEY = "portfolio.analytics.consent";
const BANNER_DISMISSED_KEY = "portfolio.analytics.banner.dismissed";

export function ConsentManager() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const hasDecision = window.localStorage.getItem(CONSENT_STORAGE_KEY) !== null;
        const bannerDismissed = window.localStorage.getItem(BANNER_DISMISSED_KEY) === "true";
        setVisible(!hasDecision && !bannerDismissed);
    }, []);

    if (!visible) {
        return null;
    }

    return (
        <div className="fixed inset-x-0 bottom-4 z-[100] mx-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-border bg-background/95 p-4 shadow-2xl backdrop-blur">
            <p className="text-sm text-muted-foreground">
                Allow measurement analytics to improve this portfolio experience.
                Analytics is disabled by default until you opt in.
            </p>
            <div className="mt-3 flex items-center justify-end gap-2">
                <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                        setAnalyticsConsent(false);
                        window.localStorage.setItem(BANNER_DISMISSED_KEY, "true");
                        setVisible(false);
                    }}
                >
                    Reject
                </Button>
                <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                        setAnalyticsConsent(true);
                        window.localStorage.setItem(BANNER_DISMISSED_KEY, "true");
                        setVisible(false);
                    }}
                >
                    Allow analytics
                </Button>
            </div>
        </div>
    );
}

export function resetConsentBanner() {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.removeItem(BANNER_DISMISSED_KEY);
    if (!hasAnalyticsConsent()) {
        window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    }
}
