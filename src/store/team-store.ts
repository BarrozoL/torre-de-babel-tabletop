"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { Character, Team } from "@/types/builder";
import { characterCost, teamCost, TEAM_BUDGET } from "@/lib/budget";

function createEmptyTeam(): Team {
  return {
    id: uuidv4(),
    name: "",
    characters: [],
    budget: TEAM_BUDGET,
  };
}

interface TeamStoreState {
  team: Team;
  addCharacter: (char: Character) => void;
  removeCharacter: (charId: string) => void;
  updateCharacter: (charId: string, updates: Partial<Character>) => void;
  setTeamName: (name: string) => void;
  resetTeam: () => void;
  getTotalSpent: () => number;
  getRemaining: () => number;
  getCharacterCost: (charId: string) => number;
}

export const useTeamStore = create<TeamStoreState>()(
  persist(
    (set, get) => ({
      team: createEmptyTeam(),

      addCharacter: (char) =>
        set((state) => ({
          team: {
            ...state.team,
            characters: [...state.team.characters, char],
          },
        })),

      removeCharacter: (charId) =>
        set((state) => ({
          team: {
            ...state.team,
            characters: state.team.characters.filter((c) => c.id !== charId),
          },
        })),

      updateCharacter: (charId, updates) =>
        set((state) => ({
          team: {
            ...state.team,
            characters: state.team.characters.map((c) =>
              c.id === charId ? { ...c, ...updates } : c
            ),
          },
        })),

      setTeamName: (name) =>
        set((state) => ({
          team: { ...state.team, name },
        })),

      resetTeam: () =>
        set({ team: createEmptyTeam() }),

      getTotalSpent: () => teamCost(get().team.characters),

      getRemaining: () => TEAM_BUDGET - teamCost(get().team.characters),

      getCharacterCost: (charId) => {
        const char = get().team.characters.find((c) => c.id === charId);
        return char ? characterCost(char) : 0;
      },
    }),
    {
      name: "torre-babel-team",
    }
  )
);
