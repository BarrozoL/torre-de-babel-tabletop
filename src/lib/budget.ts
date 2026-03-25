import type { Character, WeaponSet } from "@/types/builder";
import { getRaceById } from "@/data/races";

const TEAM_BUDGET = 1000;

function weaponSetCost(set: WeaponSet): number {
  let cost = 0;
  if (set.slot1) cost += set.slot1.cost;
  if (set.slot2) cost += set.slot2.cost;
  return cost;
}

export function characterCost(char: Character): number {
  const race = getRaceById(char.raceId);
  if (!race) return 0;

  let total = race.cost;

  if (char.isElite) {
    total += race.eliteUpgradeCost;
  }

  if (char.armor) {
    total += char.armor.cost;
  }

  total += weaponSetCost(char.weaponSets[0]);
  total += weaponSetCost(char.weaponSets[1]);

  if (char.magicItem) {
    total += char.magicItem.cost;
  }

  if (char.necklace) {
    total += char.necklace.cost;
  }

  for (const ring of char.rings) {
    if (ring) total += ring.cost;
  }

  for (const consumable of char.consumables) {
    total += consumable.cost;
  }

  return total;
}

export function teamCost(characters: Character[]): number {
  return characters.reduce((sum, char) => sum + characterCost(char), 0);
}

export function teamRemaining(characters: Character[]): number {
  return TEAM_BUDGET - teamCost(characters);
}

export function canAfford(
  characters: Character[],
  additionalCost: number
): boolean {
  return teamRemaining(characters) >= additionalCost;
}

export { TEAM_BUDGET };
