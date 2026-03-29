if (typeof window !== "undefined") {
    // Keep analytics disabled by default until explicit user consent.
    // Providers can subscribe to this marker if needed.
    window.localStorage.setItem("portfolio.analytics.runtime", "ready");
}
