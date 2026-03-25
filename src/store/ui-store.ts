"use client";

import { create } from "zustand";
import type { CreatorStep, EquipmentTab } from "@/types/builder";

interface UIStoreState {
  // Character creator modal
  isCreatorOpen: boolean;
  creatorStep: CreatorStep;
  editingCharacterId: string | null;

  // Equipment panel
  activeEquipmentTab: EquipmentTab;

  // Language
  locale: string;

  // Actions
  openCreator: () => void;
  closeCreator: () => void;
  setCreatorStep: (step: CreatorStep) => void;
  setEditingCharacter: (id: string | null) => void;
  setActiveEquipmentTab: (tab: EquipmentTab) => void;
  setLocale: (locale: string) => void;
}

export const useUIStore = create<UIStoreState>()((set) => ({
  isCreatorOpen: false,
  creatorStep: "race",
  editingCharacterId: null,
  activeEquipmentTab: "armor",
  locale: "pt-BR",

  openCreator: () =>
    set({
      isCreatorOpen: true,
      creatorStep: "race",
      editingCharacterId: null,
    }),

  closeCreator: () =>
    set({
      isCreatorOpen: false,
      creatorStep: "race",
      editingCharacterId: null,
    }),

  setCreatorStep: (step) => set({ creatorStep: step }),

  setEditingCharacter: (id) => set({ editingCharacterId: id }),

  setActiveEquipmentTab: (tab) => set({ activeEquipmentTab: tab }),

  setLocale: (locale) => set({ locale }),
}));
