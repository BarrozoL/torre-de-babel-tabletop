"use client";

import type { Character } from "@/types/builder";
import { characterCost } from "@/lib/budget";
import { getRaceById } from "@/data/races";

export interface CostBreakdown {
  race: number;
  elite: number;
  armor: number;
  weapons: number;
  magicItem: number;
  necklace: number;
  rings: number;
  consumables: number;
  total: number;
}

export function useCharacterCost(char: Character): CostBreakdown {
  const race = getRaceById(char.raceId);
  const raceCost = race?.cost ?? 0;
  const eliteCost = char.isElite ? (race?.eliteUpgradeCost ?? 65) : 0;

  const armorCost = char.armor?.cost ?? 0;

  let weaponsCost = 0;
  for (const set of char.weaponSets) {
    if (set.slot1) weaponsCost += set.slot1.cost;
    if (set.slot2) weaponsCost += set.slot2.cost;
  }

  const magicItemCost = char.magicItem?.cost ?? 0;
  const necklaceCost = char.necklace?.cost ?? 0;

  let ringsCost = 0;
  for (const ring of char.rings) {
    if (ring) ringsCost += ring.cost;
  }

  let consumablesCost = 0;
  for (const consumable of char.consumables) {
    consumablesCost += consumable.cost;
  }

  return {
    race: raceCost,
    elite: eliteCost,
    armor: armorCost,
    weapons: weaponsCost,
    magicItem: magicItemCost,
    necklace: necklaceCost,
    rings: ringsCost,
    consumables: consumablesCost,
    total: characterCost(char),
  };
}
