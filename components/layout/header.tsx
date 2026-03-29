"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Menu, X, Sparkles, Search, Home, FileText, FolderKanban, Box, Mail, Command as CommandIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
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


// Map icon names to actual icons for command items
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Home,
    FileText,
    FolderKanban,
    Box,
    Mail,
};

// Use navigation config for nav links
const navLinks = navigationConfig.mainNav.filter(item => item.href !== "/#contact").map(item => ({
    href: item.href,
    label: item.label,
    icon: item.icon || Home,
}));

// Command items with shortcuts
const commandItems = navigationConfig.mainNav.map((item, index) => ({
    href: item.href,
    label: item.label,
    icon: item.icon || Home,
    shortcut: item.label.charAt(0).toUpperCase(),
}));

export function Header() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [commandOpen, setCommandOpen] = useState(false);

    // Keyboard shortcut for command palette (Cmd+K or Ctrl+K)
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setCommandOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const handleCommandSelect = (href: string) => {
        setCommandOpen(false);
        router.push(href);
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50"
        >
            <div className="mx-auto max-w-7xl px-6 py-4">
                <motion.nav
                    className="flex items-center justify-between rounded-2xl border border-border/50 bg-background/80 px-6 py-3 backdrop-blur-xl"
                    style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}
                    whileHover={{ borderColor: "rgba(0, 255, 255, 0.2)" }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Magnetic Logo */}
                    <MagneticLogo />

                    {/* Desktop Navigation with staggered entrance */}
                    <motion.ul
                        className="hidden items-center gap-1 md:flex"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.1, delayChildren: 0.3 }
                            }
                        }}
                    >
                        {navLinks.map((link, index) => (
                            <motion.li
                                key={link.href}
                                variants={{
                                    hidden: { opacity: 0, y: -10 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                <NavLink href={link.href} isActive={pathname === link.href}>
                                    {link.label}
                                </NavLink>
                            </motion.li>
                        ))}
                    </motion.ul>

                    {/* Right side actions */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Search Button */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, type: "spring" }}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setCommandOpen(true)}
                                    className="group relative gap-2 text-muted-foreground hover:text-foreground"
                                >
                                    <Search className="h-4 w-4" />
                                    <span className="hidden lg:inline">Search</span>
                                    <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground lg:inline-flex">
                                        <CommandIcon className="h-3 w-3" />K
                                    </kbd>
                                    {/* Glow on hover */}
                                    <motion.div
                                        className="absolute inset-0 -z-10 rounded-md opacity-0"
                                        style={{ background: "radial-gradient(circle, rgba(0,255,255,0.15) 0%, transparent 70%)" }}
                                        whileHover={{ opacity: 1 }}
                                    />
                                </Button>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            className="hidden md:block"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                            onHoverStart={() => setIsHovering(true)}
                            onHoverEnd={() => setIsHovering(false)}
                        >
                            <motion.div
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    asChild
                                    className="relative overflow-hidden bg-primary text-primary-foreground group"
                                >
                                    <Link href="/#contact" className="flex items-center gap-2">
                                        {/* Animated sparkle icon */}
                                        <motion.div
                                            animate={isHovering ? {
                                                rotate: [0, 15, -15, 0],
                                                scale: [1, 1.2, 1]
                                            } : {}}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <Sparkles className="h-4 w-4" />
                                        </motion.div>
                                        <span>Get in Touch</span>

                                        {/* Glow effect on hover */}
                                        <motion.div
                                            className="absolute inset-0 -z-10 opacity-0 blur-xl"
                                            style={{ background: "radial-gradient(circle, rgba(0,255,255,0.4) 0%, transparent 70%)" }}
                                            animate={{ opacity: isHovering ? 1 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </Link>
                                </Button>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Animated Mobile Menu Button */}
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild className="md:hidden">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Button variant="ghost" size="icon" className="relative">
                                    <AnimatePresence mode="wait">
                                        {isOpen ? (
                                            <motion.div
                                                key="close"
                                                initial={{ rotate: -90, opacity: 0 }}
                                                animate={{ rotate: 0, opacity: 1 }}
                                                exit={{ rotate: 90, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <X className="h-5 w-5" />
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="menu"
                                                initial={{ rotate: 90, opacity: 0 }}
                                                animate={{ rotate: 0, opacity: 1 }}
                                                exit={{ rotate: -90, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <Menu className="h-5 w-5" />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                            </motion.div>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-full border-border/50 bg-background/95 backdrop-blur-xl"
                        >
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <SheetDescription className="sr-only">Site navigation links</SheetDescription>
                            <nav className="mt-12 flex flex-col gap-6">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.href}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: index * 0.1,
                                            type: "spring",
                                            stiffness: 100
                                        }}
                                    >
                                        <motion.div
                                            whileHover={{ x: 10, scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                className={cn(
                                                    "block text-3xl font-semibold transition-colors",
                                                    pathname === link.href
                                                        ? "gradient-text"
                                                        : "text-muted-foreground hover:text-foreground"
                                                )}
                                            >
                                                {link.label}
                                                {pathname === link.href && (
                                                    <motion.span
                                                        className="ml-2 inline-block"
                                                        animate={{ rotate: [0, 10, -10, 0] }}
                                                        transition={{ repeat: Infinity, duration: 2 }}
                                                    >
                                                        ✦
                                                    </motion.span>
                                                )}
                                            </Link>
                                        </motion.div>
                                    </motion.div>
                                ))}
                                <motion.div
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: navLinks.length * 0.1, type: "spring" }}
                                    className="mt-6"
                                >
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Button
                                            asChild
                                            size="lg"
                                            className="w-full bg-primary text-primary-foreground"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <Link href="/#contact" className="flex items-center justify-center gap-2">
                                                <Sparkles className="h-4 w-4" />
                                                Get in Touch
                                            </Link>
                                        </Button>
                                    </motion.div>
                                </motion.div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </motion.nav>
            </div>

            {/* Command Palette Dialog */}
            <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
                <CommandInput placeholder="Type a command or search..." />
                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Navigation">
                        {commandItems.map((item) => (
                            <CommandItem
                                key={item.href}
                                onSelect={() => handleCommandSelect(item.href)}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                <span>{item.label}</span>
                                <CommandShortcut>⌘{item.shortcut}</CommandShortcut>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </motion.header>
    );
}

// Magnetic Logo Component
function MagneticLogo() {
    const ref = useRef<HTMLAnchorElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 150, damping: 15 });
    const springY = useSpring(y, { stiffness: 150, damping: 15 });

    // Easter egg: 5 clicks secret
    const [clickCount, setClickCount] = useState(0);
    const [showSecret, setShowSecret] = useState(false);
    const [isBouncing, setIsBouncing] = useState(false);
    const clickTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.15);
        y.set((e.clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleClick = (e: React.MouseEvent) => {
        if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);

        const newCount = clickCount + 1;
        setClickCount(newCount);

        clickTimeoutRef.current = setTimeout(() => setClickCount(0), 2000);

        if (newCount >= 5) {
            e.preventDefault();
            setIsBouncing(true);
            setShowSecret(true);
            setClickCount(0);
            setTimeout(() => {
                setIsBouncing(false);
                setShowSecret(false);
            }, 3000);
        }
    };

    return (
        <div className="relative">
            <Link
                ref={ref}
                href="/"
                className="group relative block"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
            >
                <motion.span
                    className="text-xl font-bold tracking-tight inline-block"
                    style={{ x: springX, y: springY }}
                    animate={isBouncing ? { scale: [1, 1.3, 0.9, 1.1, 1], rotate: [0, -10, 10, -5, 0] } : {}}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.span
                        className="gradient-text inline-block"
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.3 }}
                    >
                        K
                    </motion.span>
                    <span className="text-foreground">aranjot</span>
                </motion.span>

                {/* Glow effect behind logo on hover */}
                <motion.div
                    className="absolute -inset-2 -z-10 rounded-lg opacity-0 blur-md"
                    style={{ background: "radial-gradient(circle, rgba(0,255,255,0.3) 0%, transparent 70%)" }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                />
            </Link>

            {/* Click counter */}
            <AnimatePresence>
                {clickCount > 0 && clickCount < 5 && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1 -right-3 flex items-center justify-center w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold"
                    >
                        {clickCount}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Secret message */}
            <AnimatePresence>
                {showSecret && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.9 }}
                        className="absolute top-full left-0 mt-3 px-3 py-2 rounded-lg bg-card border border-border shadow-xl whitespace-nowrap z-50"
                    >
                        <span className="text-sm">🎯 Persistent! I like that 😄</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}


interface NavLinkProps {
    href: string;
    children: React.ReactNode;
    isActive?: boolean;
}

function NavLink({ href, children, isActive }: NavLinkProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Link
            href={href}
            className={cn(
                "relative px-4 py-2 text-sm font-medium transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.span
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative z-10 inline-block"
            >
                {children}
            </motion.span>

            {/* Active indicator with layout animation */}
            {isActive && (
                <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-lg bg-secondary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}

            {/* Animated underline on hover */}
            <motion.div
                className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered && !isActive ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />

            {/* Subtle glow on hover */}
            <motion.div
                className="absolute inset-0 -z-10 rounded-lg opacity-0"
                style={{ background: "radial-gradient(circle, rgba(0,255,255,0.1) 0%, transparent 70%)" }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.2 }}
            />
        </Link>
    );
}
