"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Command as CommandIcon,
    Download,
    FileText,
    Mail,
    Rss,
    Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from "@/components/ui/command";
import { navigationConfig } from "@/config/navigation.config";
import { siteConfig } from "@/config/site.config";
import { trackEvent } from "@/lib/events";

interface LinkItem {
    label: string;
    href: string;
    shortcut?: string;
    icon: React.ComponentType<{ className?: string }>;
    external?: boolean;
}

const extraLinks: LinkItem[] = [
    {
        label: "llms.txt",
        href: "/llms.txt",
        shortcut: "L",
        icon: FileText,
        external: true,
    },
    {
        label: "RSS Feed",
        href: "/rss",
        shortcut: "R",
        icon: Rss,
        external: true,
    },
    {
        label: "Download vCard",
        href: "/vcard",
        shortcut: "V",
        icon: Download,
        external: true,
    },
];

export function CommandMenu() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");

    const navItems = useMemo<LinkItem[]>(() => {
        return navigationConfig.mainNav.map((item) => ({
            label: item.label,
            href: item.href,
            shortcut: item.label.charAt(0).toUpperCase(),
            icon: item.icon || FileText,
        }));
    }, []);

    useEffect(() => {
        const down = (event: KeyboardEvent) => {
            if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                setOpen((current) => {
                    const next = !current;
                    if (next) {
                        trackEvent({
                            name: "open_command_menu",
                            properties: { method: "keyboard" },
                        });
                    }
                    return next;
                });
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    useEffect(() => {
        if (!open || searchValue.trim().length < 2) {
            return;
        }

        const timeout = window.setTimeout(() => {
            trackEvent({
                name: "command_menu_search",
                properties: { queryLength: searchValue.trim().length },
            });
        }, 400);

        return () => window.clearTimeout(timeout);
    }, [open, searchValue]);

    const handleNavigate = (item: LinkItem) => {
        setOpen(false);

        trackEvent({
            name: "command_menu_action",
            properties: {
                action: "navigate",
                target: item.href,
            },
        });

        if (item.external) {
            window.open(item.href, "_blank", "noopener,noreferrer");
            return;
        }

        router.push(item.href);
    };

    const copyEmail = async () => {
        setOpen(false);

        try {
            await navigator.clipboard.writeText(siteConfig.social.email);
            trackEvent({
                name: "command_menu_action",
                properties: { action: "copy_email" },
            });
        } catch {
            // Ignore clipboard errors to avoid interrupting interaction flow.
        }
    };

    return (
        <>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                    setOpen(true);
                    trackEvent({
                        name: "open_command_menu",
                        properties: { method: "click" },
                    });
                }}
                className="group relative gap-2 text-muted-foreground hover:text-foreground"
            >
                <Search className="h-4 w-4" />
                <span className="hidden lg:inline">Search</span>
                <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground lg:inline-flex">
                    <CommandIcon className="h-3 w-3" />K
                </kbd>
            </Button>

            <CommandDialog open={open} onOpenChange={setOpen}>
                <CommandInput
                    placeholder="Type a command or search..."
                    value={searchValue}
                    onValueChange={setSearchValue}
                />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>

                    <CommandGroup heading="Navigation">
                        {navItems.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleNavigate(item)}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                <span>{item.label}</span>
                                <CommandShortcut>⌘{item.shortcut}</CommandShortcut>
                            </CommandItem>
                        ))}
                    </CommandGroup>

                    <CommandGroup heading="Resources">
                        {extraLinks.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleNavigate(item)}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                <span>{item.label}</span>
                            </CommandItem>
                        ))}
                    </CommandGroup>

                    <CommandGroup heading="Actions">
                        <CommandItem onSelect={copyEmail}>
                            <Mail className="mr-2 h-4 w-4" />
                            <span>Copy email address</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    );
}
