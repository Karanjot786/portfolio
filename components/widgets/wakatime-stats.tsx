"use client";

import useSWR from "swr";
import { motion } from "framer-motion";
import { Clock, Code2, Calendar, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

interface WakatimeStats {
    totalSeconds: number;
    dailyAverage: number;
    bestDay: {
        date: string;
        seconds: number;
    };
    languages: Array<{
        name: string;
        percent: number;
        color: string;
    }>;
}

interface WakatimeStatsProps {
    className?: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

// Helper to format seconds into readable time
function formatTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours === 0) return `${minutes}m`;
    if (minutes === 0) return `${hours}h`;
    return `${hours}h ${minutes}m`;
}

// Mock data for demo/fallback
const mockData: WakatimeStats = {
    totalSeconds: 126000, // 35 hours
    dailyAverage: 18000, // 5 hours
    bestDay: {
        date: "2024-12-15",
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

export function WakatimeStats({ className }: WakatimeStatsProps) {
    const { data, error, isLoading } = useSWR<WakatimeStats>(
        "/api/wakatime/stats",
        fetcher,
        {
            revalidateOnFocus: false,
            dedupingInterval: 3600000, // 1 hour
        }
    );

    const stats = data || mockData;

    if (isLoading) {
        return (
            <div className={cn("rounded-xl border border-border bg-card/50 p-6", className)}>
                <div className="space-y-4">
                    <div className="h-5 w-32 animate-pulse rounded bg-secondary" />
                    <div className="grid grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-8 w-16 animate-pulse rounded bg-secondary" />
                                <div className="h-3 w-20 animate-pulse rounded bg-secondary" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("rounded-xl border border-border bg-card/50 p-6", className)}
        >
            {/* Header */}
            <div className="flex items-center gap-2 mb-6">
                <Coffee className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                    Coding Activity
                </span>
                <span className="text-xs text-muted-foreground">Last 7 days</span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <StatCard
                    icon={<Clock className="h-4 w-4" />}
                    value={formatTime(stats.totalSeconds)}
                    label="Total Time"
                />
                <StatCard
                    icon={<Calendar className="h-4 w-4" />}
                    value={formatTime(stats.dailyAverage)}
                    label="Daily Avg"
                />
                <StatCard
                    icon={<Code2 className="h-4 w-4" />}
                    value={formatTime(stats.bestDay.seconds)}
                    label="Best Day"
                />
            </div>

            {/* Languages */}
            <div className="space-y-3">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Languages
                </span>
                <div className="space-y-2">
                    {stats.languages.slice(0, 4).map((lang, i) => (
                        <motion.div
                            key={lang.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3"
                        >
                            {/* Color dot */}
                            <div
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: lang.color }}
                            />
                            {/* Language name */}
                            <span className="flex-1 text-sm text-foreground">
                                {lang.name}
                            </span>
                            {/* Progress bar */}
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-secondary">
                                <motion.div
                                    className="h-full rounded-full"
                                    style={{ backgroundColor: lang.color }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${lang.percent}%` }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                />
                            </div>
                            {/* Percentage */}
                            <span className="w-10 text-right text-xs text-muted-foreground">
                                {lang.percent}%
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

interface StatCardProps {
    icon: React.ReactNode;
    value: string;
    label: string;
}

function StatCard({ icon, value, label }: StatCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center"
        >
            <div className="flex items-center justify-center gap-1 text-primary mb-1">
                {icon}
            </div>
            <p className="text-xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </motion.div>
    );
}
