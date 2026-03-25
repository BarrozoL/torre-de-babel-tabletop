import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showLabel?: boolean;
  variant?: "gold" | "danger";
}

export function ProgressBar({
  value,
  max,
  className,
  showLabel = true,
  variant = "gold",
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const isOver = value > max;

  return (
    <div className={cn("w-full", className)}>
      <div className="budget-bar-track">
        <div
          className={cn(
            "budget-bar-fill",
            isOver && "!bg-gradient-to-r from-[var(--accent-blood)] to-[var(--accent-fire)]",
            variant === "danger" && "!bg-gradient-to-r from-[var(--accent-blood)] to-[var(--accent-fire)]"
          )}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs">
          <span className={cn(
            "text-[var(--text-secondary)]",
            isOver && "text-[var(--accent-fire)]"
          )}>
            {value.toLocaleString()} / {max.toLocaleString()}
          </span>
          <span className={cn(
            "text-[var(--text-muted)]",
            isOver && "text-[var(--accent-fire)] font-bold"
          )}>
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
}
