/**
 * Features Configuration
 * 
 * Toggle portfolio features on/off for template customization.
 * Set to `false` to disable a feature.
 */

export const featuresConfig = {
    // 3D Effects
    hero3D: true,
    particleField: true,
    floatingShapes: true,

    // Cursor & UI Effects
    customCursor: true,
    cursorTrail: true,
    velocitySkew: true,
    scrollProgress: true,
    magneticButtons: true,

    // API Integrations (require API keys in .env)
    githubCalendar: true,
    spotifyNowPlaying: true,
    wakatimeStats: true,

    // Blog Features
    readingProgress: true,
    tableOfContents: true,
    codeHighlight: true,

    // Easter Eggs
    konamiCode: true,
    consoleGreeting: true,

    // Analytics
    vercelAnalytics: false,
} as const;

export type FeatureKey = keyof typeof featuresConfig;

export function isFeatureEnabled(feature: FeatureKey): boolean {
    return featuresConfig[feature];
}
