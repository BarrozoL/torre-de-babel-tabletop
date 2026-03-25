"use client";

import { useState } from "react";
import { Shield, Swords, Sparkles, CircleDot, Gem, FlaskConical } from "lucide-react";
import type { Character, EquipmentTab } from "@/types/builder";
import type { Armor, Weapon, MagicItem, Necklace, Ring, Consumable, EquipmentBase } from "@/types/game";
import { armors } from "@/data/armors";
import { weapons } from "@/data/weapons";
import { magicItems } from "@/data/magic-items";
import { necklaces } from "@/data/necklaces";
import { rings } from "@/data/rings";
import { consumables } from "@/data/consumables";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CoinDisplay } from "@/components/ui/CoinDisplay";
import { Button } from "@/components/ui/Button";
import { cn, localized } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import { canAddWeaponToSet, canAddConsumable, isRingDuplicate } from "@/lib/validation";

const TABS: { id: EquipmentTab; icon: React.ElementType; labelPtBR: string; labelEn: string }[] = [
  { id: "armor", icon: Shield, labelPtBR: "Armadura", labelEn: "Armor" },
  { id: "weapons", icon: Swords, labelPtBR: "Armas", labelEn: "Weapons" },
  { id: "magic-item", icon: Sparkles, labelPtBR: "Item Mágico", labelEn: "Magic Item" },
  { id: "necklace", icon: CircleDot, labelPtBR: "Colar", labelEn: "Necklace" },
  { id: "rings", icon: Gem, labelPtBR: "Anéis", labelEn: "Rings" },
  { id: "consumables", icon: FlaskConical, labelPtBR: "Consumíveis", labelEn: "Consumables" },
];

interface EquipmentPanelProps {
  character: Character;
  remainingBudget: number;
  isOgre: boolean;
  onEquipArmor: (armor: Armor) => void;
  onEquipWeapon: (weapon: Weapon, setIndex: 0 | 1) => void;
  onEquipMagicItem: (item: MagicItem) => void;
  onEquipNecklace: (necklace: Necklace) => void;
  onEquipRing: (ring: Ring) => void;
  onEquipConsumable: (consumable: Consumable) => void;
  onRemoveArmor: () => void;
  onRemoveWeapon: (setIndex: 0 | 1, slotIndex: 0 | 1) => void;
  onRemoveMagicItem: () => void;
  onRemoveNecklace: () => void;
  onRemoveRing: (index: 0 | 1) => void;
  onRemoveConsumable: (index: number) => void;
}

function ItemCard({
  item,
  onSelect,
  isSelected,
  isDisabled,
  locale,
  extra,
}: {
  item: EquipmentBase;
  onSelect: () => void;
  isSelected?: boolean;
  isDisabled?: boolean;
  locale: string;
  extra?: React.ReactNode;
}) {
  return (
    <button
      onClick={onSelect}
      disabled={isDisabled}
      className={cn(
        "text-left w-full p-3 rounded border transition-all",
        isSelected
          ? "border-[var(--accent-gold)] bg-[var(--accent-gold-dark)]/10"
          : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-ornate)]",
        isDisabled && "opacity-30 cursor-not-allowed"
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <span className={cn(
          "font-heading text-sm",
          'isMagical' in item && (item as { isMagical: boolean }).isMagical ? "text-magical" : "text-[var(--text-primary)]"
        )}>
          {localized(item.name, locale)}
        </span>
        <CoinDisplay amount={item.cost} size="sm" />
      </div>
      {extra}
      <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">
        {localized(item.description, locale)}
      </p>
      {isSelected && (
        <Badge variant="gold" size="sm" className="mt-2">
          {locale === "en" ? "Equipped" : "Equipado"}
        </Badge>
      )}
    </button>
  );
}

