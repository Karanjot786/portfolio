interface ProjectNumberProps {
    number: number;
    className?: string;
}

export function ProjectNumber({ number, className }: ProjectNumberProps) {
    return (
        <span
            className={`pointer-events-none select-none font-display text-[8rem] font-bold leading-none tracking-tighter text-foreground/[0.04] ${className ?? ""}`}
            aria-hidden="true"
        >
            {String(number).padStart(2, "0")}
        </span>
    );
}
