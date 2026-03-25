import { cn } from "@/lib/utils";
import { Coins } from "lucide-react";

interface CoinDisplayProps {
  amount: number;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  className?: string;
}

export function CoinDisplay({
  amount,
  size = "md",
  showIcon = true,
  className,
}: CoinDisplayProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[var(--accent-gold-light)] font-heading",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        size === "lg" && "text-base",
        className
      )}
    >
      {showIcon && (
        <Coins
          size={size === "sm" ? 12 : size === "md" ? 14 : 16}
          className="text-[var(--accent-gold)]"
        />
      )}
      {amount.toLocaleString()}
    </span>
  );
}
