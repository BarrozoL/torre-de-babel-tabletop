// ============================================
// Torre de Babel — Builder State Types
// ============================================

import type {
  RaceId,
  Armor,
  Weapon,
  MagicItem,
  Necklace,
  Ring,
  Consumable,
} from "./game";

/** A weapon set fills 2 hands */
export interface WeaponSet {
  slot1: Weapon | null; // Could be 2H weapon (fills both)
  slot2: Weapon | null; // 1H weapon, shield, or null if slot1 is 2H
}

/** A fully configured character in the team */
export interface Character {
  id: string;
  name: string;
  raceId: RaceId;
  isElite: boolean;
  armor: Armor | null;
  magicItem: MagicItem | null;
  necklace: Necklace | null;
  rings: [Ring | null, Ring | null];
  weaponSets: [WeaponSet, WeaponSet];
  consumables: Consumable[]; // Max 4
}

/** The team/warband */
export interface Team {
  id: string;
  name: string;
  characters: Character[];
  budget: number; // Always 1000
}

/** Steps in the character creation wizard */
export type CreatorStep = "race" | "config" | "equip" | "review";

/** Equipment tab in the equip step */
export type EquipmentTab =
  | "armor"
  | "weapons"
  | "magic-item"
  | "necklace"
  | "rings"
  | "consumables";
