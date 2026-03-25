// ============================================
// Torre de Babel — Game Type Definitions
// ============================================

/** Bilingual text for all game content */
export interface LocalizedText {
  ptBR: string;
  en: string;
}

/** Core character stats */
export interface Stats {
  M: number; // Movimento (Movement)
  HL: number; // Habilidade de Luta (Fight Skill)
  HT: number; // Habilidade de Tiro (Shoot Skill)
  F: number; // Força (Strength)
  R: number; // Resistência (Resilience)
  V: number; // Vida (Vitality / HP)
  LD: number; // Liderança (Leadership)
}

/** An ability on a weapon, armor, or item */
export interface Ability {
  name: LocalizedText;
  description: LocalizedText;
  paCost?: number; // Action Point cost, if applicable
}

// ============================================
// Races
// ============================================

export type RaceId =
  | "human"
  | "dwarf"
  | "orc"
  | "elf"
  | "ogre"
  | "goblin";

export interface Race {
  id: RaceId;
  name: LocalizedText;
  cost: number;
  stats: Stats;
  baseSize: string; // e.g. "25mm e 32mm" or "40mm"
  racialAbility: Ability;
  specialTraits?: Ability[]; // For ogre: Fear, Immense, Avalanche, Heavy
  eliteUpgradeCost: number; // Always 65
  eliteHpBonus: number; // Always 3
  accentColor: string; // CSS color for UI accent
}

// ============================================
// Equipment Categories
// ============================================

export type EquipmentCategory =
  | "armor"
  | "weapon"
  | "magic-item"
  | "necklace"
  | "ring"
  | "consumable";

/** Base interface for all equipment */
export interface EquipmentBase {
  id: string;
  name: LocalizedText;
  cost: number;
  description: LocalizedText;
  abilities: Ability[];
  category: EquipmentCategory;
}

// ============================================
// Armor
// ============================================

export type ArmorWeight = "light" | "medium" | "heavy";

export interface Armor extends EquipmentBase {
  category: "armor";
  weight: ArmorWeight;
  save: string; // e.g. "6+", "5+", "4+"
  isMagical: boolean;
  baseEffect: LocalizedText; // The base armor type effect (e.g. +2PA for light)
}

// ============================================
// Weapons
// ============================================

export type WeaponType =
  | "sword"
  | "axe"
  | "spear"
  | "halberd"
  | "hammer"
  | "cleaver"
  | "flail"
  | "javelin"
  | "war-bow"
  | "crossbow"
  | "musket"
  | "shield";

export type HandSize = "1H" | "2H";
export type WeaponRange = "melee" | "ranged" | "both";

export interface WeaponStats {
  damage: string; // e.g. "1", "2", "d3"
  strength: string; // e.g. "+1", "+2", "-", "4", "5"
  penetration: string; // e.g. "-1", "-2", "-3", "-"
  range: string; // e.g. "-", "2", "14", "20", "25", "1 polegada"
}

export interface Weapon extends EquipmentBase {
  category: "weapon";
  weaponType: WeaponType;
  handSize: HandSize;
  weaponRange: WeaponRange;
  weaponStats: WeaponStats;
  isMagical: boolean;
  isShield: boolean;
  specialRules?: LocalizedText; // e.g. "ignores shield bonus", "must reload"
}

// ============================================
// Magic Items
// ============================================

export interface MagicItem extends EquipmentBase {
  category: "magic-item";
}

// ============================================
// Necklaces
// ============================================

export interface Necklace extends EquipmentBase {
  category: "necklace";
}

// ============================================
// Rings
// ============================================

export interface Ring extends EquipmentBase {
  category: "ring";
}

// ============================================
// Consumables
// ============================================

export type ConsumableType = "potion" | "grenade" | "scroll";

export interface Consumable extends EquipmentBase {
  category: "consumable";
  consumableType: ConsumableType;
}

// ============================================
// Union type for any equipment
// ============================================

export type Equipment =
  | Armor
  | Weapon
  | MagicItem
  | Necklace
  | Ring
  | Consumable;
