"use client";

import useSWR from "swr";
import { motion } from "framer-motion";
import Image from "next/image";
import { Music, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpotifyTrack {
    isPlaying: boolean;
    title: string;
    artist: string;
    album: string;
    albumImageUrl: string;
    songUrl: string;
}

interface SpotifyNowPlayingProps {
    className?: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function SpotifyNowPlaying({ className }: SpotifyNowPlayingProps) {
    const { data, error, isLoading } = useSWR<SpotifyTrack>(
        "/api/spotify/now-playing",
        fetcher,
        {
            refreshInterval: 30000, // Refresh every 30 seconds
            revalidateOnFocus: true,
        }
    );

    if (isLoading) {
        return (
            <div className={cn("rounded-xl border border-border bg-card/50 p-4", className)}>
                <div className="flex items-center gap-4">
                    <div className="h-16 w-16 animate-pulse rounded-lg bg-secondary" />
                    <div className="flex-1 space-y-2">
                        <div className="h-4 w-32 animate-pulse rounded bg-secondary" />
                        <div className="h-3 w-24 animate-pulse rounded bg-secondary" />
                    </div>
                </div>
            </div>
        );
    }

    if (!data || error || !data.isPlaying) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("rounded-xl border border-border bg-card/50 p-4", className)}
            >
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary">
                        <Music className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">
                            Not Playing
                        </p>
                        <p className="text-xs text-muted-foreground/70">Spotify</p>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.a
            href={data.songUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            className={cn(
                "group block rounded-xl border border-border bg-card/50 p-4 transition-all hover:border-green-500/50 hover:bg-card",
                className
            )}
        >
            <div className="flex items-center gap-4">
                {/* Album Art */}
                <motion.div
                    className="relative h-16 w-16 overflow-hidden rounded-lg"
                    whileHover={{ rotate: 5 }}
                >
                    <Image
                        src={data.albumImageUrl}
                        alt={data.album}
                        fill
                        className="object-cover"
                    />
                    {/* Playing indicator */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                        <Pause className="h-6 w-6 text-white" />
                    </div>
                </motion.div>

                {/* Track Info */}
                <div className="flex-1 overflow-hidden">
                    <div className="flex items-center gap-2">
                        {/* Equalizer Animation */}
                        <div className="flex h-3 items-end gap-0.5">
                            {[1, 2, 3].map((bar) => (
                                <motion.div
                                    key={bar}
                                    className="w-0.5 rounded-full bg-green-500"
                                    animate={{
                                        height: ["4px", "12px", "6px", "10px", "4px"],
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                        delay: bar * 0.1,
                                    }}
                                />
                            ))}
                        </div>
                        <span className="text-xs font-medium text-green-500">Playing</span>
                    </div>
                    <p className="mt-1 truncate text-sm font-medium text-foreground">
                        {data.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                        {data.artist}
                    </p>
                </div>
            </div>
        </motion.a>
    );
}
