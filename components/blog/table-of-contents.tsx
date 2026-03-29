"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { List } from "lucide-react";

interface TocHeading {
    id: string;
    text: string;
    level: number;
}

export function TableOfContents() {
    const [headings, setHeadings] = useState<TocHeading[]>([]);
    const [activeId, setActiveId] = useState<string>("");

    // Extract headings from rendered DOM (rehypeSlug adds IDs)
    useEffect(() => {
        const article = document.querySelector("article");
        if (!article) return;

        const elements = article.querySelectorAll("h2[id], h3[id]");
        const items: TocHeading[] = Array.from(elements).map((el) => ({
            id: el.id,
            text: el.textContent ?? "",
            level: el.tagName === "H2" ? 2 : 3,
        }));
        setHeadings(items);
    }, []);

    // Track active heading with IntersectionObserver
    useEffect(() => {
        if (headings.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
        );

        const elements = headings
            .map((h) => document.getElementById(h.id))
            .filter(Boolean) as HTMLElement[];

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [headings]);

    if (headings.length === 0) return null;

    return (
        <nav aria-label="Table of contents" className="w-full">
            <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground">
                <List className="h-4 w-4 text-primary" />
                On this page
            </h4>
            <ul className="space-y-1 border-l border-border">
                {headings.map((heading) => (
                    <li key={heading.id}>
                        <a
                            href={`#${heading.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById(heading.id);
                                if (el) {
                                    el.scrollIntoView({ behavior: "smooth" });
                                    setActiveId(heading.id);
                                }
                            }}
                            className={cn(
                                "block border-l-2 py-1.5 text-sm transition-all duration-200",
                                heading.level === 2 ? "pl-4" : "pl-7",
                                activeId === heading.id
                                    ? "border-primary text-primary font-medium -ml-[1px]"
                                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/50 -ml-[1px]"
                            )}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
