"use client";

import { Coins } from "lucide-react";
import { useBudget } from "@/hooks/use-budget";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

export function BudgetTracker() {
  const { budget, spent, remaining, isOverBudget, characterCount } = useBudget();

  return (
    <div className="card-ornate p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Coins size={18} className="text-[var(--accent-gold)]" />
          <span className="font-heading text-sm text-[var(--text-secondary)]">
            Orçamento da Tropa
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-[var(--text-muted)]">
            {characterCount} guerreiro{characterCount !== 1 ? "s" : ""}
          </span>
          <span
            className={cn(
              "font-heading text-lg",
              isOverBudget
                ? "text-[var(--accent-fire)]"
                : "text-[var(--accent-gold-light)]"
            )}
          >
            {remaining.toLocaleString()}
            <span className="text-xs text-[var(--text-muted)] ml-1">
              restante
            </span>
          </span>
        </div>
      </div>
      <ProgressBar
        value={spent}
        max={budget}
        variant={isOverBudget ? "danger" : "gold"}
      />
    </div>
  );
}
