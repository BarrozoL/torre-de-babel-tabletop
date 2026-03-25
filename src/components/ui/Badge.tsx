import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "magic" | "fire" | "neutral" | "elite";
  size?: "sm" | "md";
  className?: string;
  children: React.ReactNode;
}

export function Badge({
  variant = "neutral",
  size = "sm",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center gap-1 rounded font-heading",
        size === "sm" && "text-xs px-2 py-0.5",
        size === "md" && "text-sm px-2.5 py-1",
        variant === "gold" &&
          "bg-[var(--accent-gold-dark)]/20 text-[var(--accent-gold-light)] border border-[var(--accent-gold-dark)]",
        variant === "magic" &&
          "bg-[var(--accent-magic)]/20 text-[var(--accent-magic-glow)] border border-[var(--accent-magic)]",
        variant === "fire" &&
          "bg-[var(--accent-fire)]/20 text-[var(--accent-fire-glow)] border border-[var(--accent-fire)]",
        variant === "neutral" &&
          "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]",
        variant === "elite" &&
          "bg-gradient-to-r from-[var(--accent-gold-dark)] to-[var(--accent-gold)] text-[#1a1610] border-0 font-bold",
        className
      )}
    >
      {children}
    </span>
  );
}
