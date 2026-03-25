"use client";

import { useTeamStore } from "@/store/team-store";
import { TEAM_BUDGET } from "@/lib/budget";

export function useBudget() {
  const team = useTeamStore((s) => s.team);
  const getTotalSpent = useTeamStore((s) => s.getTotalSpent);
  const getRemaining = useTeamStore((s) => s.getRemaining);

  const spent = getTotalSpent();
  const remaining = getRemaining();
  const percentage = Math.min((spent / TEAM_BUDGET) * 100, 100);
  const isOverBudget = remaining < 0;

  return {
    budget: TEAM_BUDGET,
    spent,
    remaining,
    percentage,
    isOverBudget,
    characterCount: team.characters.length,
  };
}
