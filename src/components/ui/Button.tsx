"use client";

import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "default",
  size = "md",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn-fantasy inline-flex items-center justify-center gap-2 transition-all",
        variant === "primary" && "btn-fantasy-primary",
        variant === "danger" &&
          "border-[var(--accent-blood)] text-[var(--accent-fire)] hover:border-[var(--accent-fire)] hover:shadow-[var(--shadow-glow-fire)]",
        variant === "ghost" &&
          "border-transparent bg-transparent hover:bg-[var(--bg-secondary)] hover:border-[var(--border-ornate)]",
        size === "sm" && "text-xs px-3 py-1.5",
        size === "md" && "text-sm px-4 py-2",
        size === "lg" && "text-base px-6 py-3",
        disabled && "opacity-40 cursor-not-allowed pointer-events-none",
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
