"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CoinDisplay } from "@/components/ui/CoinDisplay";
import { Button } from "@/components/ui/Button";
import { weapons } from "@/data/weapons";
import { armors } from "@/data/armors";
import { magicItems } from "@/data/magic-items";
import { necklaces } from "@/data/necklaces";
import { rings } from "@/data/rings";
import { consumables } from "@/data/consumables";
import { useUIStore } from "@/store/ui-store";
import { localized, cn } from "@/lib/utils";
import type { EquipmentBase, Ability } from "@/types/game";

type Category = "weapons" | "armors" | "magic-items" | "necklaces" | "rings" | "consumables";

const CATEGORIES: { id: Category; labelPtBR: string; labelEn: string }[] = [
  { id: "weapons", labelPtBR: "Armas", labelEn: "Weapons" },
  { id: "armors", labelPtBR: "Armaduras", labelEn: "Armors" },
  { id: "magic-items", labelPtBR: "Itens Mágicos", labelEn: "Magic Items" },
  { id: "necklaces", labelPtBR: "Colares", labelEn: "Necklaces" },
  { id: "rings", labelPtBR: "Anéis", labelEn: "Rings" },
  { id: "consumables", labelPtBR: "Consumíveis", labelEn: "Consumables" },
];

function getItems(category: Category): EquipmentBase[] {
  switch (category) {
    case "weapons": return weapons;
    case "armors": return armors;
    case "magic-items": return magicItems;
    case "necklaces": return necklaces;
    case "rings": return rings;
    case "consumables": return consumables;
  }
}

function AbilityDisplay({ ability, locale }: { ability: Ability; locale: string }) {
  return (
    <div className="ml-3 mb-1.5 last:mb-0">
      <span className="text-sm font-bold text-[var(--accent-gold-light)]">
        {localized(ability.name, locale)}
      </span>
      {ability.paCost !== undefined && (
        <Badge variant="neutral" size="sm" className="ml-1">
          {ability.paCost} P.A.
        </Badge>
      )}
      <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
        {localized(ability.description, locale)}
      </p>
    </div>
  );
}

export default function EquipamentosPage() {
  const locale = useUIStore((s) => s.locale);
  const isEn = locale === "en";
  const [activeCategory, setActiveCategory] = useState<Category>("weapons");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const items = getItems(activeCategory).filter((item) => {
    if (!searchTerm) return true;
    return localized(item.name, locale).toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <>
      <Header />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-8">
        <h1 className="font-heading text-3xl text-[var(--accent-gold-light)] mb-2">
          {isEn ? "Equipment Catalog" : "Catálogo de Equipamentos"}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          {isEn
            ? "Complete reference of all available equipment in the game."
            : "Referência completa de todos os equipamentos disponíveis no jogo."}
        </p>

        {/* Category tabs */}
        <div className="flex overflow-x-auto gap-1 pb-2 mb-4 border-b border-[var(--border-subtle)]">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setSearchTerm(""); setExpandedId(null); }}
              className={cn(
                "tab-fantasy shrink-0",
                activeCategory === cat.id && "tab-fantasy-active"
              )}
            >
              {isEn ? cat.labelEn : cat.labelPtBR}
              <span className="ml-1 text-[var(--text-muted)]">
                ({getItems(cat.id).length})
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={isEn ? "Search equipment..." : "Buscar equipamento..."}
          className="w-full mb-6 px-3 py-2 text-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold-dark)] focus:outline-none"
        />

        {/* Items list */}
        <div className="space-y-3">
          {items.map((item) => {
            const isExpanded = expandedId === item.id;
            const isMagical = 'isMagical' in item && (item as { isMagical: boolean }).isMagical;

            return (
              <Card key={item.id} variant="ornate" className="cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : item.id)}>
                <div className="flex items-center justify-between">
                  <div>
                    <span className={cn(
                      "font-heading text-base",
                      isMagical ? "text-magical" : "text-[var(--text-primary)]"
                    )}>
                      {localized(item.name, locale)}
                    </span>
                    {isMagical && (
                      <Badge variant="magic" size="sm" className="ml-2">
                        {isEn ? "Magical" : "Mágico"}
                      </Badge>
                    )}
                  </div>
                  <CoinDisplay amount={item.cost} />
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)]">
                    <p className="text-xs text-[var(--text-secondary)] italic mb-3">
                      {localized(item.description, locale)}
                    </p>

                    {/* Weapon-specific stats */}
                    {'weaponStats' in item && (
                      <div className="grid grid-cols-4 gap-2 mb-3 text-xs">
                        <div className="text-center stat-badge">
                          <div className="stat-badge-label">{isEn ? "Damage" : "Dano"}</div>
                          <div className="stat-badge-value text-sm">{(item as { weaponStats: { damage: string } }).weaponStats.damage}</div>
                        </div>
                        <div className="text-center stat-badge">
                          <div className="stat-badge-label">{isEn ? "Strength" : "Força"}</div>
                          <div className="stat-badge-value text-sm">{(item as { weaponStats: { strength: string } }).weaponStats.strength}</div>
                        </div>
                        <div className="text-center stat-badge">
                          <div className="stat-badge-label">{isEn ? "Pen." : "Pen."}</div>
                          <div className="stat-badge-value text-sm">{(item as { weaponStats: { penetration: string } }).weaponStats.penetration}</div>
                        </div>
                        <div className="text-center stat-badge">
                          <div className="stat-badge-label">{isEn ? "Range" : "Alcance"}</div>
                          <div className="stat-badge-value text-sm">{(item as { weaponStats: { range: string } }).weaponStats.range}</div>
                        </div>
                      </div>
                    )}

                    {/* Abilities */}
                    {item.abilities.length > 0 && (
                      <div>
                        <h4 className="text-xs font-heading text-[var(--text-muted)] uppercase tracking-wider mb-2">
                          {isEn ? "Abilities" : "Habilidades"}
                        </h4>
                        {item.abilities.map((ability, i) => (
                          <AbilityDisplay key={i} ability={ability} locale={locale} />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {items.length === 0 && (
          <p className="text-center text-[var(--text-muted)] py-8">
            {isEn ? "No items found." : "Nenhum item encontrado."}
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
