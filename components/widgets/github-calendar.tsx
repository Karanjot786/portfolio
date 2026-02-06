"use client";

import { useMemo, useState, useEffect } from "react";
import useSWR from "swr";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ContributionDay {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubCalendarProps {
    username: string;
    className?: string;
    colorScheme?: "cyan" | "violet" | "pink" | "green";
}

const levelColors = {
    cyan: [
        "bg-secondary/50",
        "bg-cyan-900/50",
        "bg-cyan-700/60",
        "bg-cyan-500/70",
        "bg-cyan-400",
    ],
    violet: [
        "bg-secondary/50",
        "bg-violet-900/50",
        "bg-violet-700/60",
        "bg-violet-500/70",
        "bg-violet-400",
    ],
    pink: [
        "bg-secondary/50",
        "bg-pink-900/50",
        "bg-pink-700/60",
        "bg-pink-500/70",
        "bg-pink-400",
    ],
    green: [
        "bg-secondary/50",
        "bg-green-900/50",
        "bg-green-700/60",
        "bg-green-500/70",
        "bg-green-400",
    ],
};

// Fetcher for SWR
const fetcher = (url: string) => fetch(url).then((res) => res.json());

// Generate mock data for demo/fallback
function generateMockData(): ContributionDay[] {
    const days: ContributionDay[] = [];
    const today = new Date();

    for (let i = 364; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        // Random contribution count with realistic distribution
        const random = Math.random();
        let count = 0;
        let level: 0 | 1 | 2 | 3 | 4 = 0;

        if (random > 0.3) {
            count = Math.floor(Math.random() * 15);
            if (count === 0) level = 0;
            else if (count < 3) level = 1;
            else if (count < 6) level = 2;
            else if (count < 10) level = 3;
            else level = 4;
        }

        days.push({
            date: date.toISOString().split("T")[0],
            count,
            level,
        });
    }

    return days;
}

export function GitHubCalendar({
    username,
    className,
    colorScheme = "cyan"
}: GitHubCalendarProps) {
    // Fetch contributions from API route
    const { data, error, isLoading } = useSWR(
        username ? `/api/github/contributions?username=${username}` : null,
        fetcher,
        {
            revalidateOnFocus: false,
            revalidateOnReconnect: false,
            dedupingInterval: 3600000, // 1 hour
        }
    );

    // Use mock data if no API response
    const contributions = useMemo(() => {
        if (data?.contributions) return data.contributions as ContributionDay[];
        return generateMockData();
    }, [data]);

    const colors = levelColors[colorScheme];

    // Group by weeks
    const weeks = useMemo(() => {
        const result: ContributionDay[][] = [];
        let currentWeek: ContributionDay[] = [];

        contributions.forEach((day, i) => {
            const date = new Date(day.date);
            const dayOfWeek = date.getDay();

            if (i === 0) {
                // Pad the first week
                for (let j = 0; j < dayOfWeek; j++) {
                    currentWeek.push({ date: "", count: 0, level: 0 });
                }
            }

            currentWeek.push(day);

            if (dayOfWeek === 6 || i === contributions.length - 1) {
                result.push(currentWeek);
                currentWeek = [];
            }
        });

        return result;
    }, [contributions]);

    // Calculate total contributions
    const totalContributions = useMemo(() => {
        return contributions.reduce((sum, day) => sum + day.count, 0);
    }, [contributions]);

    // Prevent hydration mismatch by only rendering calendar on client
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    // Show skeleton during SSR
    if (!mounted) {
        return (
            <div className={cn("space-y-4", className)}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">
                            --- contributions
                        </span>
                        <span className="text-xs text-muted-foreground">
                            in the last year
                        </span>
                    </div>
                </div>
                <div className="h-24 w-full animate-pulse rounded-lg bg-secondary/50" />
            </div>
        );
    }

    return (
        <div className={cn("space-y-4", className)}>
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                        {totalContributions.toLocaleString()} contributions
                    </span>
                    <span className="text-xs text-muted-foreground">
                        in the last year
                    </span>
                </div>
                {isLoading && (
                    <span className="text-xs text-muted-foreground animate-pulse">
                        Loading...
                    </span>
                )}
            </div>

            {/* Calendar Grid */}
            <div className="overflow-x-auto scrollbar-thin pb-2">
                <div className="flex gap-1">
                    {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                            {week.map((day, dayIndex) => (
                                <motion.div
                                    key={`${weekIndex}-${dayIndex}`}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                        delay: weekIndex * 0.01 + dayIndex * 0.005,
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 20,
                                    }}
                                    whileHover={{ scale: 1.3, zIndex: 10 }}
                                    className={cn(
                                        "h-3 w-3 rounded-sm transition-colors",
                                        day.date ? colors[day.level] : "bg-transparent",
                                        day.count > 0 && "cursor-pointer"
                                    )}
                                    title={day.date ? `${day.date}: ${day.count} contributions` : ""}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                {colors.map((color, i) => (
                    <div
                        key={i}
                        className={cn("h-3 w-3 rounded-sm", color)}
                    />
                ))}
                <span>More</span>
            </div>
        </div>
    );
}
