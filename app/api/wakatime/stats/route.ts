import { NextResponse } from "next/server";

const WAKATIME_API_KEY = process.env.WAKATIME_API_KEY;
const WAKATIME_ENDPOINT = "https://wakatime.com/api/v1/users/current/stats/last_7_days";

// Mock data for when API key is not configured
const mockData = {
    totalSeconds: 126000, // 35 hours
    dailyAverage: 18000, // 5 hours
    bestDay: {
        date: new Date().toISOString().split("T")[0],
        seconds: 32400, // 9 hours
    },
    languages: [
        { name: "TypeScript", percent: 45, color: "#3178C6" },
        { name: "React", percent: 25, color: "#61DAFB" },
        { name: "Python", percent: 15, color: "#3776AB" },
        { name: "CSS", percent: 10, color: "#1572B6" },
        { name: "Other", percent: 5, color: "#6B7280" },
    ],
};

const languageColors: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F7DF1E",
    Python: "#3776AB",
    React: "#61DAFB",
    CSS: "#1572B6",
    HTML: "#E34F26",
    Go: "#00ADD8",
    Rust: "#DEA584",
    Java: "#ED8B00",
    "C++": "#00599C",
    Ruby: "#CC342D",
    PHP: "#777BB4",
    Swift: "#FA7343",
    Kotlin: "#7F52FF",
    Dart: "#0175C2",
    Vue: "#42B883",
    Svelte: "#FF3E00",
    Other: "#6B7280",
};

export async function GET() {
    // Return mock data if API key not configured
    if (!WAKATIME_API_KEY) {
        return NextResponse.json(mockData);
    }

    try {
        const response = await fetch(WAKATIME_ENDPOINT, {
            headers: {
                Authorization: `Basic ${Buffer.from(WAKATIME_API_KEY).toString("base64")}`,
            },
            next: { revalidate: 3600 }, // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error("Failed to fetch Wakatime stats");
        }

        const { data } = await response.json();

        // Transform languages
        const languages = data.languages?.slice(0, 5).map((lang: { name: string; percent: number }) => ({
            name: lang.name,
            percent: Math.round(lang.percent),
            color: languageColors[lang.name] || languageColors.Other,
        })) || [];

        // Find best day
        const bestDay = data.best_day || {
            date: new Date().toISOString().split("T")[0],
            total_seconds: 0,
        };

        return NextResponse.json({
            totalSeconds: data.total_seconds || 0,
            dailyAverage: data.daily_average || 0,
            bestDay: {
                date: bestDay.date,
                seconds: bestDay.total_seconds || 0,
            },
            languages,
        });
    } catch (error) {
        console.error("Wakatime API error:", error);
        return NextResponse.json(mockData);
    }
}
