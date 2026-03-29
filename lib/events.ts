"use client";

type EventMap = {
    copy_npm_command: {
        component?: string;
        packageManager?: "pnpm" | "npm" | "yarn" | "bun";
    };
    copy_components_json: {
        source: "components-page";
    };
    copy_component_code: {
        component: string;
    };
    open_command_menu: {
        method: "keyboard" | "click";
    };
    command_menu_search: {
        queryLength: number;
    };
    command_menu_action: {
        action:
        | "navigate"
        | "copy_email"
        | "download_vcard"
        | "copy_brand_mark"
        | "copy_brand_wordmark";
        target?: string;
    };
    component_search: {
        queryLength: number;
    };
    blog_search: {
        queryLength: number;
    };
    open_in_v0: {
        component: string;
    };
};

type EventName = keyof EventMap;

export type AnalyticsEvent<Name extends EventName = EventName> = {
    name: Name;
    properties?: EventMap[Name];
};

const CONSENT_STORAGE_KEY = "portfolio.analytics.consent";

declare global {
    interface Window {
        va?: {
            track: (name: string, properties?: Record<string, unknown>) => void;
        };
        gtag?: (
            command: "event",
            eventName: string,
            properties?: Record<string, unknown>
        ) => void;
        plausible?: (
            eventName: string,
            options?: { props?: Record<string, unknown> }
        ) => void;
    }
}

export function hasAnalyticsConsent(): boolean {
    if (typeof window === "undefined") {
        return false;
    }

    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
}

export function setAnalyticsConsent(granted: boolean) {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        granted ? "granted" : "denied"
    );
}

export function trackEvent<Name extends EventName>(event: AnalyticsEvent<Name>) {
    if (typeof window === "undefined" || !hasAnalyticsConsent()) {
        return;
    }

    const properties = (event.properties || {}) as Record<string, unknown>;

    try {
        window.va?.track?.(event.name, properties);
    } catch {
        // Ignore provider errors to keep UX unaffected.
    }

    try {
        window.gtag?.("event", event.name, properties);
    } catch {
        // Ignore provider errors to keep UX unaffected.
    }

    try {
        window.plausible?.(event.name, { props: properties });
    } catch {
        // Ignore provider errors to keep UX unaffected.
    }
}
