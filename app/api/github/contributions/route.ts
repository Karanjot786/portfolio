import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site.config";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const username =
        searchParams.get("username") ||
        process.env.GITHUB_USERNAME ||
        siteConfig.usernames.github;

    if (!username) {
        return NextResponse.json(
            { error: "Username is required" },
            { status: 400 }
        );
    }

    try {
        // Fetch from GitHub's contribution calendar
        // Using the public contributions API endpoint
        const response = await fetch(
            `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
            {
                headers: {
                    Accept: "application/json",
                },
                next: { revalidate: 3600 }, // Cache for 1 hour
            }
        );

        if (!response.ok) {
            throw new Error("Failed to fetch contributions");
        }

        const data = await response.json();

        // Transform data to our format
        const contributions = data.contributions.map((day: { date: string; count: number }) => ({
            date: day.date,
            count: day.count,
            level: getLevel(day.count),
        }));

        return NextResponse.json({
            contributions,
            total: data.total?.lastYear || contributions.reduce((sum: number, d: { count: number }) => sum + d.count, 0),
        });
    } catch (error) {
        console.error("GitHub API error:", error);

        // Return mock data on error
        return NextResponse.json({
            contributions: generateMockContributions(),
            total: 0,
            isMock: true,
        });
    }
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
    if (count === 0) return 0;
    if (count < 3) return 1;
    if (count < 6) return 2;
    if (count < 10) return 3;
    return 4;
}

function generateMockContributions() {
    const contributions = [];
    const today = new Date();

    for (let i = 364; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        const random = Math.random();
        let count = 0;

        if (random > 0.3) {
            count = Math.floor(Math.random() * 15);
        }

        contributions.push({
            date: date.toISOString().split("T")[0],
            count,
            level: getLevel(count),
        });
    }

    return contributions;
}