export function EquipmentPanel({
  character,
  remainingBudget,
  isOgre,
  onEquipArmor,
  onEquipWeapon,
  onEquipMagicItem,
  onEquipNecklace,
  onEquipRing,
  onEquipConsumable,
  onRemoveArmor,
  onRemoveWeapon,
  onRemoveMagicItem,
  onRemoveNecklace,
  onRemoveRing,
  onRemoveConsumable,
}: EquipmentPanelProps) {
  const [activeTab, setActiveTab] = useState<EquipmentTab>("armor");
  const [activeWeaponSet, setActiveWeaponSet] = useState<0 | 1>(0);
  const [searchTerm, setSearchTerm] = useState("");
  const locale = useUIStore((s) => s.locale);

  const filterItems = <T extends EquipmentBase>(items: T[]) =>
    items.filter((item) => {
      if (!searchTerm) return true;
      const name = localized(item.name, locale).toLowerCase();
      return name.includes(searchTerm.toLowerCase());
    });

  return (
    <div>
      {/* Tabs */}
      <div className="flex overflow-x-auto gap-1 pb-2 mb-4 border-b border-[var(--border-subtle)]">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchTerm(""); }}
            className={cn(
              "tab-fantasy flex items-center gap-1.5 shrink-0",
              activeTab === tab.id && "tab-fantasy-active"
            )}
          >
            <tab.icon size={14} />
            {locale === "en" ? tab.labelEn : tab.labelPtBR}
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={locale === "en" ? "Search..." : "Buscar..."}
        className="w-full mb-4 px-3 py-2 text-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold-dark)] focus:outline-none"
      />

      {/* Currently equipped */}
      {activeTab === "armor" && character.armor && (
        <div className="mb-4 p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--accent-gold-light)]">
              {locale === "en" ? "Equipped:" : "Equipado:"} {localized(character.armor.name, locale)}
            </span>
            <Button variant="ghost" size="sm" onClick={onRemoveArmor}>
              {locale === "en" ? "Remove" : "Remover"}
            </Button>
          </div>
        </div>
      )}

      {activeTab === "magic-item" && character.magicItem && (
        <div className="mb-4 p-2 border border-[var(--accent-magic)] rounded bg-[var(--accent-magic)]/10">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--accent-magic-glow)]">
              {locale === "en" ? "Equipped:" : "Equipado:"} {localized(character.magicItem.name, locale)}
            </span>
            <Button variant="ghost" size="sm" onClick={onRemoveMagicItem}>
              {locale === "en" ? "Remove" : "Remover"}
            </Button>
          </div>
        </div>
      )}

      {activeTab === "necklace" && character.necklace && (
        <div className="mb-4 p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[var(--accent-gold-light)]">
              {locale === "en" ? "Equipped:" : "Equipado:"} {localized(character.necklace.name, locale)}
            </span>
            <Button variant="ghost" size="sm" onClick={onRemoveNecklace}>
              {locale === "en" ? "Remove" : "Remover"}
            </Button>
          </div>
        </div>
      )}

      {/* Equipped rings */}
      {activeTab === "rings" && character.rings.some(Boolean) && (
        <div className="mb-4 space-y-1">
          {character.rings.map((ring, i) =>
            ring ? (
              <div key={i} className="p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[var(--accent-gold-light)]">
                    {locale === "en" ? `Ring ${i + 1}:` : `Anel ${i + 1}:`} {localized(ring.name, locale)}
                  </span>
                  <Button variant="ghost" size="sm" onClick={() => onRemoveRing(i as 0 | 1)}>
                    {locale === "en" ? "Remove" : "Remover"}
                  </Button>
                </div>
              </div>
            ) : null
          )}
        </div>
      )}

      {/* Equipped consumables */}
      {activeTab === "consumables" && character.consumables.length > 0 && (
        <div className="mb-4 space-y-1">
          {character.consumables.map((c, i) => (
            <div key={i} className="p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[var(--accent-gold-light)]">
                  {localized(c.name, locale)}
                </span>
                <Button variant="ghost" size="sm" onClick={() => onRemoveConsumable(i)}>
                  {locale === "en" ? "Remove" : "Remover"}
                </Button>
              </div>
            </div>
          ))}
          <div className="text-xs text-[var(--text-muted)]">
            {character.consumables.length}/4 {locale === "en" ? "slots used" : "slots usados"}
          </div>
        </div>
      )}

      {/* Weapon set toggle */}
      {activeTab === "weapons" && (
        <div className="space-y-2 mb-4">
          <div className="flex gap-2">
            {([0, 1] as const).map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveWeaponSet(idx)}
                className={cn(
                  "flex-1 p-2 text-xs font-heading rounded border transition-all",
                  activeWeaponSet === idx
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold-dark)]/20 text-[var(--accent-gold-light)]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-ornate)]"
                )}
              >
                Set {idx + 1}
                {character.weaponSets[idx].slot1 && (
                  <span className="block text-[0.625rem] mt-0.5 text-[var(--text-muted)]">
                    {localized(character.weaponSets[idx].slot1!.name, locale)}
                    {character.weaponSets[idx].slot2 && ` + ${localized(character.weaponSets[idx].slot2!.name, locale)}`}
                  </span>
                )}
              </button>
            ))}
          </div>
          {/* Show equipped weapons in active set with remove buttons */}
          {(character.weaponSets[activeWeaponSet].slot1 || character.weaponSets[activeWeaponSet].slot2) && (
            <div className="space-y-1">
              {character.weaponSets[activeWeaponSet].slot1 && (
                <div className="p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--accent-gold-light)]">
                      {locale === "en" ? "Slot 1:" : "Slot 1:"} {localized(character.weaponSets[activeWeaponSet].slot1!.name, locale)}
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => onRemoveWeapon(activeWeaponSet, 0)}>
                      {locale === "en" ? "Remove" : "Remover"}
                    </Button>
                  </div>
                </div>
              )}
              {character.weaponSets[activeWeaponSet].slot2 && (
                <div className="p-2 border border-[var(--accent-gold-dark)] rounded bg-[var(--accent-gold-dark)]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--accent-gold-light)]">
                      {locale === "en" ? "Slot 2:" : "Slot 2:"} {localized(character.weaponSets[activeWeaponSet].slot2!.name, locale)}
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => onRemoveWeapon(activeWeaponSet, 1)}>
                      {locale === "en" ? "Remove" : "Remover"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Items grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-1">
        {activeTab === "armor" &&
          filterItems(armors).map((armor) => (
            <ItemCard
              key={armor.id}
              item={armor}
              onSelect={() => onEquipArmor(armor)}
              isSelected={character.armor?.id === armor.id}
              isDisabled={armor.cost > remainingBudget + (character.armor?.cost ?? 0)}
              locale={locale}
              extra={
                <div className="flex gap-1 mt-1">
                  <Badge variant="neutral" size="sm">{armor.save}</Badge>
                  <Badge variant="neutral" size="sm">{armor.weight}</Badge>
                  {armor.isMagical && <Badge variant="magic" size="sm">{locale === "en" ? "Magical" : "Mágica"}</Badge>}
                </div>
              }
            />
          ))}

        {activeTab === "weapons" &&
          filterItems(weapons).map((weapon) => {
            const set = character.weaponSets[activeWeaponSet];
            const canAdd = canAddWeaponToSet(set, weapon, isOgre);
            const affordable = weapon.cost <= remainingBudget;
            return (
              <ItemCard
                key={weapon.id}
                item={weapon}
                onSelect={() => onEquipWeapon(weapon, activeWeaponSet)}
                isSelected={set.slot1?.id === weapon.id || set.slot2?.id === weapon.id}
                isDisabled={!canAdd || !affordable}
                locale={locale}
                extra={
                  <div className="flex gap-1 mt-1">
                    <Badge variant="neutral" size="sm">{weapon.handSize}</Badge>
                    {weapon.isShield && <Badge variant="gold" size="sm">{locale === "en" ? "Shield" : "Escudo"}</Badge>}
                    {weapon.isMagical && <Badge variant="magic" size="sm">{locale === "en" ? "Magical" : "Mágica"}</Badge>}
                    {!weapon.isShield && (
                      <Badge variant="fire" size="sm">
                        {weapon.weaponStats.damage} dmg
                      </Badge>
                    )}
                  </div>
                }
              />
            );
          })}

        {activeTab === "magic-item" &&
          filterItems(magicItems).map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSelect={() => onEquipMagicItem(item)}
              isSelected={character.magicItem?.id === item.id}
              isDisabled={item.cost > remainingBudget + (character.magicItem?.cost ?? 0)}
              locale={locale}
            />
          ))}

        {activeTab === "necklace" &&
          filterItems(necklaces).map((necklace) => (
            <ItemCard
              key={necklace.id}
              item={necklace}
              onSelect={() => onEquipNecklace(necklace)}
              isSelected={character.necklace?.id === necklace.id}
              isDisabled={necklace.cost > remainingBudget + (character.necklace?.cost ?? 0)}
              locale={locale}
            />
          ))}

        {activeTab === "rings" &&
          filterItems(rings).map((ring) => {
            const equipped = character.rings.some((r) => r?.id === ring.id);
            const full = character.rings.filter(Boolean).length >= 2 && !equipped;
            return (
              <ItemCard
                key={ring.id}
                item={ring}
                onSelect={() => onEquipRing(ring)}
                isSelected={equipped}
                isDisabled={full || isRingDuplicate(character, ring.id) || ring.cost > remainingBudget}
                locale={locale}
              />
            );
          })}

        {activeTab === "consumables" &&
          filterItems(consumables).map((consumable) => (
            <ItemCard
              key={consumable.id}
              item={consumable}
              onSelect={() => onEquipConsumable(consumable)}
              isDisabled={!canAddConsumable(character) || consumable.cost > remainingBudget}
              locale={locale}
              extra={
                <Badge variant="neutral" size="sm" className="mt-1">
                  {consumable.consumableType === "potion"
                    ? (locale === "en" ? "Potion" : "Poção")
                    : consumable.consumableType === "grenade"
                    ? (locale === "en" ? "Grenade" : "Granada")
                    : (locale === "en" ? "Scroll" : "Pergaminho")}
                </Badge>
              }
            />
          ))}
      </div>
    </div>
  );
}
