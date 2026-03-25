import { cn } from "@/lib/utils";
import type { Stats } from "@/types/game";

interface StatBlockProps {
  stats: Stats;
  bonusHp?: number;
  className?: string;
  compact?: boolean;
}

const STAT_KEYS: (keyof Stats)[] = ["M", "HL", "HT", "F", "R", "V", "LD"];

const STAT_LABELS: Record<keyof Stats, { ptBR: string; en: string }> = {
  M: { ptBR: "MOV", en: "MOV" },
  HL: { ptBR: "H.L", en: "F.S" },
  HT: { ptBR: "H.T", en: "S.S" },
  F: { ptBR: "FOR", en: "STR" },
  R: { ptBR: "RES", en: "RES" },
  V: { ptBR: "VID", en: "VIT" },
  LD: { ptBR: "LID", en: "LDR" },
};

export function StatBlock({ stats, bonusHp = 0, className, compact }: StatBlockProps) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {STAT_KEYS.map((key) => {
        const value = key === "V" ? stats[key] + bonusHp : stats[key];
        return (
          <div
            key={key}
            className={cn(
              "stat-badge",
              compact && "px-1.5 py-0.5 min-w-[36px]"
            )}
          >
            <div className={cn("stat-badge-label", compact && "text-[0.5rem]")}>
              {STAT_LABELS[key].ptBR}
            </div>
            <div className={cn("stat-badge-value", compact && "text-sm")}>
              {value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
