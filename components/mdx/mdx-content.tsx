"use client";

import * as runtime from "react/jsx-runtime";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useRef } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

// Code block component with copy functionality
function CodeBlock({
    children,
    className,
    ...props
}: React.HTMLAttributes<HTMLPreElement>) {
    const [copied, setCopied] = useState(false);
    const preRef = useRef<HTMLPreElement>(null);

    const handleCopy = async () => {
        const code = preRef.current?.textContent || "";
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="group relative my-6">
            <pre
                ref={preRef}
                className={cn(
                    "overflow-x-auto rounded-lg border border-border bg-[#1a1a1a] p-4 text-sm leading-relaxed",
                    className
                )}
                {...props}
            >
                {children}
            </pre>
            <button
                onClick={handleCopy}
                className={cn(
                    "absolute right-3 top-3 rounded-md p-2 transition-all",
                    "opacity-0 group-hover:opacity-100",
                    copied
                        ? "bg-green-500/20 text-green-400"
                        : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
                )}
                aria-label="Copy code"
            >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
        </div>
    );
}

// Simple, clean MDX components
const mdxComponents = {
    Image,
    Link,
    a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
        const isInternal = href?.startsWith("/");

        if (isInternal) {
            return (
                <Link
                    href={href!}
                    className="text-primary hover:underline"
                    {...props}
                >
                    {children}
                </Link>
            );
        }
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
                {...props}
            >
                {children}
            </a>
        );
    },
    h1: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h1 id={id} className="text-3xl font-bold tracking-tight mb-6 text-foreground" {...props}>
            {children}
        </h1>
    ),
    h2: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h2 id={id} className="text-2xl font-semibold tracking-tight mt-10 mb-4 text-foreground" {...props}>
            {children}
        </h2>
    ),
    h3: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h3 id={id} className="text-xl font-semibold tracking-tight mt-8 mb-3 text-foreground" {...props}>
            {children}
        </h3>
    ),
    h4: ({ children, id, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h4 id={id} className="text-lg font-medium mt-6 mb-2 text-foreground" {...props}>
            {children}
        </h4>
    ),
    p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
        <p className="leading-7 my-4 text-muted-foreground" {...props}>
            {children}
        </p>
    ),
    ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
        <ul className="my-4 ml-6 list-disc space-y-2 text-muted-foreground" {...props}>
            {children}
        </ul>
    ),
    ol: ({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
        <ol className="my-4 ml-6 list-decimal space-y-2 text-muted-foreground" {...props}>
            {children}
        </ol>
    ),
    li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
        <li className="leading-7" {...props}>
            {children}
        </li>
    ),
    blockquote: ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
        <blockquote
            className="my-6 border-l-2 border-border pl-4 italic text-muted-foreground"
            {...props}
        >
            {children}
        </blockquote>
    ),
    code: ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => {
        const isCodeBlock = className?.includes("language-") || className?.includes("data-language");

        if (isCodeBlock) {
            return <code className={className} {...props}>{children}</code>;
        }

        return (
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground" {...props}>
                {children}
            </code>
        );
    },
    pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => {
        return <CodeBlock {...props}>{children}</CodeBlock>;
    },
    strong: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <strong className="font-semibold text-foreground" {...props}>
            {children}
        </strong>
    ),
    em: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
        <em className="italic" {...props}>
            {children}
        </em>
    ),
    hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
        <hr className="my-8 border-border" {...props} />
    ),
    figure: ({ children, ...props }: React.HTMLAttributes<HTMLElement> & { "data-rehype-pretty-code-figure"?: string }) => {
        if (props["data-rehype-pretty-code-figure"] !== undefined) {
            return <>{children}</>;
        }
        return <figure {...props}>{children}</figure>;
    },
    table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
        <div className="my-6 overflow-x-auto">
            <table className="w-full text-sm border-collapse" {...props}>{children}</table>
        </div>
    ),
    th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
        <th className="border border-border bg-muted px-4 py-2 text-left font-medium text-foreground" {...props}>
            {children}
        </th>
    ),
    td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
        <td className="border border-border px-4 py-2 text-muted-foreground" {...props}>
            {children}
        </td>
    ),
};

function useMDXComponent(code: string) {
    const fn = useMemo(() => {
        try {
            // eslint-disable-next-line @typescript-eslint/no-implied-eval
            const func = new Function(code);
            return func.call(null, runtime).default;
        } catch (error) {
            console.error("Error rendering MDX:", error);
            return () => null;
        }
    }, [code]);
    return fn;
}

interface MDXContentProps {
    code: string;
    components?: Record<string, React.ComponentType>;
}

export function MDXContent({ code, components = {} }: MDXContentProps) {
    const Component = useMDXComponent(code);

    if (!Component) {
        return <div className="text-muted-foreground">Failed to load content</div>;
    }

    return <Component components={{ ...mdxComponents, ...components }} />;
}
