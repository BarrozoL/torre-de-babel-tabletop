import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "ornate" | "parchment" | "plain";
  className?: string;
  children: React.ReactNode;
}

export function Card({
  variant = "ornate",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "p-4",
        variant === "ornate" && "card-ornate",
        variant === "parchment" && "card-parchment",
        variant === "plain" && "bg-[var(--bg-card)] rounded border border-[var(--border-subtle)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
