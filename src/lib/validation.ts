import type { Character, WeaponSet } from "@/types/builder";
import type { Weapon, Ring } from "@/types/game";

const MAX_CONSUMABLES = 4;
const MAX_RINGS = 2;
const MAX_WEAPON_SETS = 2;

export function canAddConsumable(char: Character): boolean {
  return char.consumables.length < MAX_CONSUMABLES;
}

export function canAddRing(char: Character): boolean {
  const filledRings = char.rings.filter(Boolean).length;
  return filledRings < MAX_RINGS;
}

export function isRingDuplicate(char: Character, ringId: string): boolean {
  return char.rings.some((r) => r?.id === ringId);
}

/**
 * Check if a weapon can be added to a weapon set.
 * Rules:
 * - 2H weapon fills both slots (unless Ogre with Imenso trait)
 * - 1H weapon fills one slot
 * - Shield is 1H
 */
export function canAddWeaponToSet(
  set: WeaponSet,
  weapon: Weapon,
  isOgre: boolean
): boolean {
  if (weapon.handSize === "2H") {
    if (isOgre) {
      // Ogre can wield 2H as 1H — check if at least 1 slot is empty
      return set.slot1 === null || set.slot2 === null;
    }
    // 2H needs both slots empty
    return set.slot1 === null && set.slot2 === null;
  }

  // 1H weapon — needs at least 1 empty slot
  if (set.slot1 === null) return true;
  if (set.slot2 === null) {
    // If slot1 is a 2H weapon (and user is NOT ogre), slot2 is taken
    if (set.slot1.handSize === "2H" && !isOgre) return false;
    return true;
  }
  return false;
}

/**
 * Add a weapon to a weapon set, returning the updated set.
 */
export function addWeaponToSet(
  set: WeaponSet,
  weapon: Weapon,
  isOgre: boolean
): WeaponSet {
  if (weapon.handSize === "2H" && !isOgre) {
    return { slot1: weapon, slot2: null };
  }

  if (set.slot1 === null) {
    return { ...set, slot1: weapon };
  }
  if (set.slot2 === null) {
    return { ...set, slot2: weapon };
  }
  return set;
}

export function removeWeaponFromSet(
  set: WeaponSet,
  slotIndex: 0 | 1
): WeaponSet {
  if (slotIndex === 0) {
    return { slot1: null, slot2: set.slot2 };
  }
  return { slot1: set.slot1, slot2: null };
}

export function isWeaponSetEmpty(set: WeaponSet): boolean {
  return set.slot1 === null && set.slot2 === null;
}

export function validateCharacter(char: Character): string[] {
  const errors: string[] = [];

  if (!char.name.trim()) {
    errors.push("Character must have a name");
  }

  if (char.consumables.length > MAX_CONSUMABLES) {
    errors.push(`Maximum ${MAX_CONSUMABLES} consumables`);
  }

  const filledRings = char.rings.filter(Boolean) as Ring[];
  if (filledRings.length > MAX_RINGS) {
    errors.push(`Maximum ${MAX_RINGS} rings`);
  }

  // Check for duplicate rings
  const ringIds = filledRings.map((r) => r.id);
  if (new Set(ringIds).size !== ringIds.length) {
    errors.push("Cannot equip duplicate rings");
  }

  return errors;
}
