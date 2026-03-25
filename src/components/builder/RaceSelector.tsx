"use client";

import { races } from "@/data/races";
import { Card } from "@/components/ui/Card";
import { CoinDisplay } from "@/components/ui/CoinDisplay";
import { StatBlock } from "@/components/ui/StatBlock";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { localized } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import type { RaceId } from "@/types/game";

interface RaceSelectorProps {
  onSelect: (raceId: RaceId) => void;
  remainingBudget: number;
}

export function RaceSelector({ onSelect, remainingBudget }: RaceSelectorProps) {
  const locale = useUIStore((s) => s.locale);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {races.map((race) => {
        const canAfford = remainingBudget >= race.cost;

        return (
          <button
            key={race.id}
            onClick={() => canAfford && onSelect(race.id)}
            disabled={!canAfford}
            className={cn(
              "text-left transition-all group",
              canAfford
                ? "cursor-pointer hover:scale-[1.02]"
                : "opacity-40 cursor-not-allowed"
            )}
          >
            <Card
              variant="ornate"
              className={cn(
                "h-full transition-all",
                canAfford && "group-hover:border-[var(--accent-gold)] group-hover:shadow-[var(--shadow-glow-gold)]"
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <h3
                  className="font-heading text-lg"
                  style={{ color: race.accentColor }}
                >
                  {localized(race.name, locale)}
                </h3>
                <CoinDisplay amount={race.cost} size="md" />
              </div>

              {/* Stats */}
              <StatBlock stats={race.stats} compact className="mb-3" />

              {/* Racial ability */}
              <div className="mt-2">
                <Badge variant="magic" size="sm">
                  {localized(race.racialAbility.name, locale)}
                </Badge>
                <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                  {localized(race.racialAbility.description, locale)}
                </p>
              </div>

              {/* Special traits for ogre */}
              {race.specialTraits && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {race.specialTraits.map((trait) => (
                    <Badge key={localized(trait.name, locale)} variant="fire" size="sm">
                      {localized(trait.name, locale)}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Base size */}
              <div className="mt-2 text-[0.625rem] text-[var(--text-muted)]">
                Base: {race.baseSize}
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
